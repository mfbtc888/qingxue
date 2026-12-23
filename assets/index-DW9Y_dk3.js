(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const f of p.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&c(f)}).observe(document,{childList:!0,subtree:!0});function a(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function c(d){if(d.ep)return;d.ep=!0;const p=a(d);fetch(d.href,p)}})();function Ep(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var el={exports:{}},yi={},nl={exports:{}},De={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Au;function Sg(){if(Au)return De;Au=1;var i=Symbol.for("react.element"),s=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),j=Symbol.iterator;function S(k){return k===null||typeof k!="object"?null:(k=j&&k[j]||k["@@iterator"],typeof k=="function"?k:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N=Object.assign,C={};function E(k,_,A){this.props=k,this.context=_,this.refs=C,this.updater=A||w}E.prototype.isReactComponent={},E.prototype.setState=function(k,_){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,_,"setState")},E.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function q(){}q.prototype=E.prototype;function P(k,_,A){this.props=k,this.context=_,this.refs=C,this.updater=A||w}var O=P.prototype=new q;O.constructor=P,N(O,E.prototype),O.isPureReactComponent=!0;var Y=Array.isArray,M=Object.prototype.hasOwnProperty,U={current:null},ee={key:!0,ref:!0,__self:!0,__source:!0};function F(k,_,A){var L,te={},ue=null,ye=null;if(_!=null)for(L in _.ref!==void 0&&(ye=_.ref),_.key!==void 0&&(ue=""+_.key),_)M.call(_,L)&&!ee.hasOwnProperty(L)&&(te[L]=_[L]);var ne=arguments.length-2;if(ne===1)te.children=A;else if(1<ne){for(var xe=Array(ne),He=0;He<ne;He++)xe[He]=arguments[He+2];te.children=xe}if(k&&k.defaultProps)for(L in ne=k.defaultProps,ne)te[L]===void 0&&(te[L]=ne[L]);return{$$typeof:i,type:k,key:ue,ref:ye,props:te,_owner:U.current}}function $(k,_){return{$$typeof:i,type:k.type,key:_,ref:k.ref,props:k.props,_owner:k._owner}}function K(k){return typeof k=="object"&&k!==null&&k.$$typeof===i}function oe(k){var _={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(A){return _[A]})}var ie=/\/+/g;function ge(k,_){return typeof k=="object"&&k!==null&&k.key!=null?oe(""+k.key):_.toString(36)}function Ce(k,_,A,L,te){var ue=typeof k;(ue==="undefined"||ue==="boolean")&&(k=null);var ye=!1;if(k===null)ye=!0;else switch(ue){case"string":case"number":ye=!0;break;case"object":switch(k.$$typeof){case i:case s:ye=!0}}if(ye)return ye=k,te=te(ye),k=L===""?"."+ge(ye,0):L,Y(te)?(A="",k!=null&&(A=k.replace(ie,"$&/")+"/"),Ce(te,_,A,"",function(He){return He})):te!=null&&(K(te)&&(te=$(te,A+(!te.key||ye&&ye.key===te.key?"":(""+te.key).replace(ie,"$&/")+"/")+k)),_.push(te)),1;if(ye=0,L=L===""?".":L+":",Y(k))for(var ne=0;ne<k.length;ne++){ue=k[ne];var xe=L+ge(ue,ne);ye+=Ce(ue,_,A,xe,te)}else if(xe=S(k),typeof xe=="function")for(k=xe.call(k),ne=0;!(ue=k.next()).done;)ue=ue.value,xe=L+ge(ue,ne++),ye+=Ce(ue,_,A,xe,te);else if(ue==="object")throw _=String(k),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.");return ye}function de(k,_,A){if(k==null)return k;var L=[],te=0;return Ce(k,L,"","",function(ue){return _.call(A,ue,te++)}),L}function Se(k){if(k._status===-1){var _=k._result;_=_(),_.then(function(A){(k._status===0||k._status===-1)&&(k._status=1,k._result=A)},function(A){(k._status===0||k._status===-1)&&(k._status=2,k._result=A)}),k._status===-1&&(k._status=0,k._result=_)}if(k._status===1)return k._result.default;throw k._result}var J={current:null},D={transition:null},X={ReactCurrentDispatcher:J,ReactCurrentBatchConfig:D,ReactCurrentOwner:U};function I(){throw Error("act(...) is not supported in production builds of React.")}return De.Children={map:de,forEach:function(k,_,A){de(k,function(){_.apply(this,arguments)},A)},count:function(k){var _=0;return de(k,function(){_++}),_},toArray:function(k){return de(k,function(_){return _})||[]},only:function(k){if(!K(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},De.Component=E,De.Fragment=a,De.Profiler=d,De.PureComponent=P,De.StrictMode=c,De.Suspense=m,De.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X,De.act=I,De.cloneElement=function(k,_,A){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var L=N({},k.props),te=k.key,ue=k.ref,ye=k._owner;if(_!=null){if(_.ref!==void 0&&(ue=_.ref,ye=U.current),_.key!==void 0&&(te=""+_.key),k.type&&k.type.defaultProps)var ne=k.type.defaultProps;for(xe in _)M.call(_,xe)&&!ee.hasOwnProperty(xe)&&(L[xe]=_[xe]===void 0&&ne!==void 0?ne[xe]:_[xe])}var xe=arguments.length-2;if(xe===1)L.children=A;else if(1<xe){ne=Array(xe);for(var He=0;He<xe;He++)ne[He]=arguments[He+2];L.children=ne}return{$$typeof:i,type:k.type,key:te,ref:ue,props:L,_owner:ye}},De.createContext=function(k){return k={$$typeof:f,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:p,_context:k},k.Consumer=k},De.createElement=F,De.createFactory=function(k){var _=F.bind(null,k);return _.type=k,_},De.createRef=function(){return{current:null}},De.forwardRef=function(k){return{$$typeof:h,render:k}},De.isValidElement=K,De.lazy=function(k){return{$$typeof:x,_payload:{_status:-1,_result:k},_init:Se}},De.memo=function(k,_){return{$$typeof:y,type:k,compare:_===void 0?null:_}},De.startTransition=function(k){var _=D.transition;D.transition={};try{k()}finally{D.transition=_}},De.unstable_act=I,De.useCallback=function(k,_){return J.current.useCallback(k,_)},De.useContext=function(k){return J.current.useContext(k)},De.useDebugValue=function(){},De.useDeferredValue=function(k){return J.current.useDeferredValue(k)},De.useEffect=function(k,_){return J.current.useEffect(k,_)},De.useId=function(){return J.current.useId()},De.useImperativeHandle=function(k,_,A){return J.current.useImperativeHandle(k,_,A)},De.useInsertionEffect=function(k,_){return J.current.useInsertionEffect(k,_)},De.useLayoutEffect=function(k,_){return J.current.useLayoutEffect(k,_)},De.useMemo=function(k,_){return J.current.useMemo(k,_)},De.useReducer=function(k,_,A){return J.current.useReducer(k,_,A)},De.useRef=function(k){return J.current.useRef(k)},De.useState=function(k){return J.current.useState(k)},De.useSyncExternalStore=function(k,_,A){return J.current.useSyncExternalStore(k,_,A)},De.useTransition=function(){return J.current.useTransition()},De.version="18.3.1",De}var Eu;function Cl(){return Eu||(Eu=1,nl.exports=Sg()),nl.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Du;function Cg(){if(Du)return yi;Du=1;var i=Cl(),s=Symbol.for("react.element"),a=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,d=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function f(h,m,y){var x,j={},S=null,w=null;y!==void 0&&(S=""+y),m.key!==void 0&&(S=""+m.key),m.ref!==void 0&&(w=m.ref);for(x in m)c.call(m,x)&&!p.hasOwnProperty(x)&&(j[x]=m[x]);if(h&&h.defaultProps)for(x in m=h.defaultProps,m)j[x]===void 0&&(j[x]=m[x]);return{$$typeof:s,type:h,key:S,ref:w,props:j,_owner:d.current}}return yi.Fragment=a,yi.jsx=f,yi.jsxs=f,yi}var Lu;function zg(){return Lu||(Lu=1,el.exports=Cg()),el.exports}var t=zg(),v=Cl();const _g=Ep(v);var Oo={},tl={exports:{}},In={},rl={exports:{}},il={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tu;function Ng(){return Tu||(Tu=1,(function(i){function s(D,X){var I=D.length;D.push(X);e:for(;0<I;){var k=I-1>>>1,_=D[k];if(0<d(_,X))D[k]=X,D[I]=_,I=k;else break e}}function a(D){return D.length===0?null:D[0]}function c(D){if(D.length===0)return null;var X=D[0],I=D.pop();if(I!==X){D[0]=I;e:for(var k=0,_=D.length,A=_>>>1;k<A;){var L=2*(k+1)-1,te=D[L],ue=L+1,ye=D[ue];if(0>d(te,I))ue<_&&0>d(ye,te)?(D[k]=ye,D[ue]=I,k=ue):(D[k]=te,D[L]=I,k=L);else if(ue<_&&0>d(ye,I))D[k]=ye,D[ue]=I,k=ue;else break e}}return X}function d(D,X){var I=D.sortIndex-X.sortIndex;return I!==0?I:D.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;i.unstable_now=function(){return p.now()}}else{var f=Date,h=f.now();i.unstable_now=function(){return f.now()-h}}var m=[],y=[],x=1,j=null,S=3,w=!1,N=!1,C=!1,E=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function O(D){for(var X=a(y);X!==null;){if(X.callback===null)c(y);else if(X.startTime<=D)c(y),X.sortIndex=X.expirationTime,s(m,X);else break;X=a(y)}}function Y(D){if(C=!1,O(D),!N)if(a(m)!==null)N=!0,Se(M);else{var X=a(y);X!==null&&J(Y,X.startTime-D)}}function M(D,X){N=!1,C&&(C=!1,q(F),F=-1),w=!0;var I=S;try{for(O(X),j=a(m);j!==null&&(!(j.expirationTime>X)||D&&!oe());){var k=j.callback;if(typeof k=="function"){j.callback=null,S=j.priorityLevel;var _=k(j.expirationTime<=X);X=i.unstable_now(),typeof _=="function"?j.callback=_:j===a(m)&&c(m),O(X)}else c(m);j=a(m)}if(j!==null)var A=!0;else{var L=a(y);L!==null&&J(Y,L.startTime-X),A=!1}return A}finally{j=null,S=I,w=!1}}var U=!1,ee=null,F=-1,$=5,K=-1;function oe(){return!(i.unstable_now()-K<$)}function ie(){if(ee!==null){var D=i.unstable_now();K=D;var X=!0;try{X=ee(!0,D)}finally{X?ge():(U=!1,ee=null)}}else U=!1}var ge;if(typeof P=="function")ge=function(){P(ie)};else if(typeof MessageChannel<"u"){var Ce=new MessageChannel,de=Ce.port2;Ce.port1.onmessage=ie,ge=function(){de.postMessage(null)}}else ge=function(){E(ie,0)};function Se(D){ee=D,U||(U=!0,ge())}function J(D,X){F=E(function(){D(i.unstable_now())},X)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(D){D.callback=null},i.unstable_continueExecution=function(){N||w||(N=!0,Se(M))},i.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<D?Math.floor(1e3/D):5},i.unstable_getCurrentPriorityLevel=function(){return S},i.unstable_getFirstCallbackNode=function(){return a(m)},i.unstable_next=function(D){switch(S){case 1:case 2:case 3:var X=3;break;default:X=S}var I=S;S=X;try{return D()}finally{S=I}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(D,X){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var I=S;S=D;try{return X()}finally{S=I}},i.unstable_scheduleCallback=function(D,X,I){var k=i.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?k+I:k):I=k,D){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=I+_,D={id:x++,callback:X,priorityLevel:D,startTime:I,expirationTime:_,sortIndex:-1},I>k?(D.sortIndex=I,s(y,D),a(m)===null&&D===a(y)&&(C?(q(F),F=-1):C=!0,J(Y,I-k))):(D.sortIndex=_,s(m,D),N||w||(N=!0,Se(M))),D},i.unstable_shouldYield=oe,i.unstable_wrapCallback=function(D){var X=S;return function(){var I=S;S=X;try{return D.apply(this,arguments)}finally{S=I}}}})(il)),il}var Ru;function Ig(){return Ru||(Ru=1,rl.exports=Ng()),rl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mu;function Hg(){if(Mu)return In;Mu=1;var i=Cl(),s=Ig();function a(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=new Set,d={};function p(e,n){f(e,n),f(e+"Capture",n)}function f(e,n){for(d[e]=n,e=0;e<n.length;e++)c.add(n[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,y=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},j={};function S(e){return m.call(j,e)?!0:m.call(x,e)?!1:y.test(e)?j[e]=!0:(x[e]=!0,!1)}function w(e,n,r,o){if(r!==null&&r.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return o?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function N(e,n,r,o){if(n===null||typeof n>"u"||w(e,n,r,o))return!0;if(o)return!1;if(r!==null)switch(r.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function C(e,n,r,o,l,u,g){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=o,this.attributeNamespace=l,this.mustUseProperty=r,this.propertyName=e,this.type=n,this.sanitizeURL=u,this.removeEmptyString=g}var E={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){E[e]=new C(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];E[n]=new C(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){E[e]=new C(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){E[e]=new C(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){E[e]=new C(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){E[e]=new C(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){E[e]=new C(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){E[e]=new C(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){E[e]=new C(e,5,!1,e.toLowerCase(),null,!1,!1)});var q=/[\-:]([a-z])/g;function P(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(q,P);E[n]=new C(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(q,P);E[n]=new C(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(q,P);E[n]=new C(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){E[e]=new C(e,1,!1,e.toLowerCase(),null,!1,!1)}),E.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){E[e]=new C(e,1,!1,e.toLowerCase(),null,!0,!0)});function O(e,n,r,o){var l=E.hasOwnProperty(n)?E[n]:null;(l!==null?l.type!==0:o||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(N(n,r,l,o)&&(r=null),o||l===null?S(n)&&(r===null?e.removeAttribute(n):e.setAttribute(n,""+r)):l.mustUseProperty?e[l.propertyName]=r===null?l.type===3?!1:"":r:(n=l.attributeName,o=l.attributeNamespace,r===null?e.removeAttribute(n):(l=l.type,r=l===3||l===4&&r===!0?"":""+r,o?e.setAttributeNS(o,n,r):e.setAttribute(n,r))))}var Y=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,M=Symbol.for("react.element"),U=Symbol.for("react.portal"),ee=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),K=Symbol.for("react.provider"),oe=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),ge=Symbol.for("react.suspense"),Ce=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),Se=Symbol.for("react.lazy"),J=Symbol.for("react.offscreen"),D=Symbol.iterator;function X(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var I=Object.assign,k;function _(e){if(k===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);k=n&&n[1]||""}return`
`+k+e}var A=!1;function L(e,n){if(!e||A)return"";A=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(B){var o=B}Reflect.construct(e,[],n)}else{try{n.call()}catch(B){o=B}e.call(n.prototype)}else{try{throw Error()}catch(B){o=B}e()}}catch(B){if(B&&o&&typeof B.stack=="string"){for(var l=B.stack.split(`
`),u=o.stack.split(`
`),g=l.length-1,b=u.length-1;1<=g&&0<=b&&l[g]!==u[b];)b--;for(;1<=g&&0<=b;g--,b--)if(l[g]!==u[b]){if(g!==1||b!==1)do if(g--,b--,0>b||l[g]!==u[b]){var z=`
`+l[g].replace(" at new "," at ");return e.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",e.displayName)),z}while(1<=g&&0<=b);break}}}finally{A=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?_(e):""}function te(e){switch(e.tag){case 5:return _(e.type);case 16:return _("Lazy");case 13:return _("Suspense");case 19:return _("SuspenseList");case 0:case 2:case 15:return e=L(e.type,!1),e;case 11:return e=L(e.type.render,!1),e;case 1:return e=L(e.type,!0),e;default:return""}}function ue(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ee:return"Fragment";case U:return"Portal";case $:return"Profiler";case F:return"StrictMode";case ge:return"Suspense";case Ce:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case oe:return(e.displayName||"Context")+".Consumer";case K:return(e._context.displayName||"Context")+".Provider";case ie:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case de:return n=e.displayName||null,n!==null?n:ue(e.type)||"Memo";case Se:n=e._payload,e=e._init;try{return ue(e(n))}catch{}}return null}function ye(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(n);case 8:return n===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ne(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xe(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function He(e){var n=xe(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),o=""+e[n];if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){o=""+g,u.call(this,g)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return o},setValue:function(g){o=""+g},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ze(e){e._valueTracker||(e._valueTracker=He(e))}function Ge(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return e&&(o=xe(e)?e.checked?"true":"false":e.value),e=o,e!==r?(n.setValue(e),!0):!1}function Ue(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ee(e,n){var r=n.checked;return I({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function ke(e,n){var r=n.defaultValue==null?"":n.defaultValue,o=n.checked!=null?n.checked:n.defaultChecked;r=ne(n.value!=null?n.value:r),e._wrapperState={initialChecked:o,initialValue:r,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ae(e,n){n=n.checked,n!=null&&O(e,"checked",n,!1)}function we(e,n){ae(e,n);var r=ne(n.value),o=n.type;if(r!=null)o==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Ae(e,n.type,r):n.hasOwnProperty("defaultValue")&&Ae(e,n.type,ne(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ke(e,n,r){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var o=n.type;if(!(o!=="submit"&&o!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,r||n===e.value||(e.value=n),e.defaultValue=n}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Ae(e,n,r){(n!=="number"||Ue(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Pe=Array.isArray;function dn(e,n,r,o){if(e=e.options,n){n={};for(var l=0;l<r.length;l++)n["$"+r[l]]=!0;for(r=0;r<e.length;r++)l=n.hasOwnProperty("$"+e[r].value),e[r].selected!==l&&(e[r].selected=l),l&&o&&(e[r].defaultSelected=!0)}else{for(r=""+ne(r),n=null,l=0;l<e.length;l++){if(e[l].value===r){e[l].selected=!0,o&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function ze(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(a(91));return I({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Te(e,n){var r=n.value;if(r==null){if(r=n.children,n=n.defaultValue,r!=null){if(n!=null)throw Error(a(92));if(Pe(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n==null&&(n=""),r=n}e._wrapperState={initialValue:ne(r)}}function jn(e,n){var r=ne(n.value),o=ne(n.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),n.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),o!=null&&(e.defaultValue=""+o)}function V(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Ie(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function se(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Ie(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ne,Le=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,r,o,l){MSApp.execUnsafeLocalFunction(function(){return e(n,r,o,l)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Ne.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function sn(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var Ve={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ei=["Webkit","ms","Moz","O"];Object.keys(Ve).forEach(function(e){Ei.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Ve[n]=Ve[e]})});function Vl(e,n,r){return n==null||typeof n=="boolean"||n===""?"":r||typeof n!="number"||n===0||Ve.hasOwnProperty(e)&&Ve[e]?(""+n).trim():n+"px"}function Yl(e,n){e=e.style;for(var r in n)if(n.hasOwnProperty(r)){var o=r.indexOf("--")===0,l=Vl(r,n[r],o);r==="float"&&(r="cssFloat"),o?e.setProperty(r,l):e[r]=l}}var Nh=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ps(e,n){if(n){if(Nh[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(a(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(a(61))}if(n.style!=null&&typeof n.style!="object")throw Error(a(62))}}function hs(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fs=null;function gs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ms=null,or=null,sr=null;function Kl(e){if(e=ti(e)){if(typeof ms!="function")throw Error(a(280));var n=e.stateNode;n&&(n=no(n),ms(e.stateNode,e.type,n))}}function Ql(e){or?sr?sr.push(e):sr=[e]:or=e}function Jl(){if(or){var e=or,n=sr;if(sr=or=null,Kl(e),n)for(e=0;e<n.length;e++)Kl(n[e])}}function Gl(e,n){return e(n)}function Xl(){}var ys=!1;function Zl(e,n,r){if(ys)return e(n,r);ys=!0;try{return Gl(e,n,r)}finally{ys=!1,(or!==null||sr!==null)&&(Xl(),Jl())}}function Tr(e,n){var r=e.stateNode;if(r===null)return null;var o=no(r);if(o===null)return null;r=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var xs=!1;if(h)try{var Rr={};Object.defineProperty(Rr,"passive",{get:function(){xs=!0}}),window.addEventListener("test",Rr,Rr),window.removeEventListener("test",Rr,Rr)}catch{xs=!1}function Ih(e,n,r,o,l,u,g,b,z){var B=Array.prototype.slice.call(arguments,3);try{n.apply(r,B)}catch(G){this.onError(G)}}var Mr=!1,Di=null,Li=!1,ws=null,Hh={onError:function(e){Mr=!0,Di=e}};function Ah(e,n,r,o,l,u,g,b,z){Mr=!1,Di=null,Ih.apply(Hh,arguments)}function Eh(e,n,r,o,l,u,g,b,z){if(Ah.apply(this,arguments),Mr){if(Mr){var B=Di;Mr=!1,Di=null}else throw Error(a(198));Li||(Li=!0,ws=B)}}function Ft(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function ec(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function nc(e){if(Ft(e)!==e)throw Error(a(188))}function Dh(e){var n=e.alternate;if(!n){if(n=Ft(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,o=n;;){var l=r.return;if(l===null)break;var u=l.alternate;if(u===null){if(o=l.return,o!==null){r=o;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===r)return nc(l),e;if(u===o)return nc(l),n;u=u.sibling}throw Error(a(188))}if(r.return!==o.return)r=l,o=u;else{for(var g=!1,b=l.child;b;){if(b===r){g=!0,r=l,o=u;break}if(b===o){g=!0,o=l,r=u;break}b=b.sibling}if(!g){for(b=u.child;b;){if(b===r){g=!0,r=u,o=l;break}if(b===o){g=!0,o=u,r=l;break}b=b.sibling}if(!g)throw Error(a(189))}}if(r.alternate!==o)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function tc(e){return e=Dh(e),e!==null?rc(e):null}function rc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=rc(e);if(n!==null)return n;e=e.sibling}return null}var ic=s.unstable_scheduleCallback,oc=s.unstable_cancelCallback,Lh=s.unstable_shouldYield,Th=s.unstable_requestPaint,en=s.unstable_now,Rh=s.unstable_getCurrentPriorityLevel,vs=s.unstable_ImmediatePriority,sc=s.unstable_UserBlockingPriority,Ti=s.unstable_NormalPriority,Mh=s.unstable_LowPriority,ac=s.unstable_IdlePriority,Ri=null,et=null;function Bh(e){if(et&&typeof et.onCommitFiberRoot=="function")try{et.onCommitFiberRoot(Ri,e,void 0,(e.current.flags&128)===128)}catch{}}var Un=Math.clz32?Math.clz32:Oh,Wh=Math.log,Ph=Math.LN2;function Oh(e){return e>>>=0,e===0?32:31-(Wh(e)/Ph|0)|0}var Mi=64,Bi=4194304;function Br(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Wi(e,n){var r=e.pendingLanes;if(r===0)return 0;var o=0,l=e.suspendedLanes,u=e.pingedLanes,g=r&268435455;if(g!==0){var b=g&~l;b!==0?o=Br(b):(u&=g,u!==0&&(o=Br(u)))}else g=r&~l,g!==0?o=Br(g):u!==0&&(o=Br(u));if(o===0)return 0;if(n!==0&&n!==o&&(n&l)===0&&(l=o&-o,u=n&-n,l>=u||l===16&&(u&4194240)!==0))return n;if((o&4)!==0&&(o|=r&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=o;0<n;)r=31-Un(n),l=1<<r,o|=e[r],n&=~l;return o}function Fh(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $h(e,n){for(var r=e.suspendedLanes,o=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes;0<u;){var g=31-Un(u),b=1<<g,z=l[g];z===-1?((b&r)===0||(b&o)!==0)&&(l[g]=Fh(b,n)):z<=n&&(e.expiredLanes|=b),u&=~b}}function ks(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function lc(){var e=Mi;return Mi<<=1,(Mi&4194240)===0&&(Mi=64),e}function bs(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function Wr(e,n,r){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Un(n),e[n]=r}function qh(e,n){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<r;){var l=31-Un(r),u=1<<l;n[l]=0,o[l]=-1,e[l]=-1,r&=~u}}function js(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var o=31-Un(r),l=1<<o;l&n|e[o]&n&&(e[o]|=n),r&=~l}}var We=0;function cc(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var dc,Ss,uc,pc,hc,Cs=!1,Pi=[],xt=null,wt=null,vt=null,Pr=new Map,Or=new Map,kt=[],Uh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fc(e,n){switch(e){case"focusin":case"focusout":xt=null;break;case"dragenter":case"dragleave":wt=null;break;case"mouseover":case"mouseout":vt=null;break;case"pointerover":case"pointerout":Pr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Or.delete(n.pointerId)}}function Fr(e,n,r,o,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:u,targetContainers:[l]},n!==null&&(n=ti(n),n!==null&&Ss(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Vh(e,n,r,o,l){switch(n){case"focusin":return xt=Fr(xt,e,n,r,o,l),!0;case"dragenter":return wt=Fr(wt,e,n,r,o,l),!0;case"mouseover":return vt=Fr(vt,e,n,r,o,l),!0;case"pointerover":var u=l.pointerId;return Pr.set(u,Fr(Pr.get(u)||null,e,n,r,o,l)),!0;case"gotpointercapture":return u=l.pointerId,Or.set(u,Fr(Or.get(u)||null,e,n,r,o,l)),!0}return!1}function gc(e){var n=$t(e.target);if(n!==null){var r=Ft(n);if(r!==null){if(n=r.tag,n===13){if(n=ec(r),n!==null){e.blockedOn=n,hc(e.priority,function(){uc(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Oi(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=_s(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var o=new r.constructor(r.type,r);fs=o,r.target.dispatchEvent(o),fs=null}else return n=ti(r),n!==null&&Ss(n),e.blockedOn=r,!1;n.shift()}return!0}function mc(e,n,r){Oi(e)&&r.delete(n)}function Yh(){Cs=!1,xt!==null&&Oi(xt)&&(xt=null),wt!==null&&Oi(wt)&&(wt=null),vt!==null&&Oi(vt)&&(vt=null),Pr.forEach(mc),Or.forEach(mc)}function $r(e,n){e.blockedOn===n&&(e.blockedOn=null,Cs||(Cs=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Yh)))}function qr(e){function n(l){return $r(l,e)}if(0<Pi.length){$r(Pi[0],e);for(var r=1;r<Pi.length;r++){var o=Pi[r];o.blockedOn===e&&(o.blockedOn=null)}}for(xt!==null&&$r(xt,e),wt!==null&&$r(wt,e),vt!==null&&$r(vt,e),Pr.forEach(n),Or.forEach(n),r=0;r<kt.length;r++)o=kt[r],o.blockedOn===e&&(o.blockedOn=null);for(;0<kt.length&&(r=kt[0],r.blockedOn===null);)gc(r),r.blockedOn===null&&kt.shift()}var ar=Y.ReactCurrentBatchConfig,Fi=!0;function Kh(e,n,r,o){var l=We,u=ar.transition;ar.transition=null;try{We=1,zs(e,n,r,o)}finally{We=l,ar.transition=u}}function Qh(e,n,r,o){var l=We,u=ar.transition;ar.transition=null;try{We=4,zs(e,n,r,o)}finally{We=l,ar.transition=u}}function zs(e,n,r,o){if(Fi){var l=_s(e,n,r,o);if(l===null)qs(e,n,o,$i,r),fc(e,o);else if(Vh(l,e,n,r,o))o.stopPropagation();else if(fc(e,o),n&4&&-1<Uh.indexOf(e)){for(;l!==null;){var u=ti(l);if(u!==null&&dc(u),u=_s(e,n,r,o),u===null&&qs(e,n,o,$i,r),u===l)break;l=u}l!==null&&o.stopPropagation()}else qs(e,n,o,null,r)}}var $i=null;function _s(e,n,r,o){if($i=null,e=gs(o),e=$t(e),e!==null)if(n=Ft(e),n===null)e=null;else if(r=n.tag,r===13){if(e=ec(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return $i=e,null}function yc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Rh()){case vs:return 1;case sc:return 4;case Ti:case Mh:return 16;case ac:return 536870912;default:return 16}default:return 16}}var bt=null,Ns=null,qi=null;function xc(){if(qi)return qi;var e,n=Ns,r=n.length,o,l="value"in bt?bt.value:bt.textContent,u=l.length;for(e=0;e<r&&n[e]===l[e];e++);var g=r-e;for(o=1;o<=g&&n[r-o]===l[u-o];o++);return qi=l.slice(e,1<o?1-o:void 0)}function Ui(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Vi(){return!0}function wc(){return!1}function An(e){function n(r,o,l,u,g){this._reactName=r,this._targetInst=l,this.type=o,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(r=e[b],this[b]=r?r(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Vi:wc,this.isPropagationStopped=wc,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Vi)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Vi)},persist:function(){},isPersistent:Vi}),n}var lr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Is=An(lr),Ur=I({},lr,{view:0,detail:0}),Jh=An(Ur),Hs,As,Vr,Yi=I({},Ur,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ds,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Vr&&(Vr&&e.type==="mousemove"?(Hs=e.screenX-Vr.screenX,As=e.screenY-Vr.screenY):As=Hs=0,Vr=e),Hs)},movementY:function(e){return"movementY"in e?e.movementY:As}}),vc=An(Yi),Gh=I({},Yi,{dataTransfer:0}),Xh=An(Gh),Zh=I({},Ur,{relatedTarget:0}),Es=An(Zh),ef=I({},lr,{animationName:0,elapsedTime:0,pseudoElement:0}),nf=An(ef),tf=I({},lr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),rf=An(tf),of=I({},lr,{data:0}),kc=An(of),sf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},af={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cf(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=lf[e])?!!n[e]:!1}function Ds(){return cf}var df=I({},Ur,{key:function(e){if(e.key){var n=sf[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ui(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?af[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ds,charCode:function(e){return e.type==="keypress"?Ui(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ui(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),uf=An(df),pf=I({},Yi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bc=An(pf),hf=I({},Ur,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ds}),ff=An(hf),gf=I({},lr,{propertyName:0,elapsedTime:0,pseudoElement:0}),mf=An(gf),yf=I({},Yi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),xf=An(yf),wf=[9,13,27,32],Ls=h&&"CompositionEvent"in window,Yr=null;h&&"documentMode"in document&&(Yr=document.documentMode);var vf=h&&"TextEvent"in window&&!Yr,jc=h&&(!Ls||Yr&&8<Yr&&11>=Yr),Sc=" ",Cc=!1;function zc(e,n){switch(e){case"keyup":return wf.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _c(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var cr=!1;function kf(e,n){switch(e){case"compositionend":return _c(n);case"keypress":return n.which!==32?null:(Cc=!0,Sc);case"textInput":return e=n.data,e===Sc&&Cc?null:e;default:return null}}function bf(e,n){if(cr)return e==="compositionend"||!Ls&&zc(e,n)?(e=xc(),qi=Ns=bt=null,cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return jc&&n.locale!=="ko"?null:n.data;default:return null}}var jf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!jf[e.type]:n==="textarea"}function Ic(e,n,r,o){Ql(o),n=Xi(n,"onChange"),0<n.length&&(r=new Is("onChange","change",null,r,o),e.push({event:r,listeners:n}))}var Kr=null,Qr=null;function Sf(e){Yc(e,0)}function Ki(e){var n=fr(e);if(Ge(n))return e}function Cf(e,n){if(e==="change")return n}var Hc=!1;if(h){var Ts;if(h){var Rs="oninput"in document;if(!Rs){var Ac=document.createElement("div");Ac.setAttribute("oninput","return;"),Rs=typeof Ac.oninput=="function"}Ts=Rs}else Ts=!1;Hc=Ts&&(!document.documentMode||9<document.documentMode)}function Ec(){Kr&&(Kr.detachEvent("onpropertychange",Dc),Qr=Kr=null)}function Dc(e){if(e.propertyName==="value"&&Ki(Qr)){var n=[];Ic(n,Qr,e,gs(e)),Zl(Sf,n)}}function zf(e,n,r){e==="focusin"?(Ec(),Kr=n,Qr=r,Kr.attachEvent("onpropertychange",Dc)):e==="focusout"&&Ec()}function _f(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ki(Qr)}function Nf(e,n){if(e==="click")return Ki(n)}function If(e,n){if(e==="input"||e==="change")return Ki(n)}function Hf(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Vn=typeof Object.is=="function"?Object.is:Hf;function Jr(e,n){if(Vn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var l=r[o];if(!m.call(n,l)||!Vn(e[l],n[l]))return!1}return!0}function Lc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tc(e,n){var r=Lc(e);e=0;for(var o;r;){if(r.nodeType===3){if(o=e+r.textContent.length,e<=n&&o>=n)return{node:r,offset:n-e};e=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Lc(r)}}function Rc(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Rc(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Mc(){for(var e=window,n=Ue();n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=Ue(e.document)}return n}function Ms(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Af(e){var n=Mc(),r=e.focusedElem,o=e.selectionRange;if(n!==r&&r&&r.ownerDocument&&Rc(r.ownerDocument.documentElement,r)){if(o!==null&&Ms(r)){if(n=o.start,e=o.end,e===void 0&&(e=n),"selectionStart"in r)r.selectionStart=n,r.selectionEnd=Math.min(e,r.value.length);else if(e=(n=r.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=r.textContent.length,u=Math.min(o.start,l);o=o.end===void 0?u:Math.min(o.end,l),!e.extend&&u>o&&(l=o,o=u,u=l),l=Tc(r,u);var g=Tc(r,o);l&&g&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==g.node||e.focusOffset!==g.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),u>o?(e.addRange(n),e.extend(g.node,g.offset)):(n.setEnd(g.node,g.offset),e.addRange(n)))}}for(n=[],e=r;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<n.length;r++)e=n[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ef=h&&"documentMode"in document&&11>=document.documentMode,dr=null,Bs=null,Gr=null,Ws=!1;function Bc(e,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Ws||dr==null||dr!==Ue(o)||(o=dr,"selectionStart"in o&&Ms(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Gr&&Jr(Gr,o)||(Gr=o,o=Xi(Bs,"onSelect"),0<o.length&&(n=new Is("onSelect","select",null,n,r),e.push({event:n,listeners:o}),n.target=dr)))}function Qi(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var ur={animationend:Qi("Animation","AnimationEnd"),animationiteration:Qi("Animation","AnimationIteration"),animationstart:Qi("Animation","AnimationStart"),transitionend:Qi("Transition","TransitionEnd")},Ps={},Wc={};h&&(Wc=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function Ji(e){if(Ps[e])return Ps[e];if(!ur[e])return e;var n=ur[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in Wc)return Ps[e]=n[r];return e}var Pc=Ji("animationend"),Oc=Ji("animationiteration"),Fc=Ji("animationstart"),$c=Ji("transitionend"),qc=new Map,Uc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jt(e,n){qc.set(e,n),p(n,[e])}for(var Os=0;Os<Uc.length;Os++){var Fs=Uc[Os],Df=Fs.toLowerCase(),Lf=Fs[0].toUpperCase()+Fs.slice(1);jt(Df,"on"+Lf)}jt(Pc,"onAnimationEnd"),jt(Oc,"onAnimationIteration"),jt(Fc,"onAnimationStart"),jt("dblclick","onDoubleClick"),jt("focusin","onFocus"),jt("focusout","onBlur"),jt($c,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tf=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));function Vc(e,n,r){var o=e.type||"unknown-event";e.currentTarget=r,Eh(o,n,void 0,e),e.currentTarget=null}function Yc(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var o=e[r],l=o.event;o=o.listeners;e:{var u=void 0;if(n)for(var g=o.length-1;0<=g;g--){var b=o[g],z=b.instance,B=b.currentTarget;if(b=b.listener,z!==u&&l.isPropagationStopped())break e;Vc(l,b,B),u=z}else for(g=0;g<o.length;g++){if(b=o[g],z=b.instance,B=b.currentTarget,b=b.listener,z!==u&&l.isPropagationStopped())break e;Vc(l,b,B),u=z}}}if(Li)throw e=ws,Li=!1,ws=null,e}function $e(e,n){var r=n[Js];r===void 0&&(r=n[Js]=new Set);var o=e+"__bubble";r.has(o)||(Kc(n,e,2,!1),r.add(o))}function $s(e,n,r){var o=0;n&&(o|=4),Kc(r,e,o,n)}var Gi="_reactListening"+Math.random().toString(36).slice(2);function Zr(e){if(!e[Gi]){e[Gi]=!0,c.forEach(function(r){r!=="selectionchange"&&(Tf.has(r)||$s(r,!1,e),$s(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Gi]||(n[Gi]=!0,$s("selectionchange",!1,n))}}function Kc(e,n,r,o){switch(yc(n)){case 1:var l=Kh;break;case 4:l=Qh;break;default:l=zs}r=l.bind(null,n,r,e),l=void 0,!xs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),o?l!==void 0?e.addEventListener(n,r,{capture:!0,passive:l}):e.addEventListener(n,r,!0):l!==void 0?e.addEventListener(n,r,{passive:l}):e.addEventListener(n,r,!1)}function qs(e,n,r,o,l){var u=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var g=o.tag;if(g===3||g===4){var b=o.stateNode.containerInfo;if(b===l||b.nodeType===8&&b.parentNode===l)break;if(g===4)for(g=o.return;g!==null;){var z=g.tag;if((z===3||z===4)&&(z=g.stateNode.containerInfo,z===l||z.nodeType===8&&z.parentNode===l))return;g=g.return}for(;b!==null;){if(g=$t(b),g===null)return;if(z=g.tag,z===5||z===6){o=u=g;continue e}b=b.parentNode}}o=o.return}Zl(function(){var B=u,G=gs(r),Z=[];e:{var Q=qc.get(e);if(Q!==void 0){var le=Is,pe=e;switch(e){case"keypress":if(Ui(r)===0)break e;case"keydown":case"keyup":le=uf;break;case"focusin":pe="focus",le=Es;break;case"focusout":pe="blur",le=Es;break;case"beforeblur":case"afterblur":le=Es;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=vc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=Xh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=ff;break;case Pc:case Oc:case Fc:le=nf;break;case $c:le=mf;break;case"scroll":le=Jh;break;case"wheel":le=xf;break;case"copy":case"cut":case"paste":le=rf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=bc}var he=(n&4)!==0,nn=!he&&e==="scroll",T=he?Q!==null?Q+"Capture":null:Q;he=[];for(var H=B,R;H!==null;){R=H;var re=R.stateNode;if(R.tag===5&&re!==null&&(R=re,T!==null&&(re=Tr(H,T),re!=null&&he.push(ei(H,re,R)))),nn)break;H=H.return}0<he.length&&(Q=new le(Q,pe,null,r,G),Z.push({event:Q,listeners:he}))}}if((n&7)===0){e:{if(Q=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",Q&&r!==fs&&(pe=r.relatedTarget||r.fromElement)&&($t(pe)||pe[at]))break e;if((le||Q)&&(Q=G.window===G?G:(Q=G.ownerDocument)?Q.defaultView||Q.parentWindow:window,le?(pe=r.relatedTarget||r.toElement,le=B,pe=pe?$t(pe):null,pe!==null&&(nn=Ft(pe),pe!==nn||pe.tag!==5&&pe.tag!==6)&&(pe=null)):(le=null,pe=B),le!==pe)){if(he=vc,re="onMouseLeave",T="onMouseEnter",H="mouse",(e==="pointerout"||e==="pointerover")&&(he=bc,re="onPointerLeave",T="onPointerEnter",H="pointer"),nn=le==null?Q:fr(le),R=pe==null?Q:fr(pe),Q=new he(re,H+"leave",le,r,G),Q.target=nn,Q.relatedTarget=R,re=null,$t(G)===B&&(he=new he(T,H+"enter",pe,r,G),he.target=R,he.relatedTarget=nn,re=he),nn=re,le&&pe)n:{for(he=le,T=pe,H=0,R=he;R;R=pr(R))H++;for(R=0,re=T;re;re=pr(re))R++;for(;0<H-R;)he=pr(he),H--;for(;0<R-H;)T=pr(T),R--;for(;H--;){if(he===T||T!==null&&he===T.alternate)break n;he=pr(he),T=pr(T)}he=null}else he=null;le!==null&&Qc(Z,Q,le,he,!1),pe!==null&&nn!==null&&Qc(Z,nn,pe,he,!0)}}e:{if(Q=B?fr(B):window,le=Q.nodeName&&Q.nodeName.toLowerCase(),le==="select"||le==="input"&&Q.type==="file")var me=Cf;else if(Nc(Q))if(Hc)me=If;else{me=_f;var be=zf}else(le=Q.nodeName)&&le.toLowerCase()==="input"&&(Q.type==="checkbox"||Q.type==="radio")&&(me=Nf);if(me&&(me=me(e,B))){Ic(Z,me,r,G);break e}be&&be(e,Q,B),e==="focusout"&&(be=Q._wrapperState)&&be.controlled&&Q.type==="number"&&Ae(Q,"number",Q.value)}switch(be=B?fr(B):window,e){case"focusin":(Nc(be)||be.contentEditable==="true")&&(dr=be,Bs=B,Gr=null);break;case"focusout":Gr=Bs=dr=null;break;case"mousedown":Ws=!0;break;case"contextmenu":case"mouseup":case"dragend":Ws=!1,Bc(Z,r,G);break;case"selectionchange":if(Ef)break;case"keydown":case"keyup":Bc(Z,r,G)}var je;if(Ls)e:{switch(e){case"compositionstart":var _e="onCompositionStart";break e;case"compositionend":_e="onCompositionEnd";break e;case"compositionupdate":_e="onCompositionUpdate";break e}_e=void 0}else cr?zc(e,r)&&(_e="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(_e="onCompositionStart");_e&&(jc&&r.locale!=="ko"&&(cr||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&cr&&(je=xc()):(bt=G,Ns="value"in bt?bt.value:bt.textContent,cr=!0)),be=Xi(B,_e),0<be.length&&(_e=new kc(_e,e,null,r,G),Z.push({event:_e,listeners:be}),je?_e.data=je:(je=_c(r),je!==null&&(_e.data=je)))),(je=vf?kf(e,r):bf(e,r))&&(B=Xi(B,"onBeforeInput"),0<B.length&&(G=new kc("onBeforeInput","beforeinput",null,r,G),Z.push({event:G,listeners:B}),G.data=je))}Yc(Z,n)})}function ei(e,n,r){return{instance:e,listener:n,currentTarget:r}}function Xi(e,n){for(var r=n+"Capture",o=[];e!==null;){var l=e,u=l.stateNode;l.tag===5&&u!==null&&(l=u,u=Tr(e,r),u!=null&&o.unshift(ei(e,u,l)),u=Tr(e,n),u!=null&&o.push(ei(e,u,l))),e=e.return}return o}function pr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Qc(e,n,r,o,l){for(var u=n._reactName,g=[];r!==null&&r!==o;){var b=r,z=b.alternate,B=b.stateNode;if(z!==null&&z===o)break;b.tag===5&&B!==null&&(b=B,l?(z=Tr(r,u),z!=null&&g.unshift(ei(r,z,b))):l||(z=Tr(r,u),z!=null&&g.push(ei(r,z,b)))),r=r.return}g.length!==0&&e.push({event:n,listeners:g})}var Rf=/\r\n?/g,Mf=/\u0000|\uFFFD/g;function Jc(e){return(typeof e=="string"?e:""+e).replace(Rf,`
`).replace(Mf,"")}function Zi(e,n,r){if(n=Jc(n),Jc(e)!==n&&r)throw Error(a(425))}function eo(){}var Us=null,Vs=null;function Ys(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ks=typeof setTimeout=="function"?setTimeout:void 0,Bf=typeof clearTimeout=="function"?clearTimeout:void 0,Gc=typeof Promise=="function"?Promise:void 0,Wf=typeof queueMicrotask=="function"?queueMicrotask:typeof Gc<"u"?function(e){return Gc.resolve(null).then(e).catch(Pf)}:Ks;function Pf(e){setTimeout(function(){throw e})}function Qs(e,n){var r=n,o=0;do{var l=r.nextSibling;if(e.removeChild(r),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(o===0){e.removeChild(l),qr(n);return}o--}else r!=="$"&&r!=="$?"&&r!=="$!"||o++;r=l}while(r);qr(n)}function St(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Xc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(n===0)return e;n--}else r==="/$"&&n++}e=e.previousSibling}return null}var hr=Math.random().toString(36).slice(2),nt="__reactFiber$"+hr,ni="__reactProps$"+hr,at="__reactContainer$"+hr,Js="__reactEvents$"+hr,Of="__reactListeners$"+hr,Ff="__reactHandles$"+hr;function $t(e){var n=e[nt];if(n)return n;for(var r=e.parentNode;r;){if(n=r[at]||r[nt]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=Xc(e);e!==null;){if(r=e[nt])return r;e=Xc(e)}return n}e=r,r=e.parentNode}return null}function ti(e){return e=e[nt]||e[at],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function fr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function no(e){return e[ni]||null}var Gs=[],gr=-1;function Ct(e){return{current:e}}function qe(e){0>gr||(e.current=Gs[gr],Gs[gr]=null,gr--)}function Fe(e,n){gr++,Gs[gr]=e.current,e.current=n}var zt={},hn=Ct(zt),Sn=Ct(!1),qt=zt;function mr(e,n){var r=e.type.contextTypes;if(!r)return zt;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===n)return o.__reactInternalMemoizedMaskedChildContext;var l={},u;for(u in r)l[u]=n[u];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function Cn(e){return e=e.childContextTypes,e!=null}function to(){qe(Sn),qe(hn)}function Zc(e,n,r){if(hn.current!==zt)throw Error(a(168));Fe(hn,n),Fe(Sn,r)}function ed(e,n,r){var o=e.stateNode;if(n=n.childContextTypes,typeof o.getChildContext!="function")return r;o=o.getChildContext();for(var l in o)if(!(l in n))throw Error(a(108,ye(e)||"Unknown",l));return I({},r,o)}function ro(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||zt,qt=hn.current,Fe(hn,e),Fe(Sn,Sn.current),!0}function nd(e,n,r){var o=e.stateNode;if(!o)throw Error(a(169));r?(e=ed(e,n,qt),o.__reactInternalMemoizedMergedChildContext=e,qe(Sn),qe(hn),Fe(hn,e)):qe(Sn),Fe(Sn,r)}var lt=null,io=!1,Xs=!1;function td(e){lt===null?lt=[e]:lt.push(e)}function $f(e){io=!0,td(e)}function _t(){if(!Xs&&lt!==null){Xs=!0;var e=0,n=We;try{var r=lt;for(We=1;e<r.length;e++){var o=r[e];do o=o(!0);while(o!==null)}lt=null,io=!1}catch(l){throw lt!==null&&(lt=lt.slice(e+1)),ic(vs,_t),l}finally{We=n,Xs=!1}}return null}var yr=[],xr=0,oo=null,so=0,Rn=[],Mn=0,Ut=null,ct=1,dt="";function Vt(e,n){yr[xr++]=so,yr[xr++]=oo,oo=e,so=n}function rd(e,n,r){Rn[Mn++]=ct,Rn[Mn++]=dt,Rn[Mn++]=Ut,Ut=e;var o=ct;e=dt;var l=32-Un(o)-1;o&=~(1<<l),r+=1;var u=32-Un(n)+l;if(30<u){var g=l-l%5;u=(o&(1<<g)-1).toString(32),o>>=g,l-=g,ct=1<<32-Un(n)+l|r<<l|o,dt=u+e}else ct=1<<u|r<<l|o,dt=e}function Zs(e){e.return!==null&&(Vt(e,1),rd(e,1,0))}function ea(e){for(;e===oo;)oo=yr[--xr],yr[xr]=null,so=yr[--xr],yr[xr]=null;for(;e===Ut;)Ut=Rn[--Mn],Rn[Mn]=null,dt=Rn[--Mn],Rn[Mn]=null,ct=Rn[--Mn],Rn[Mn]=null}var En=null,Dn=null,Ye=!1,Yn=null;function id(e,n){var r=On(5,null,null,0);r.elementType="DELETED",r.stateNode=n,r.return=e,n=e.deletions,n===null?(e.deletions=[r],e.flags|=16):n.push(r)}function od(e,n){switch(e.tag){case 5:var r=e.type;return n=n.nodeType!==1||r.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,En=e,Dn=St(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,En=e,Dn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(r=Ut!==null?{id:ct,overflow:dt}:null,e.memoizedState={dehydrated:n,treeContext:r,retryLane:1073741824},r=On(18,null,null,0),r.stateNode=n,r.return=e,e.child=r,En=e,Dn=null,!0):!1;default:return!1}}function na(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ta(e){if(Ye){var n=Dn;if(n){var r=n;if(!od(e,n)){if(na(e))throw Error(a(418));n=St(r.nextSibling);var o=En;n&&od(e,n)?id(o,r):(e.flags=e.flags&-4097|2,Ye=!1,En=e)}}else{if(na(e))throw Error(a(418));e.flags=e.flags&-4097|2,Ye=!1,En=e}}}function sd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;En=e}function ao(e){if(e!==En)return!1;if(!Ye)return sd(e),Ye=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Ys(e.type,e.memoizedProps)),n&&(n=Dn)){if(na(e))throw ad(),Error(a(418));for(;n;)id(e,n),n=St(n.nextSibling)}if(sd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(n===0){Dn=St(e.nextSibling);break e}n--}else r!=="$"&&r!=="$!"&&r!=="$?"||n++}e=e.nextSibling}Dn=null}}else Dn=En?St(e.stateNode.nextSibling):null;return!0}function ad(){for(var e=Dn;e;)e=St(e.nextSibling)}function wr(){Dn=En=null,Ye=!1}function ra(e){Yn===null?Yn=[e]:Yn.push(e)}var qf=Y.ReactCurrentBatchConfig;function ri(e,n,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(a(309));var o=r.stateNode}if(!o)throw Error(a(147,e));var l=o,u=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===u?n.ref:(n=function(g){var b=l.refs;g===null?delete b[u]:b[u]=g},n._stringRef=u,n)}if(typeof e!="string")throw Error(a(284));if(!r._owner)throw Error(a(290,e))}return e}function lo(e,n){throw e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function ld(e){var n=e._init;return n(e._payload)}function cd(e){function n(T,H){if(e){var R=T.deletions;R===null?(T.deletions=[H],T.flags|=16):R.push(H)}}function r(T,H){if(!e)return null;for(;H!==null;)n(T,H),H=H.sibling;return null}function o(T,H){for(T=new Map;H!==null;)H.key!==null?T.set(H.key,H):T.set(H.index,H),H=H.sibling;return T}function l(T,H){return T=Tt(T,H),T.index=0,T.sibling=null,T}function u(T,H,R){return T.index=R,e?(R=T.alternate,R!==null?(R=R.index,R<H?(T.flags|=2,H):R):(T.flags|=2,H)):(T.flags|=1048576,H)}function g(T){return e&&T.alternate===null&&(T.flags|=2),T}function b(T,H,R,re){return H===null||H.tag!==6?(H=Ka(R,T.mode,re),H.return=T,H):(H=l(H,R),H.return=T,H)}function z(T,H,R,re){var me=R.type;return me===ee?G(T,H,R.props.children,re,R.key):H!==null&&(H.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Se&&ld(me)===H.type)?(re=l(H,R.props),re.ref=ri(T,H,R),re.return=T,re):(re=Do(R.type,R.key,R.props,null,T.mode,re),re.ref=ri(T,H,R),re.return=T,re)}function B(T,H,R,re){return H===null||H.tag!==4||H.stateNode.containerInfo!==R.containerInfo||H.stateNode.implementation!==R.implementation?(H=Qa(R,T.mode,re),H.return=T,H):(H=l(H,R.children||[]),H.return=T,H)}function G(T,H,R,re,me){return H===null||H.tag!==7?(H=er(R,T.mode,re,me),H.return=T,H):(H=l(H,R),H.return=T,H)}function Z(T,H,R){if(typeof H=="string"&&H!==""||typeof H=="number")return H=Ka(""+H,T.mode,R),H.return=T,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case M:return R=Do(H.type,H.key,H.props,null,T.mode,R),R.ref=ri(T,null,H),R.return=T,R;case U:return H=Qa(H,T.mode,R),H.return=T,H;case Se:var re=H._init;return Z(T,re(H._payload),R)}if(Pe(H)||X(H))return H=er(H,T.mode,R,null),H.return=T,H;lo(T,H)}return null}function Q(T,H,R,re){var me=H!==null?H.key:null;if(typeof R=="string"&&R!==""||typeof R=="number")return me!==null?null:b(T,H,""+R,re);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case M:return R.key===me?z(T,H,R,re):null;case U:return R.key===me?B(T,H,R,re):null;case Se:return me=R._init,Q(T,H,me(R._payload),re)}if(Pe(R)||X(R))return me!==null?null:G(T,H,R,re,null);lo(T,R)}return null}function le(T,H,R,re,me){if(typeof re=="string"&&re!==""||typeof re=="number")return T=T.get(R)||null,b(H,T,""+re,me);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case M:return T=T.get(re.key===null?R:re.key)||null,z(H,T,re,me);case U:return T=T.get(re.key===null?R:re.key)||null,B(H,T,re,me);case Se:var be=re._init;return le(T,H,R,be(re._payload),me)}if(Pe(re)||X(re))return T=T.get(R)||null,G(H,T,re,me,null);lo(H,re)}return null}function pe(T,H,R,re){for(var me=null,be=null,je=H,_e=H=0,cn=null;je!==null&&_e<R.length;_e++){je.index>_e?(cn=je,je=null):cn=je.sibling;var Me=Q(T,je,R[_e],re);if(Me===null){je===null&&(je=cn);break}e&&je&&Me.alternate===null&&n(T,je),H=u(Me,H,_e),be===null?me=Me:be.sibling=Me,be=Me,je=cn}if(_e===R.length)return r(T,je),Ye&&Vt(T,_e),me;if(je===null){for(;_e<R.length;_e++)je=Z(T,R[_e],re),je!==null&&(H=u(je,H,_e),be===null?me=je:be.sibling=je,be=je);return Ye&&Vt(T,_e),me}for(je=o(T,je);_e<R.length;_e++)cn=le(je,T,_e,R[_e],re),cn!==null&&(e&&cn.alternate!==null&&je.delete(cn.key===null?_e:cn.key),H=u(cn,H,_e),be===null?me=cn:be.sibling=cn,be=cn);return e&&je.forEach(function(Rt){return n(T,Rt)}),Ye&&Vt(T,_e),me}function he(T,H,R,re){var me=X(R);if(typeof me!="function")throw Error(a(150));if(R=me.call(R),R==null)throw Error(a(151));for(var be=me=null,je=H,_e=H=0,cn=null,Me=R.next();je!==null&&!Me.done;_e++,Me=R.next()){je.index>_e?(cn=je,je=null):cn=je.sibling;var Rt=Q(T,je,Me.value,re);if(Rt===null){je===null&&(je=cn);break}e&&je&&Rt.alternate===null&&n(T,je),H=u(Rt,H,_e),be===null?me=Rt:be.sibling=Rt,be=Rt,je=cn}if(Me.done)return r(T,je),Ye&&Vt(T,_e),me;if(je===null){for(;!Me.done;_e++,Me=R.next())Me=Z(T,Me.value,re),Me!==null&&(H=u(Me,H,_e),be===null?me=Me:be.sibling=Me,be=Me);return Ye&&Vt(T,_e),me}for(je=o(T,je);!Me.done;_e++,Me=R.next())Me=le(je,T,_e,Me.value,re),Me!==null&&(e&&Me.alternate!==null&&je.delete(Me.key===null?_e:Me.key),H=u(Me,H,_e),be===null?me=Me:be.sibling=Me,be=Me);return e&&je.forEach(function(jg){return n(T,jg)}),Ye&&Vt(T,_e),me}function nn(T,H,R,re){if(typeof R=="object"&&R!==null&&R.type===ee&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case M:e:{for(var me=R.key,be=H;be!==null;){if(be.key===me){if(me=R.type,me===ee){if(be.tag===7){r(T,be.sibling),H=l(be,R.props.children),H.return=T,T=H;break e}}else if(be.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Se&&ld(me)===be.type){r(T,be.sibling),H=l(be,R.props),H.ref=ri(T,be,R),H.return=T,T=H;break e}r(T,be);break}else n(T,be);be=be.sibling}R.type===ee?(H=er(R.props.children,T.mode,re,R.key),H.return=T,T=H):(re=Do(R.type,R.key,R.props,null,T.mode,re),re.ref=ri(T,H,R),re.return=T,T=re)}return g(T);case U:e:{for(be=R.key;H!==null;){if(H.key===be)if(H.tag===4&&H.stateNode.containerInfo===R.containerInfo&&H.stateNode.implementation===R.implementation){r(T,H.sibling),H=l(H,R.children||[]),H.return=T,T=H;break e}else{r(T,H);break}else n(T,H);H=H.sibling}H=Qa(R,T.mode,re),H.return=T,T=H}return g(T);case Se:return be=R._init,nn(T,H,be(R._payload),re)}if(Pe(R))return pe(T,H,R,re);if(X(R))return he(T,H,R,re);lo(T,R)}return typeof R=="string"&&R!==""||typeof R=="number"?(R=""+R,H!==null&&H.tag===6?(r(T,H.sibling),H=l(H,R),H.return=T,T=H):(r(T,H),H=Ka(R,T.mode,re),H.return=T,T=H),g(T)):r(T,H)}return nn}var vr=cd(!0),dd=cd(!1),co=Ct(null),uo=null,kr=null,ia=null;function oa(){ia=kr=uo=null}function sa(e){var n=co.current;qe(co),e._currentValue=n}function aa(e,n,r){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===r)break;e=e.return}}function br(e,n){uo=e,ia=kr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(zn=!0),e.firstContext=null)}function Bn(e){var n=e._currentValue;if(ia!==e)if(e={context:e,memoizedValue:n,next:null},kr===null){if(uo===null)throw Error(a(308));kr=e,uo.dependencies={lanes:0,firstContext:e}}else kr=kr.next=e;return n}var Yt=null;function la(e){Yt===null?Yt=[e]:Yt.push(e)}function ud(e,n,r,o){var l=n.interleaved;return l===null?(r.next=r,la(n)):(r.next=l.next,l.next=r),n.interleaved=r,ut(e,o)}function ut(e,n){e.lanes|=n;var r=e.alternate;for(r!==null&&(r.lanes|=n),r=e,e=e.return;e!==null;)e.childLanes|=n,r=e.alternate,r!==null&&(r.childLanes|=n),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Nt=!1;function ca(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function pd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function pt(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function It(e,n,r){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Re&2)!==0){var l=o.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),o.pending=n,ut(e,r)}return l=o.interleaved,l===null?(n.next=n,la(o)):(n.next=l.next,l.next=n),o.interleaved=n,ut(e,r)}function po(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194240)!==0)){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,js(e,r)}}function hd(e,n){var r=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var l=null,u=null;if(r=r.firstBaseUpdate,r!==null){do{var g={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};u===null?l=u=g:u=u.next=g,r=r.next}while(r!==null);u===null?l=u=n:u=u.next=n}else l=u=n;r={baseState:o.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:o.shared,effects:o.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}function ho(e,n,r,o){var l=e.updateQueue;Nt=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var z=b,B=z.next;z.next=null,g===null?u=B:g.next=B,g=z;var G=e.alternate;G!==null&&(G=G.updateQueue,b=G.lastBaseUpdate,b!==g&&(b===null?G.firstBaseUpdate=B:b.next=B,G.lastBaseUpdate=z))}if(u!==null){var Z=l.baseState;g=0,G=B=z=null,b=u;do{var Q=b.lane,le=b.eventTime;if((o&Q)===Q){G!==null&&(G=G.next={eventTime:le,lane:0,tag:b.tag,payload:b.payload,callback:b.callback,next:null});e:{var pe=e,he=b;switch(Q=n,le=r,he.tag){case 1:if(pe=he.payload,typeof pe=="function"){Z=pe.call(le,Z,Q);break e}Z=pe;break e;case 3:pe.flags=pe.flags&-65537|128;case 0:if(pe=he.payload,Q=typeof pe=="function"?pe.call(le,Z,Q):pe,Q==null)break e;Z=I({},Z,Q);break e;case 2:Nt=!0}}b.callback!==null&&b.lane!==0&&(e.flags|=64,Q=l.effects,Q===null?l.effects=[b]:Q.push(b))}else le={eventTime:le,lane:Q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},G===null?(B=G=le,z=Z):G=G.next=le,g|=Q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;Q=b,b=Q.next,Q.next=null,l.lastBaseUpdate=Q,l.shared.pending=null}}while(!0);if(G===null&&(z=Z),l.baseState=z,l.firstBaseUpdate=B,l.lastBaseUpdate=G,n=l.shared.interleaved,n!==null){l=n;do g|=l.lane,l=l.next;while(l!==n)}else u===null&&(l.shared.lanes=0);Jt|=g,e.lanes=g,e.memoizedState=Z}}function fd(e,n,r){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var o=e[n],l=o.callback;if(l!==null){if(o.callback=null,o=r,typeof l!="function")throw Error(a(191,l));l.call(o)}}}var ii={},tt=Ct(ii),oi=Ct(ii),si=Ct(ii);function Kt(e){if(e===ii)throw Error(a(174));return e}function da(e,n){switch(Fe(si,n),Fe(oi,e),Fe(tt,ii),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:se(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=se(n,e)}qe(tt),Fe(tt,n)}function jr(){qe(tt),qe(oi),qe(si)}function gd(e){Kt(si.current);var n=Kt(tt.current),r=se(n,e.type);n!==r&&(Fe(oi,e),Fe(tt,r))}function ua(e){oi.current===e&&(qe(tt),qe(oi))}var Qe=Ct(0);function fo(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=[];function ha(){for(var e=0;e<pa.length;e++)pa[e]._workInProgressVersionPrimary=null;pa.length=0}var go=Y.ReactCurrentDispatcher,fa=Y.ReactCurrentBatchConfig,Qt=0,Je=null,rn=null,an=null,mo=!1,ai=!1,li=0,Uf=0;function fn(){throw Error(a(321))}function ga(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!Vn(e[r],n[r]))return!1;return!0}function ma(e,n,r,o,l,u){if(Qt=u,Je=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,go.current=e===null||e.memoizedState===null?Qf:Jf,e=r(o,l),ai){u=0;do{if(ai=!1,li=0,25<=u)throw Error(a(301));u+=1,an=rn=null,n.updateQueue=null,go.current=Gf,e=r(o,l)}while(ai)}if(go.current=wo,n=rn!==null&&rn.next!==null,Qt=0,an=rn=Je=null,mo=!1,n)throw Error(a(300));return e}function ya(){var e=li!==0;return li=0,e}function rt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Je.memoizedState=an=e:an=an.next=e,an}function Wn(){if(rn===null){var e=Je.alternate;e=e!==null?e.memoizedState:null}else e=rn.next;var n=an===null?Je.memoizedState:an.next;if(n!==null)an=n,rn=e;else{if(e===null)throw Error(a(310));rn=e,e={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},an===null?Je.memoizedState=an=e:an=an.next=e}return an}function ci(e,n){return typeof n=="function"?n(e):n}function xa(e){var n=Wn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var o=rn,l=o.baseQueue,u=r.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}o.baseQueue=l=u,r.pending=null}if(l!==null){u=l.next,o=o.baseState;var b=g=null,z=null,B=u;do{var G=B.lane;if((Qt&G)===G)z!==null&&(z=z.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),o=B.hasEagerState?B.eagerState:e(o,B.action);else{var Z={lane:G,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};z===null?(b=z=Z,g=o):z=z.next=Z,Je.lanes|=G,Jt|=G}B=B.next}while(B!==null&&B!==u);z===null?g=o:z.next=b,Vn(o,n.memoizedState)||(zn=!0),n.memoizedState=o,n.baseState=g,n.baseQueue=z,r.lastRenderedState=o}if(e=r.interleaved,e!==null){l=e;do u=l.lane,Je.lanes|=u,Jt|=u,l=l.next;while(l!==e)}else l===null&&(r.lanes=0);return[n.memoizedState,r.dispatch]}function wa(e){var n=Wn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var o=r.dispatch,l=r.pending,u=n.memoizedState;if(l!==null){r.pending=null;var g=l=l.next;do u=e(u,g.action),g=g.next;while(g!==l);Vn(u,n.memoizedState)||(zn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),r.lastRenderedState=u}return[u,o]}function md(){}function yd(e,n){var r=Je,o=Wn(),l=n(),u=!Vn(o.memoizedState,l);if(u&&(o.memoizedState=l,zn=!0),o=o.queue,va(vd.bind(null,r,o,e),[e]),o.getSnapshot!==n||u||an!==null&&an.memoizedState.tag&1){if(r.flags|=2048,di(9,wd.bind(null,r,o,l,n),void 0,null),ln===null)throw Error(a(349));(Qt&30)!==0||xd(r,n,l)}return l}function xd(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=Je.updateQueue,n===null?(n={lastEffect:null,stores:null},Je.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function wd(e,n,r,o){n.value=r,n.getSnapshot=o,kd(n)&&bd(e)}function vd(e,n,r){return r(function(){kd(n)&&bd(e)})}function kd(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!Vn(e,r)}catch{return!0}}function bd(e){var n=ut(e,1);n!==null&&Gn(n,e,1,-1)}function jd(e){var n=rt();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:e},n.queue=e,e=e.dispatch=Kf.bind(null,Je,e),[n.memoizedState,e]}function di(e,n,r,o){return e={tag:e,create:n,destroy:r,deps:o,next:null},n=Je.updateQueue,n===null?(n={lastEffect:null,stores:null},Je.updateQueue=n,n.lastEffect=e.next=e):(r=n.lastEffect,r===null?n.lastEffect=e.next=e:(o=r.next,r.next=e,e.next=o,n.lastEffect=e)),e}function Sd(){return Wn().memoizedState}function yo(e,n,r,o){var l=rt();Je.flags|=e,l.memoizedState=di(1|n,r,void 0,o===void 0?null:o)}function xo(e,n,r,o){var l=Wn();o=o===void 0?null:o;var u=void 0;if(rn!==null){var g=rn.memoizedState;if(u=g.destroy,o!==null&&ga(o,g.deps)){l.memoizedState=di(n,r,u,o);return}}Je.flags|=e,l.memoizedState=di(1|n,r,u,o)}function Cd(e,n){return yo(8390656,8,e,n)}function va(e,n){return xo(2048,8,e,n)}function zd(e,n){return xo(4,2,e,n)}function _d(e,n){return xo(4,4,e,n)}function Nd(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Id(e,n,r){return r=r!=null?r.concat([e]):null,xo(4,4,Nd.bind(null,n,e),r)}function ka(){}function Hd(e,n){var r=Wn();n=n===void 0?null:n;var o=r.memoizedState;return o!==null&&n!==null&&ga(n,o[1])?o[0]:(r.memoizedState=[e,n],e)}function Ad(e,n){var r=Wn();n=n===void 0?null:n;var o=r.memoizedState;return o!==null&&n!==null&&ga(n,o[1])?o[0]:(e=e(),r.memoizedState=[e,n],e)}function Ed(e,n,r){return(Qt&21)===0?(e.baseState&&(e.baseState=!1,zn=!0),e.memoizedState=r):(Vn(r,n)||(r=lc(),Je.lanes|=r,Jt|=r,e.baseState=!0),n)}function Vf(e,n){var r=We;We=r!==0&&4>r?r:4,e(!0);var o=fa.transition;fa.transition={};try{e(!1),n()}finally{We=r,fa.transition=o}}function Dd(){return Wn().memoizedState}function Yf(e,n,r){var o=Dt(e);if(r={lane:o,action:r,hasEagerState:!1,eagerState:null,next:null},Ld(e))Td(n,r);else if(r=ud(e,n,r,o),r!==null){var l=wn();Gn(r,e,o,l),Rd(r,n,o)}}function Kf(e,n,r){var o=Dt(e),l={lane:o,action:r,hasEagerState:!1,eagerState:null,next:null};if(Ld(e))Td(n,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,b=u(g,r);if(l.hasEagerState=!0,l.eagerState=b,Vn(b,g)){var z=n.interleaved;z===null?(l.next=l,la(n)):(l.next=z.next,z.next=l),n.interleaved=l;return}}catch{}finally{}r=ud(e,n,l,o),r!==null&&(l=wn(),Gn(r,e,o,l),Rd(r,n,o))}}function Ld(e){var n=e.alternate;return e===Je||n!==null&&n===Je}function Td(e,n){ai=mo=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function Rd(e,n,r){if((r&4194240)!==0){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,js(e,r)}}var wo={readContext:Bn,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},Qf={readContext:Bn,useCallback:function(e,n){return rt().memoizedState=[e,n===void 0?null:n],e},useContext:Bn,useEffect:Cd,useImperativeHandle:function(e,n,r){return r=r!=null?r.concat([e]):null,yo(4194308,4,Nd.bind(null,n,e),r)},useLayoutEffect:function(e,n){return yo(4194308,4,e,n)},useInsertionEffect:function(e,n){return yo(4,2,e,n)},useMemo:function(e,n){var r=rt();return n=n===void 0?null:n,e=e(),r.memoizedState=[e,n],e},useReducer:function(e,n,r){var o=rt();return n=r!==void 0?r(n):n,o.memoizedState=o.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},o.queue=e,e=e.dispatch=Yf.bind(null,Je,e),[o.memoizedState,e]},useRef:function(e){var n=rt();return e={current:e},n.memoizedState=e},useState:jd,useDebugValue:ka,useDeferredValue:function(e){return rt().memoizedState=e},useTransition:function(){var e=jd(!1),n=e[0];return e=Vf.bind(null,e[1]),rt().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,r){var o=Je,l=rt();if(Ye){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),ln===null)throw Error(a(349));(Qt&30)!==0||xd(o,n,r)}l.memoizedState=r;var u={value:r,getSnapshot:n};return l.queue=u,Cd(vd.bind(null,o,u,e),[e]),o.flags|=2048,di(9,wd.bind(null,o,u,r,n),void 0,null),r},useId:function(){var e=rt(),n=ln.identifierPrefix;if(Ye){var r=dt,o=ct;r=(o&~(1<<32-Un(o)-1)).toString(32)+r,n=":"+n+"R"+r,r=li++,0<r&&(n+="H"+r.toString(32)),n+=":"}else r=Uf++,n=":"+n+"r"+r.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Jf={readContext:Bn,useCallback:Hd,useContext:Bn,useEffect:va,useImperativeHandle:Id,useInsertionEffect:zd,useLayoutEffect:_d,useMemo:Ad,useReducer:xa,useRef:Sd,useState:function(){return xa(ci)},useDebugValue:ka,useDeferredValue:function(e){var n=Wn();return Ed(n,rn.memoizedState,e)},useTransition:function(){var e=xa(ci)[0],n=Wn().memoizedState;return[e,n]},useMutableSource:md,useSyncExternalStore:yd,useId:Dd,unstable_isNewReconciler:!1},Gf={readContext:Bn,useCallback:Hd,useContext:Bn,useEffect:va,useImperativeHandle:Id,useInsertionEffect:zd,useLayoutEffect:_d,useMemo:Ad,useReducer:wa,useRef:Sd,useState:function(){return wa(ci)},useDebugValue:ka,useDeferredValue:function(e){var n=Wn();return rn===null?n.memoizedState=e:Ed(n,rn.memoizedState,e)},useTransition:function(){var e=wa(ci)[0],n=Wn().memoizedState;return[e,n]},useMutableSource:md,useSyncExternalStore:yd,useId:Dd,unstable_isNewReconciler:!1};function Kn(e,n){if(e&&e.defaultProps){n=I({},n),e=e.defaultProps;for(var r in e)n[r]===void 0&&(n[r]=e[r]);return n}return n}function ba(e,n,r,o){n=e.memoizedState,r=r(o,n),r=r==null?n:I({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var vo={isMounted:function(e){return(e=e._reactInternals)?Ft(e)===e:!1},enqueueSetState:function(e,n,r){e=e._reactInternals;var o=wn(),l=Dt(e),u=pt(o,l);u.payload=n,r!=null&&(u.callback=r),n=It(e,u,l),n!==null&&(Gn(n,e,l,o),po(n,e,l))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var o=wn(),l=Dt(e),u=pt(o,l);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=It(e,u,l),n!==null&&(Gn(n,e,l,o),po(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=wn(),o=Dt(e),l=pt(r,o);l.tag=2,n!=null&&(l.callback=n),n=It(e,l,o),n!==null&&(Gn(n,e,o,r),po(n,e,o))}};function Md(e,n,r,o,l,u,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,u,g):n.prototype&&n.prototype.isPureReactComponent?!Jr(r,o)||!Jr(l,u):!0}function Bd(e,n,r){var o=!1,l=zt,u=n.contextType;return typeof u=="object"&&u!==null?u=Bn(u):(l=Cn(n)?qt:hn.current,o=n.contextTypes,u=(o=o!=null)?mr(e,l):zt),n=new n(r,u),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=vo,e.stateNode=n,n._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=u),n}function Wd(e,n,r,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==e&&vo.enqueueReplaceState(n,n.state,null)}function ja(e,n,r,o){var l=e.stateNode;l.props=r,l.state=e.memoizedState,l.refs={},ca(e);var u=n.contextType;typeof u=="object"&&u!==null?l.context=Bn(u):(u=Cn(n)?qt:hn.current,l.context=mr(e,u)),l.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(ba(e,n,u,r),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&vo.enqueueReplaceState(l,l.state,null),ho(e,r,l,o),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Sr(e,n){try{var r="",o=n;do r+=te(o),o=o.return;while(o);var l=r}catch(u){l=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:n,stack:l,digest:null}}function Sa(e,n,r){return{value:e,source:null,stack:r??null,digest:n??null}}function Ca(e,n){try{console.error(n.value)}catch(r){setTimeout(function(){throw r})}}var Xf=typeof WeakMap=="function"?WeakMap:Map;function Pd(e,n,r){r=pt(-1,r),r.tag=3,r.payload={element:null};var o=n.value;return r.callback=function(){_o||(_o=!0,Pa=o),Ca(e,n)},r}function Od(e,n,r){r=pt(-1,r),r.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var l=n.value;r.payload=function(){return o(l)},r.callback=function(){Ca(e,n)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(r.callback=function(){Ca(e,n),typeof o!="function"&&(At===null?At=new Set([this]):At.add(this));var g=n.stack;this.componentDidCatch(n.value,{componentStack:g!==null?g:""})}),r}function Fd(e,n,r){var o=e.pingCache;if(o===null){o=e.pingCache=new Xf;var l=new Set;o.set(n,l)}else l=o.get(n),l===void 0&&(l=new Set,o.set(n,l));l.has(r)||(l.add(r),e=pg.bind(null,e,n,r),n.then(e,e))}function $d(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function qd(e,n,r,o,l){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(n=pt(-1,1),n.tag=2,It(r,n,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Zf=Y.ReactCurrentOwner,zn=!1;function xn(e,n,r,o){n.child=e===null?dd(n,null,r,o):vr(n,e.child,r,o)}function Ud(e,n,r,o,l){r=r.render;var u=n.ref;return br(n,l),o=ma(e,n,r,o,u,l),r=ya(),e!==null&&!zn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,ht(e,n,l)):(Ye&&r&&Zs(n),n.flags|=1,xn(e,n,o,l),n.child)}function Vd(e,n,r,o,l){if(e===null){var u=r.type;return typeof u=="function"&&!Ya(u)&&u.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(n.tag=15,n.type=u,Yd(e,n,u,o,l)):(e=Do(r.type,null,o,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,(e.lanes&l)===0){var g=u.memoizedProps;if(r=r.compare,r=r!==null?r:Jr,r(g,o)&&e.ref===n.ref)return ht(e,n,l)}return n.flags|=1,e=Tt(u,o),e.ref=n.ref,e.return=n,n.child=e}function Yd(e,n,r,o,l){if(e!==null){var u=e.memoizedProps;if(Jr(u,o)&&e.ref===n.ref)if(zn=!1,n.pendingProps=o=u,(e.lanes&l)!==0)(e.flags&131072)!==0&&(zn=!0);else return n.lanes=e.lanes,ht(e,n,l)}return za(e,n,r,o,l)}function Kd(e,n,r){var o=n.pendingProps,l=o.children,u=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Fe(zr,Ln),Ln|=r;else{if((r&1073741824)===0)return e=u!==null?u.baseLanes|r:r,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Fe(zr,Ln),Ln|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=u!==null?u.baseLanes:r,Fe(zr,Ln),Ln|=o}else u!==null?(o=u.baseLanes|r,n.memoizedState=null):o=r,Fe(zr,Ln),Ln|=o;return xn(e,n,l,r),n.child}function Qd(e,n){var r=n.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(n.flags|=512,n.flags|=2097152)}function za(e,n,r,o,l){var u=Cn(r)?qt:hn.current;return u=mr(n,u),br(n,l),r=ma(e,n,r,o,u,l),o=ya(),e!==null&&!zn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,ht(e,n,l)):(Ye&&o&&Zs(n),n.flags|=1,xn(e,n,r,l),n.child)}function Jd(e,n,r,o,l){if(Cn(r)){var u=!0;ro(n)}else u=!1;if(br(n,l),n.stateNode===null)bo(e,n),Bd(n,r,o),ja(n,r,o,l),o=!0;else if(e===null){var g=n.stateNode,b=n.memoizedProps;g.props=b;var z=g.context,B=r.contextType;typeof B=="object"&&B!==null?B=Bn(B):(B=Cn(r)?qt:hn.current,B=mr(n,B));var G=r.getDerivedStateFromProps,Z=typeof G=="function"||typeof g.getSnapshotBeforeUpdate=="function";Z||typeof g.UNSAFE_componentWillReceiveProps!="function"&&typeof g.componentWillReceiveProps!="function"||(b!==o||z!==B)&&Wd(n,g,o,B),Nt=!1;var Q=n.memoizedState;g.state=Q,ho(n,o,g,l),z=n.memoizedState,b!==o||Q!==z||Sn.current||Nt?(typeof G=="function"&&(ba(n,r,G,o),z=n.memoizedState),(b=Nt||Md(n,r,b,o,Q,z,B))?(Z||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount()),typeof g.componentDidMount=="function"&&(n.flags|=4194308)):(typeof g.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=z),g.props=o,g.state=z,g.context=B,o=b):(typeof g.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{g=n.stateNode,pd(e,n),b=n.memoizedProps,B=n.type===n.elementType?b:Kn(n.type,b),g.props=B,Z=n.pendingProps,Q=g.context,z=r.contextType,typeof z=="object"&&z!==null?z=Bn(z):(z=Cn(r)?qt:hn.current,z=mr(n,z));var le=r.getDerivedStateFromProps;(G=typeof le=="function"||typeof g.getSnapshotBeforeUpdate=="function")||typeof g.UNSAFE_componentWillReceiveProps!="function"&&typeof g.componentWillReceiveProps!="function"||(b!==Z||Q!==z)&&Wd(n,g,o,z),Nt=!1,Q=n.memoizedState,g.state=Q,ho(n,o,g,l);var pe=n.memoizedState;b!==Z||Q!==pe||Sn.current||Nt?(typeof le=="function"&&(ba(n,r,le,o),pe=n.memoizedState),(B=Nt||Md(n,r,B,o,Q,pe,z)||!1)?(G||typeof g.UNSAFE_componentWillUpdate!="function"&&typeof g.componentWillUpdate!="function"||(typeof g.componentWillUpdate=="function"&&g.componentWillUpdate(o,pe,z),typeof g.UNSAFE_componentWillUpdate=="function"&&g.UNSAFE_componentWillUpdate(o,pe,z)),typeof g.componentDidUpdate=="function"&&(n.flags|=4),typeof g.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof g.componentDidUpdate!="function"||b===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof g.getSnapshotBeforeUpdate!="function"||b===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=pe),g.props=o,g.state=pe,g.context=z,o=B):(typeof g.componentDidUpdate!="function"||b===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof g.getSnapshotBeforeUpdate!="function"||b===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),o=!1)}return _a(e,n,r,o,u,l)}function _a(e,n,r,o,l,u){Qd(e,n);var g=(n.flags&128)!==0;if(!o&&!g)return l&&nd(n,r,!1),ht(e,n,u);o=n.stateNode,Zf.current=n;var b=g&&typeof r.getDerivedStateFromError!="function"?null:o.render();return n.flags|=1,e!==null&&g?(n.child=vr(n,e.child,null,u),n.child=vr(n,null,b,u)):xn(e,n,b,u),n.memoizedState=o.state,l&&nd(n,r,!0),n.child}function Gd(e){var n=e.stateNode;n.pendingContext?Zc(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Zc(e,n.context,!1),da(e,n.containerInfo)}function Xd(e,n,r,o,l){return wr(),ra(l),n.flags|=256,xn(e,n,r,o),n.child}var Na={dehydrated:null,treeContext:null,retryLane:0};function Ia(e){return{baseLanes:e,cachePool:null,transitions:null}}function Zd(e,n,r){var o=n.pendingProps,l=Qe.current,u=!1,g=(n.flags&128)!==0,b;if((b=g)||(b=e!==null&&e.memoizedState===null?!1:(l&2)!==0),b?(u=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Fe(Qe,l&1),e===null)return ta(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(g=o.children,e=o.fallback,u?(o=n.mode,u=n.child,g={mode:"hidden",children:g},(o&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=g):u=Lo(g,o,0,null),e=er(e,o,r,null),u.return=n,e.return=n,u.sibling=e,n.child=u,n.child.memoizedState=Ia(r),n.memoizedState=Na,e):Ha(n,g));if(l=e.memoizedState,l!==null&&(b=l.dehydrated,b!==null))return eg(e,n,g,o,b,l,r);if(u){u=o.fallback,g=n.mode,l=e.child,b=l.sibling;var z={mode:"hidden",children:o.children};return(g&1)===0&&n.child!==l?(o=n.child,o.childLanes=0,o.pendingProps=z,n.deletions=null):(o=Tt(l,z),o.subtreeFlags=l.subtreeFlags&14680064),b!==null?u=Tt(b,u):(u=er(u,g,r,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,o=u,u=n.child,g=e.child.memoizedState,g=g===null?Ia(r):{baseLanes:g.baseLanes|r,cachePool:null,transitions:g.transitions},u.memoizedState=g,u.childLanes=e.childLanes&~r,n.memoizedState=Na,o}return u=e.child,e=u.sibling,o=Tt(u,{mode:"visible",children:o.children}),(n.mode&1)===0&&(o.lanes=r),o.return=n,o.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=o,n.memoizedState=null,o}function Ha(e,n){return n=Lo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function ko(e,n,r,o){return o!==null&&ra(o),vr(n,e.child,null,r),e=Ha(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function eg(e,n,r,o,l,u,g){if(r)return n.flags&256?(n.flags&=-257,o=Sa(Error(a(422))),ko(e,n,g,o)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(u=o.fallback,l=n.mode,o=Lo({mode:"visible",children:o.children},l,0,null),u=er(u,l,g,null),u.flags|=2,o.return=n,u.return=n,o.sibling=u,n.child=o,(n.mode&1)!==0&&vr(n,e.child,null,g),n.child.memoizedState=Ia(g),n.memoizedState=Na,u);if((n.mode&1)===0)return ko(e,n,g,null);if(l.data==="$!"){if(o=l.nextSibling&&l.nextSibling.dataset,o)var b=o.dgst;return o=b,u=Error(a(419)),o=Sa(u,o,void 0),ko(e,n,g,o)}if(b=(g&e.childLanes)!==0,zn||b){if(o=ln,o!==null){switch(g&-g){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(o.suspendedLanes|g))!==0?0:l,l!==0&&l!==u.retryLane&&(u.retryLane=l,ut(e,l),Gn(o,e,l,-1))}return Va(),o=Sa(Error(a(421))),ko(e,n,g,o)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=hg.bind(null,e),l._reactRetry=n,null):(e=u.treeContext,Dn=St(l.nextSibling),En=n,Ye=!0,Yn=null,e!==null&&(Rn[Mn++]=ct,Rn[Mn++]=dt,Rn[Mn++]=Ut,ct=e.id,dt=e.overflow,Ut=n),n=Ha(n,o.children),n.flags|=4096,n)}function eu(e,n,r){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),aa(e.return,n,r)}function Aa(e,n,r,o,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:l}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=o,u.tail=r,u.tailMode=l)}function nu(e,n,r){var o=n.pendingProps,l=o.revealOrder,u=o.tail;if(xn(e,n,o.children,r),o=Qe.current,(o&2)!==0)o=o&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&eu(e,r,n);else if(e.tag===19)eu(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(Fe(Qe,o),(n.mode&1)===0)n.memoizedState=null;else switch(l){case"forwards":for(r=n.child,l=null;r!==null;)e=r.alternate,e!==null&&fo(e)===null&&(l=r),r=r.sibling;r=l,r===null?(l=n.child,n.child=null):(l=r.sibling,r.sibling=null),Aa(n,!1,l,r,u);break;case"backwards":for(r=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&fo(e)===null){n.child=l;break}e=l.sibling,l.sibling=r,r=l,l=e}Aa(n,!0,r,null,u);break;case"together":Aa(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function bo(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function ht(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Jt|=n.lanes,(r&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Tt(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Tt(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function ng(e,n,r){switch(n.tag){case 3:Gd(n),wr();break;case 5:gd(n);break;case 1:Cn(n.type)&&ro(n);break;case 4:da(n,n.stateNode.containerInfo);break;case 10:var o=n.type._context,l=n.memoizedProps.value;Fe(co,o._currentValue),o._currentValue=l;break;case 13:if(o=n.memoizedState,o!==null)return o.dehydrated!==null?(Fe(Qe,Qe.current&1),n.flags|=128,null):(r&n.child.childLanes)!==0?Zd(e,n,r):(Fe(Qe,Qe.current&1),e=ht(e,n,r),e!==null?e.sibling:null);Fe(Qe,Qe.current&1);break;case 19:if(o=(r&n.childLanes)!==0,(e.flags&128)!==0){if(o)return nu(e,n,r);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Fe(Qe,Qe.current),o)break;return null;case 22:case 23:return n.lanes=0,Kd(e,n,r)}return ht(e,n,r)}var tu,Ea,ru,iu;tu=function(e,n){for(var r=n.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},Ea=function(){},ru=function(e,n,r,o){var l=e.memoizedProps;if(l!==o){e=n.stateNode,Kt(tt.current);var u=null;switch(r){case"input":l=Ee(e,l),o=Ee(e,o),u=[];break;case"select":l=I({},l,{value:void 0}),o=I({},o,{value:void 0}),u=[];break;case"textarea":l=ze(e,l),o=ze(e,o),u=[];break;default:typeof l.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=eo)}ps(r,o);var g;r=null;for(B in l)if(!o.hasOwnProperty(B)&&l.hasOwnProperty(B)&&l[B]!=null)if(B==="style"){var b=l[B];for(g in b)b.hasOwnProperty(g)&&(r||(r={}),r[g]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(d.hasOwnProperty(B)?u||(u=[]):(u=u||[]).push(B,null));for(B in o){var z=o[B];if(b=l!=null?l[B]:void 0,o.hasOwnProperty(B)&&z!==b&&(z!=null||b!=null))if(B==="style")if(b){for(g in b)!b.hasOwnProperty(g)||z&&z.hasOwnProperty(g)||(r||(r={}),r[g]="");for(g in z)z.hasOwnProperty(g)&&b[g]!==z[g]&&(r||(r={}),r[g]=z[g])}else r||(u||(u=[]),u.push(B,r)),r=z;else B==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,b=b?b.__html:void 0,z!=null&&b!==z&&(u=u||[]).push(B,z)):B==="children"?typeof z!="string"&&typeof z!="number"||(u=u||[]).push(B,""+z):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(d.hasOwnProperty(B)?(z!=null&&B==="onScroll"&&$e("scroll",e),u||b===z||(u=[])):(u=u||[]).push(B,z))}r&&(u=u||[]).push("style",r);var B=u;(n.updateQueue=B)&&(n.flags|=4)}},iu=function(e,n,r,o){r!==o&&(n.flags|=4)};function ui(e,n){if(!Ye)switch(e.tailMode){case"hidden":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function gn(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,o=0;if(n)for(var l=e.child;l!==null;)r|=l.lanes|l.childLanes,o|=l.subtreeFlags&14680064,o|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)r|=l.lanes|l.childLanes,o|=l.subtreeFlags,o|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=o,e.childLanes=r,n}function tg(e,n,r){var o=n.pendingProps;switch(ea(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(n),null;case 1:return Cn(n.type)&&to(),gn(n),null;case 3:return o=n.stateNode,jr(),qe(Sn),qe(hn),ha(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ao(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Yn!==null&&($a(Yn),Yn=null))),Ea(e,n),gn(n),null;case 5:ua(n);var l=Kt(si.current);if(r=n.type,e!==null&&n.stateNode!=null)ru(e,n,r,o,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!o){if(n.stateNode===null)throw Error(a(166));return gn(n),null}if(e=Kt(tt.current),ao(n)){o=n.stateNode,r=n.type;var u=n.memoizedProps;switch(o[nt]=n,o[ni]=u,e=(n.mode&1)!==0,r){case"dialog":$e("cancel",o),$e("close",o);break;case"iframe":case"object":case"embed":$e("load",o);break;case"video":case"audio":for(l=0;l<Xr.length;l++)$e(Xr[l],o);break;case"source":$e("error",o);break;case"img":case"image":case"link":$e("error",o),$e("load",o);break;case"details":$e("toggle",o);break;case"input":ke(o,u),$e("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!u.multiple},$e("invalid",o);break;case"textarea":Te(o,u),$e("invalid",o)}ps(r,u),l=null;for(var g in u)if(u.hasOwnProperty(g)){var b=u[g];g==="children"?typeof b=="string"?o.textContent!==b&&(u.suppressHydrationWarning!==!0&&Zi(o.textContent,b,e),l=["children",b]):typeof b=="number"&&o.textContent!==""+b&&(u.suppressHydrationWarning!==!0&&Zi(o.textContent,b,e),l=["children",""+b]):d.hasOwnProperty(g)&&b!=null&&g==="onScroll"&&$e("scroll",o)}switch(r){case"input":Ze(o),Ke(o,u,!0);break;case"textarea":Ze(o),V(o);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(o.onclick=eo)}o=l,n.updateQueue=o,o!==null&&(n.flags|=4)}else{g=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ie(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=g.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=g.createElement(r,{is:o.is}):(e=g.createElement(r),r==="select"&&(g=e,o.multiple?g.multiple=!0:o.size&&(g.size=o.size))):e=g.createElementNS(e,r),e[nt]=n,e[ni]=o,tu(e,n,!1,!1),n.stateNode=e;e:{switch(g=hs(r,o),r){case"dialog":$e("cancel",e),$e("close",e),l=o;break;case"iframe":case"object":case"embed":$e("load",e),l=o;break;case"video":case"audio":for(l=0;l<Xr.length;l++)$e(Xr[l],e);l=o;break;case"source":$e("error",e),l=o;break;case"img":case"image":case"link":$e("error",e),$e("load",e),l=o;break;case"details":$e("toggle",e),l=o;break;case"input":ke(e,o),l=Ee(e,o),$e("invalid",e);break;case"option":l=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},l=I({},o,{value:void 0}),$e("invalid",e);break;case"textarea":Te(e,o),l=ze(e,o),$e("invalid",e);break;default:l=o}ps(r,l),b=l;for(u in b)if(b.hasOwnProperty(u)){var z=b[u];u==="style"?Yl(e,z):u==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Le(e,z)):u==="children"?typeof z=="string"?(r!=="textarea"||z!=="")&&sn(e,z):typeof z=="number"&&sn(e,""+z):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(d.hasOwnProperty(u)?z!=null&&u==="onScroll"&&$e("scroll",e):z!=null&&O(e,u,z,g))}switch(r){case"input":Ze(e),Ke(e,o,!1);break;case"textarea":Ze(e),V(e);break;case"option":o.value!=null&&e.setAttribute("value",""+ne(o.value));break;case"select":e.multiple=!!o.multiple,u=o.value,u!=null?dn(e,!!o.multiple,u,!1):o.defaultValue!=null&&dn(e,!!o.multiple,o.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=eo)}switch(r){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return gn(n),null;case 6:if(e&&n.stateNode!=null)iu(e,n,e.memoizedProps,o);else{if(typeof o!="string"&&n.stateNode===null)throw Error(a(166));if(r=Kt(si.current),Kt(tt.current),ao(n)){if(o=n.stateNode,r=n.memoizedProps,o[nt]=n,(u=o.nodeValue!==r)&&(e=En,e!==null))switch(e.tag){case 3:Zi(o.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Zi(o.nodeValue,r,(e.mode&1)!==0)}u&&(n.flags|=4)}else o=(r.nodeType===9?r:r.ownerDocument).createTextNode(o),o[nt]=n,n.stateNode=o}return gn(n),null;case 13:if(qe(Qe),o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ye&&Dn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)ad(),wr(),n.flags|=98560,u=!1;else if(u=ao(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[nt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;gn(n),u=!1}else Yn!==null&&($a(Yn),Yn=null),u=!0;if(!u)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=r,n):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(Qe.current&1)!==0?on===0&&(on=3):Va())),n.updateQueue!==null&&(n.flags|=4),gn(n),null);case 4:return jr(),Ea(e,n),e===null&&Zr(n.stateNode.containerInfo),gn(n),null;case 10:return sa(n.type._context),gn(n),null;case 17:return Cn(n.type)&&to(),gn(n),null;case 19:if(qe(Qe),u=n.memoizedState,u===null)return gn(n),null;if(o=(n.flags&128)!==0,g=u.rendering,g===null)if(o)ui(u,!1);else{if(on!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(g=fo(e),g!==null){for(n.flags|=128,ui(u,!1),o=g.updateQueue,o!==null&&(n.updateQueue=o,n.flags|=4),n.subtreeFlags=0,o=r,r=n.child;r!==null;)u=r,e=o,u.flags&=14680066,g=u.alternate,g===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=g.childLanes,u.lanes=g.lanes,u.child=g.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=g.memoizedProps,u.memoizedState=g.memoizedState,u.updateQueue=g.updateQueue,u.type=g.type,e=g.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return Fe(Qe,Qe.current&1|2),n.child}e=e.sibling}u.tail!==null&&en()>_r&&(n.flags|=128,o=!0,ui(u,!1),n.lanes=4194304)}else{if(!o)if(e=fo(g),e!==null){if(n.flags|=128,o=!0,r=e.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),ui(u,!0),u.tail===null&&u.tailMode==="hidden"&&!g.alternate&&!Ye)return gn(n),null}else 2*en()-u.renderingStartTime>_r&&r!==1073741824&&(n.flags|=128,o=!0,ui(u,!1),n.lanes=4194304);u.isBackwards?(g.sibling=n.child,n.child=g):(r=u.last,r!==null?r.sibling=g:n.child=g,u.last=g)}return u.tail!==null?(n=u.tail,u.rendering=n,u.tail=n.sibling,u.renderingStartTime=en(),n.sibling=null,r=Qe.current,Fe(Qe,o?r&1|2:r&1),n):(gn(n),null);case 22:case 23:return Ua(),o=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(n.flags|=8192),o&&(n.mode&1)!==0?(Ln&1073741824)!==0&&(gn(n),n.subtreeFlags&6&&(n.flags|=8192)):gn(n),null;case 24:return null;case 25:return null}throw Error(a(156,n.tag))}function rg(e,n){switch(ea(n),n.tag){case 1:return Cn(n.type)&&to(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return jr(),qe(Sn),qe(hn),ha(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return ua(n),null;case 13:if(qe(Qe),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));wr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return qe(Qe),null;case 4:return jr(),null;case 10:return sa(n.type._context),null;case 22:case 23:return Ua(),null;case 24:return null;default:return null}}var jo=!1,mn=!1,ig=typeof WeakSet=="function"?WeakSet:Set,ce=null;function Cr(e,n){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(o){Xe(e,n,o)}else r.current=null}function Da(e,n,r){try{r()}catch(o){Xe(e,n,o)}}var ou=!1;function og(e,n){if(Us=Fi,e=Mc(),Ms(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var o=r.getSelection&&r.getSelection();if(o&&o.rangeCount!==0){r=o.anchorNode;var l=o.anchorOffset,u=o.focusNode;o=o.focusOffset;try{r.nodeType,u.nodeType}catch{r=null;break e}var g=0,b=-1,z=-1,B=0,G=0,Z=e,Q=null;n:for(;;){for(var le;Z!==r||l!==0&&Z.nodeType!==3||(b=g+l),Z!==u||o!==0&&Z.nodeType!==3||(z=g+o),Z.nodeType===3&&(g+=Z.nodeValue.length),(le=Z.firstChild)!==null;)Q=Z,Z=le;for(;;){if(Z===e)break n;if(Q===r&&++B===l&&(b=g),Q===u&&++G===o&&(z=g),(le=Z.nextSibling)!==null)break;Z=Q,Q=Z.parentNode}Z=le}r=b===-1||z===-1?null:{start:b,end:z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Vs={focusedElem:e,selectionRange:r},Fi=!1,ce=n;ce!==null;)if(n=ce,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,ce=e;else for(;ce!==null;){n=ce;try{var pe=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(pe!==null){var he=pe.memoizedProps,nn=pe.memoizedState,T=n.stateNode,H=T.getSnapshotBeforeUpdate(n.elementType===n.type?he:Kn(n.type,he),nn);T.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var R=n.stateNode.containerInfo;R.nodeType===1?R.textContent="":R.nodeType===9&&R.documentElement&&R.removeChild(R.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(re){Xe(n,n.return,re)}if(e=n.sibling,e!==null){e.return=n.return,ce=e;break}ce=n.return}return pe=ou,ou=!1,pe}function pi(e,n,r){var o=n.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var l=o=o.next;do{if((l.tag&e)===e){var u=l.destroy;l.destroy=void 0,u!==void 0&&Da(n,r,u)}l=l.next}while(l!==o)}}function So(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var o=r.create;r.destroy=o()}r=r.next}while(r!==n)}}function La(e){var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof n=="function"?n(e):n.current=e}}function su(e){var n=e.alternate;n!==null&&(e.alternate=null,su(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[nt],delete n[ni],delete n[Js],delete n[Of],delete n[Ff])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function au(e){return e.tag===5||e.tag===3||e.tag===4}function lu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||au(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ta(e,n,r){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?r.nodeType===8?r.parentNode.insertBefore(e,n):r.insertBefore(e,n):(r.nodeType===8?(n=r.parentNode,n.insertBefore(e,r)):(n=r,n.appendChild(e)),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=eo));else if(o!==4&&(e=e.child,e!==null))for(Ta(e,n,r),e=e.sibling;e!==null;)Ta(e,n,r),e=e.sibling}function Ra(e,n,r){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Ra(e,n,r),e=e.sibling;e!==null;)Ra(e,n,r),e=e.sibling}var un=null,Qn=!1;function Ht(e,n,r){for(r=r.child;r!==null;)cu(e,n,r),r=r.sibling}function cu(e,n,r){if(et&&typeof et.onCommitFiberUnmount=="function")try{et.onCommitFiberUnmount(Ri,r)}catch{}switch(r.tag){case 5:mn||Cr(r,n);case 6:var o=un,l=Qn;un=null,Ht(e,n,r),un=o,Qn=l,un!==null&&(Qn?(e=un,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):un.removeChild(r.stateNode));break;case 18:un!==null&&(Qn?(e=un,r=r.stateNode,e.nodeType===8?Qs(e.parentNode,r):e.nodeType===1&&Qs(e,r),qr(e)):Qs(un,r.stateNode));break;case 4:o=un,l=Qn,un=r.stateNode.containerInfo,Qn=!0,Ht(e,n,r),un=o,Qn=l;break;case 0:case 11:case 14:case 15:if(!mn&&(o=r.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){l=o=o.next;do{var u=l,g=u.destroy;u=u.tag,g!==void 0&&((u&2)!==0||(u&4)!==0)&&Da(r,n,g),l=l.next}while(l!==o)}Ht(e,n,r);break;case 1:if(!mn&&(Cr(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=r.memoizedProps,o.state=r.memoizedState,o.componentWillUnmount()}catch(b){Xe(r,n,b)}Ht(e,n,r);break;case 21:Ht(e,n,r);break;case 22:r.mode&1?(mn=(o=mn)||r.memoizedState!==null,Ht(e,n,r),mn=o):Ht(e,n,r);break;default:Ht(e,n,r)}}function du(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new ig),n.forEach(function(o){var l=fg.bind(null,e,o);r.has(o)||(r.add(o),o.then(l,l))})}}function Jn(e,n){var r=n.deletions;if(r!==null)for(var o=0;o<r.length;o++){var l=r[o];try{var u=e,g=n,b=g;e:for(;b!==null;){switch(b.tag){case 5:un=b.stateNode,Qn=!1;break e;case 3:un=b.stateNode.containerInfo,Qn=!0;break e;case 4:un=b.stateNode.containerInfo,Qn=!0;break e}b=b.return}if(un===null)throw Error(a(160));cu(u,g,l),un=null,Qn=!1;var z=l.alternate;z!==null&&(z.return=null),l.return=null}catch(B){Xe(l,n,B)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)uu(n,e),n=n.sibling}function uu(e,n){var r=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Jn(n,e),it(e),o&4){try{pi(3,e,e.return),So(3,e)}catch(he){Xe(e,e.return,he)}try{pi(5,e,e.return)}catch(he){Xe(e,e.return,he)}}break;case 1:Jn(n,e),it(e),o&512&&r!==null&&Cr(r,r.return);break;case 5:if(Jn(n,e),it(e),o&512&&r!==null&&Cr(r,r.return),e.flags&32){var l=e.stateNode;try{sn(l,"")}catch(he){Xe(e,e.return,he)}}if(o&4&&(l=e.stateNode,l!=null)){var u=e.memoizedProps,g=r!==null?r.memoizedProps:u,b=e.type,z=e.updateQueue;if(e.updateQueue=null,z!==null)try{b==="input"&&u.type==="radio"&&u.name!=null&&ae(l,u),hs(b,g);var B=hs(b,u);for(g=0;g<z.length;g+=2){var G=z[g],Z=z[g+1];G==="style"?Yl(l,Z):G==="dangerouslySetInnerHTML"?Le(l,Z):G==="children"?sn(l,Z):O(l,G,Z,B)}switch(b){case"input":we(l,u);break;case"textarea":jn(l,u);break;case"select":var Q=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!u.multiple;var le=u.value;le!=null?dn(l,!!u.multiple,le,!1):Q!==!!u.multiple&&(u.defaultValue!=null?dn(l,!!u.multiple,u.defaultValue,!0):dn(l,!!u.multiple,u.multiple?[]:"",!1))}l[ni]=u}catch(he){Xe(e,e.return,he)}}break;case 6:if(Jn(n,e),it(e),o&4){if(e.stateNode===null)throw Error(a(162));l=e.stateNode,u=e.memoizedProps;try{l.nodeValue=u}catch(he){Xe(e,e.return,he)}}break;case 3:if(Jn(n,e),it(e),o&4&&r!==null&&r.memoizedState.isDehydrated)try{qr(n.containerInfo)}catch(he){Xe(e,e.return,he)}break;case 4:Jn(n,e),it(e);break;case 13:Jn(n,e),it(e),l=e.child,l.flags&8192&&(u=l.memoizedState!==null,l.stateNode.isHidden=u,!u||l.alternate!==null&&l.alternate.memoizedState!==null||(Wa=en())),o&4&&du(e);break;case 22:if(G=r!==null&&r.memoizedState!==null,e.mode&1?(mn=(B=mn)||G,Jn(n,e),mn=B):Jn(n,e),it(e),o&8192){if(B=e.memoizedState!==null,(e.stateNode.isHidden=B)&&!G&&(e.mode&1)!==0)for(ce=e,G=e.child;G!==null;){for(Z=ce=G;ce!==null;){switch(Q=ce,le=Q.child,Q.tag){case 0:case 11:case 14:case 15:pi(4,Q,Q.return);break;case 1:Cr(Q,Q.return);var pe=Q.stateNode;if(typeof pe.componentWillUnmount=="function"){o=Q,r=Q.return;try{n=o,pe.props=n.memoizedProps,pe.state=n.memoizedState,pe.componentWillUnmount()}catch(he){Xe(o,r,he)}}break;case 5:Cr(Q,Q.return);break;case 22:if(Q.memoizedState!==null){fu(Z);continue}}le!==null?(le.return=Q,ce=le):fu(Z)}G=G.sibling}e:for(G=null,Z=e;;){if(Z.tag===5){if(G===null){G=Z;try{l=Z.stateNode,B?(u=l.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(b=Z.stateNode,z=Z.memoizedProps.style,g=z!=null&&z.hasOwnProperty("display")?z.display:null,b.style.display=Vl("display",g))}catch(he){Xe(e,e.return,he)}}}else if(Z.tag===6){if(G===null)try{Z.stateNode.nodeValue=B?"":Z.memoizedProps}catch(he){Xe(e,e.return,he)}}else if((Z.tag!==22&&Z.tag!==23||Z.memoizedState===null||Z===e)&&Z.child!==null){Z.child.return=Z,Z=Z.child;continue}if(Z===e)break e;for(;Z.sibling===null;){if(Z.return===null||Z.return===e)break e;G===Z&&(G=null),Z=Z.return}G===Z&&(G=null),Z.sibling.return=Z.return,Z=Z.sibling}}break;case 19:Jn(n,e),it(e),o&4&&du(e);break;case 21:break;default:Jn(n,e),it(e)}}function it(e){var n=e.flags;if(n&2){try{e:{for(var r=e.return;r!==null;){if(au(r)){var o=r;break e}r=r.return}throw Error(a(160))}switch(o.tag){case 5:var l=o.stateNode;o.flags&32&&(sn(l,""),o.flags&=-33);var u=lu(e);Ra(e,u,l);break;case 3:case 4:var g=o.stateNode.containerInfo,b=lu(e);Ta(e,b,g);break;default:throw Error(a(161))}}catch(z){Xe(e,e.return,z)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function sg(e,n,r){ce=e,pu(e)}function pu(e,n,r){for(var o=(e.mode&1)!==0;ce!==null;){var l=ce,u=l.child;if(l.tag===22&&o){var g=l.memoizedState!==null||jo;if(!g){var b=l.alternate,z=b!==null&&b.memoizedState!==null||mn;b=jo;var B=mn;if(jo=g,(mn=z)&&!B)for(ce=l;ce!==null;)g=ce,z=g.child,g.tag===22&&g.memoizedState!==null?gu(l):z!==null?(z.return=g,ce=z):gu(l);for(;u!==null;)ce=u,pu(u),u=u.sibling;ce=l,jo=b,mn=B}hu(e)}else(l.subtreeFlags&8772)!==0&&u!==null?(u.return=l,ce=u):hu(e)}}function hu(e){for(;ce!==null;){var n=ce;if((n.flags&8772)!==0){var r=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:mn||So(5,n);break;case 1:var o=n.stateNode;if(n.flags&4&&!mn)if(r===null)o.componentDidMount();else{var l=n.elementType===n.type?r.memoizedProps:Kn(n.type,r.memoizedProps);o.componentDidUpdate(l,r.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var u=n.updateQueue;u!==null&&fd(n,u,o);break;case 3:var g=n.updateQueue;if(g!==null){if(r=null,n.child!==null)switch(n.child.tag){case 5:r=n.child.stateNode;break;case 1:r=n.child.stateNode}fd(n,g,r)}break;case 5:var b=n.stateNode;if(r===null&&n.flags&4){r=b;var z=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&r.focus();break;case"img":z.src&&(r.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var B=n.alternate;if(B!==null){var G=B.memoizedState;if(G!==null){var Z=G.dehydrated;Z!==null&&qr(Z)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}mn||n.flags&512&&La(n)}catch(Q){Xe(n,n.return,Q)}}if(n===e){ce=null;break}if(r=n.sibling,r!==null){r.return=n.return,ce=r;break}ce=n.return}}function fu(e){for(;ce!==null;){var n=ce;if(n===e){ce=null;break}var r=n.sibling;if(r!==null){r.return=n.return,ce=r;break}ce=n.return}}function gu(e){for(;ce!==null;){var n=ce;try{switch(n.tag){case 0:case 11:case 15:var r=n.return;try{So(4,n)}catch(z){Xe(n,r,z)}break;case 1:var o=n.stateNode;if(typeof o.componentDidMount=="function"){var l=n.return;try{o.componentDidMount()}catch(z){Xe(n,l,z)}}var u=n.return;try{La(n)}catch(z){Xe(n,u,z)}break;case 5:var g=n.return;try{La(n)}catch(z){Xe(n,g,z)}}}catch(z){Xe(n,n.return,z)}if(n===e){ce=null;break}var b=n.sibling;if(b!==null){b.return=n.return,ce=b;break}ce=n.return}}var ag=Math.ceil,Co=Y.ReactCurrentDispatcher,Ma=Y.ReactCurrentOwner,Pn=Y.ReactCurrentBatchConfig,Re=0,ln=null,tn=null,pn=0,Ln=0,zr=Ct(0),on=0,hi=null,Jt=0,zo=0,Ba=0,fi=null,_n=null,Wa=0,_r=1/0,ft=null,_o=!1,Pa=null,At=null,No=!1,Et=null,Io=0,gi=0,Oa=null,Ho=-1,Ao=0;function wn(){return(Re&6)!==0?en():Ho!==-1?Ho:Ho=en()}function Dt(e){return(e.mode&1)===0?1:(Re&2)!==0&&pn!==0?pn&-pn:qf.transition!==null?(Ao===0&&(Ao=lc()),Ao):(e=We,e!==0||(e=window.event,e=e===void 0?16:yc(e.type)),e)}function Gn(e,n,r,o){if(50<gi)throw gi=0,Oa=null,Error(a(185));Wr(e,r,o),((Re&2)===0||e!==ln)&&(e===ln&&((Re&2)===0&&(zo|=r),on===4&&Lt(e,pn)),Nn(e,o),r===1&&Re===0&&(n.mode&1)===0&&(_r=en()+500,io&&_t()))}function Nn(e,n){var r=e.callbackNode;$h(e,n);var o=Wi(e,e===ln?pn:0);if(o===0)r!==null&&oc(r),e.callbackNode=null,e.callbackPriority=0;else if(n=o&-o,e.callbackPriority!==n){if(r!=null&&oc(r),n===1)e.tag===0?$f(yu.bind(null,e)):td(yu.bind(null,e)),Wf(function(){(Re&6)===0&&_t()}),r=null;else{switch(cc(o)){case 1:r=vs;break;case 4:r=sc;break;case 16:r=Ti;break;case 536870912:r=ac;break;default:r=Ti}r=Cu(r,mu.bind(null,e))}e.callbackPriority=n,e.callbackNode=r}}function mu(e,n){if(Ho=-1,Ao=0,(Re&6)!==0)throw Error(a(327));var r=e.callbackNode;if(Nr()&&e.callbackNode!==r)return null;var o=Wi(e,e===ln?pn:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||n)n=Eo(e,o);else{n=o;var l=Re;Re|=2;var u=wu();(ln!==e||pn!==n)&&(ft=null,_r=en()+500,Xt(e,n));do try{dg();break}catch(b){xu(e,b)}while(!0);oa(),Co.current=u,Re=l,tn!==null?n=0:(ln=null,pn=0,n=on)}if(n!==0){if(n===2&&(l=ks(e),l!==0&&(o=l,n=Fa(e,l))),n===1)throw r=hi,Xt(e,0),Lt(e,o),Nn(e,en()),r;if(n===6)Lt(e,o);else{if(l=e.current.alternate,(o&30)===0&&!lg(l)&&(n=Eo(e,o),n===2&&(u=ks(e),u!==0&&(o=u,n=Fa(e,u))),n===1))throw r=hi,Xt(e,0),Lt(e,o),Nn(e,en()),r;switch(e.finishedWork=l,e.finishedLanes=o,n){case 0:case 1:throw Error(a(345));case 2:Zt(e,_n,ft);break;case 3:if(Lt(e,o),(o&130023424)===o&&(n=Wa+500-en(),10<n)){if(Wi(e,0)!==0)break;if(l=e.suspendedLanes,(l&o)!==o){wn(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ks(Zt.bind(null,e,_n,ft),n);break}Zt(e,_n,ft);break;case 4:if(Lt(e,o),(o&4194240)===o)break;for(n=e.eventTimes,l=-1;0<o;){var g=31-Un(o);u=1<<g,g=n[g],g>l&&(l=g),o&=~u}if(o=l,o=en()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*ag(o/1960))-o,10<o){e.timeoutHandle=Ks(Zt.bind(null,e,_n,ft),o);break}Zt(e,_n,ft);break;case 5:Zt(e,_n,ft);break;default:throw Error(a(329))}}}return Nn(e,en()),e.callbackNode===r?mu.bind(null,e):null}function Fa(e,n){var r=fi;return e.current.memoizedState.isDehydrated&&(Xt(e,n).flags|=256),e=Eo(e,n),e!==2&&(n=_n,_n=r,n!==null&&$a(n)),e}function $a(e){_n===null?_n=e:_n.push.apply(_n,e)}function lg(e){for(var n=e;;){if(n.flags&16384){var r=n.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var o=0;o<r.length;o++){var l=r[o],u=l.getSnapshot;l=l.value;try{if(!Vn(u(),l))return!1}catch{return!1}}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Lt(e,n){for(n&=~Ba,n&=~zo,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var r=31-Un(n),o=1<<r;e[r]=-1,n&=~o}}function yu(e){if((Re&6)!==0)throw Error(a(327));Nr();var n=Wi(e,0);if((n&1)===0)return Nn(e,en()),null;var r=Eo(e,n);if(e.tag!==0&&r===2){var o=ks(e);o!==0&&(n=o,r=Fa(e,o))}if(r===1)throw r=hi,Xt(e,0),Lt(e,n),Nn(e,en()),r;if(r===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Zt(e,_n,ft),Nn(e,en()),null}function qa(e,n){var r=Re;Re|=1;try{return e(n)}finally{Re=r,Re===0&&(_r=en()+500,io&&_t())}}function Gt(e){Et!==null&&Et.tag===0&&(Re&6)===0&&Nr();var n=Re;Re|=1;var r=Pn.transition,o=We;try{if(Pn.transition=null,We=1,e)return e()}finally{We=o,Pn.transition=r,Re=n,(Re&6)===0&&_t()}}function Ua(){Ln=zr.current,qe(zr)}function Xt(e,n){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Bf(r)),tn!==null)for(r=tn.return;r!==null;){var o=r;switch(ea(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&to();break;case 3:jr(),qe(Sn),qe(hn),ha();break;case 5:ua(o);break;case 4:jr();break;case 13:qe(Qe);break;case 19:qe(Qe);break;case 10:sa(o.type._context);break;case 22:case 23:Ua()}r=r.return}if(ln=e,tn=e=Tt(e.current,null),pn=Ln=n,on=0,hi=null,Ba=zo=Jt=0,_n=fi=null,Yt!==null){for(n=0;n<Yt.length;n++)if(r=Yt[n],o=r.interleaved,o!==null){r.interleaved=null;var l=o.next,u=r.pending;if(u!==null){var g=u.next;u.next=l,o.next=g}r.pending=o}Yt=null}return e}function xu(e,n){do{var r=tn;try{if(oa(),go.current=wo,mo){for(var o=Je.memoizedState;o!==null;){var l=o.queue;l!==null&&(l.pending=null),o=o.next}mo=!1}if(Qt=0,an=rn=Je=null,ai=!1,li=0,Ma.current=null,r===null||r.return===null){on=1,hi=n,tn=null;break}e:{var u=e,g=r.return,b=r,z=n;if(n=pn,b.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var B=z,G=b,Z=G.tag;if((G.mode&1)===0&&(Z===0||Z===11||Z===15)){var Q=G.alternate;Q?(G.updateQueue=Q.updateQueue,G.memoizedState=Q.memoizedState,G.lanes=Q.lanes):(G.updateQueue=null,G.memoizedState=null)}var le=$d(g);if(le!==null){le.flags&=-257,qd(le,g,b,u,n),le.mode&1&&Fd(u,B,n),n=le,z=B;var pe=n.updateQueue;if(pe===null){var he=new Set;he.add(z),n.updateQueue=he}else pe.add(z);break e}else{if((n&1)===0){Fd(u,B,n),Va();break e}z=Error(a(426))}}else if(Ye&&b.mode&1){var nn=$d(g);if(nn!==null){(nn.flags&65536)===0&&(nn.flags|=256),qd(nn,g,b,u,n),ra(Sr(z,b));break e}}u=z=Sr(z,b),on!==4&&(on=2),fi===null?fi=[u]:fi.push(u),u=g;do{switch(u.tag){case 3:u.flags|=65536,n&=-n,u.lanes|=n;var T=Pd(u,z,n);hd(u,T);break e;case 1:b=z;var H=u.type,R=u.stateNode;if((u.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||R!==null&&typeof R.componentDidCatch=="function"&&(At===null||!At.has(R)))){u.flags|=65536,n&=-n,u.lanes|=n;var re=Od(u,b,n);hd(u,re);break e}}u=u.return}while(u!==null)}ku(r)}catch(me){n=me,tn===r&&r!==null&&(tn=r=r.return);continue}break}while(!0)}function wu(){var e=Co.current;return Co.current=wo,e===null?wo:e}function Va(){(on===0||on===3||on===2)&&(on=4),ln===null||(Jt&268435455)===0&&(zo&268435455)===0||Lt(ln,pn)}function Eo(e,n){var r=Re;Re|=2;var o=wu();(ln!==e||pn!==n)&&(ft=null,Xt(e,n));do try{cg();break}catch(l){xu(e,l)}while(!0);if(oa(),Re=r,Co.current=o,tn!==null)throw Error(a(261));return ln=null,pn=0,on}function cg(){for(;tn!==null;)vu(tn)}function dg(){for(;tn!==null&&!Lh();)vu(tn)}function vu(e){var n=Su(e.alternate,e,Ln);e.memoizedProps=e.pendingProps,n===null?ku(e):tn=n,Ma.current=null}function ku(e){var n=e;do{var r=n.alternate;if(e=n.return,(n.flags&32768)===0){if(r=tg(r,n,Ln),r!==null){tn=r;return}}else{if(r=rg(r,n),r!==null){r.flags&=32767,tn=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{on=6,tn=null;return}}if(n=n.sibling,n!==null){tn=n;return}tn=n=e}while(n!==null);on===0&&(on=5)}function Zt(e,n,r){var o=We,l=Pn.transition;try{Pn.transition=null,We=1,ug(e,n,r,o)}finally{Pn.transition=l,We=o}return null}function ug(e,n,r,o){do Nr();while(Et!==null);if((Re&6)!==0)throw Error(a(327));r=e.finishedWork;var l=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var u=r.lanes|r.childLanes;if(qh(e,u),e===ln&&(tn=ln=null,pn=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||No||(No=!0,Cu(Ti,function(){return Nr(),null})),u=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||u){u=Pn.transition,Pn.transition=null;var g=We;We=1;var b=Re;Re|=4,Ma.current=null,og(e,r),uu(r,e),Af(Vs),Fi=!!Us,Vs=Us=null,e.current=r,sg(r),Th(),Re=b,We=g,Pn.transition=u}else e.current=r;if(No&&(No=!1,Et=e,Io=l),u=e.pendingLanes,u===0&&(At=null),Bh(r.stateNode),Nn(e,en()),n!==null)for(o=e.onRecoverableError,r=0;r<n.length;r++)l=n[r],o(l.value,{componentStack:l.stack,digest:l.digest});if(_o)throw _o=!1,e=Pa,Pa=null,e;return(Io&1)!==0&&e.tag!==0&&Nr(),u=e.pendingLanes,(u&1)!==0?e===Oa?gi++:(gi=0,Oa=e):gi=0,_t(),null}function Nr(){if(Et!==null){var e=cc(Io),n=Pn.transition,r=We;try{if(Pn.transition=null,We=16>e?16:e,Et===null)var o=!1;else{if(e=Et,Et=null,Io=0,(Re&6)!==0)throw Error(a(331));var l=Re;for(Re|=4,ce=e.current;ce!==null;){var u=ce,g=u.child;if((ce.flags&16)!==0){var b=u.deletions;if(b!==null){for(var z=0;z<b.length;z++){var B=b[z];for(ce=B;ce!==null;){var G=ce;switch(G.tag){case 0:case 11:case 15:pi(8,G,u)}var Z=G.child;if(Z!==null)Z.return=G,ce=Z;else for(;ce!==null;){G=ce;var Q=G.sibling,le=G.return;if(su(G),G===B){ce=null;break}if(Q!==null){Q.return=le,ce=Q;break}ce=le}}}var pe=u.alternate;if(pe!==null){var he=pe.child;if(he!==null){pe.child=null;do{var nn=he.sibling;he.sibling=null,he=nn}while(he!==null)}}ce=u}}if((u.subtreeFlags&2064)!==0&&g!==null)g.return=u,ce=g;else e:for(;ce!==null;){if(u=ce,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:pi(9,u,u.return)}var T=u.sibling;if(T!==null){T.return=u.return,ce=T;break e}ce=u.return}}var H=e.current;for(ce=H;ce!==null;){g=ce;var R=g.child;if((g.subtreeFlags&2064)!==0&&R!==null)R.return=g,ce=R;else e:for(g=H;ce!==null;){if(b=ce,(b.flags&2048)!==0)try{switch(b.tag){case 0:case 11:case 15:So(9,b)}}catch(me){Xe(b,b.return,me)}if(b===g){ce=null;break e}var re=b.sibling;if(re!==null){re.return=b.return,ce=re;break e}ce=b.return}}if(Re=l,_t(),et&&typeof et.onPostCommitFiberRoot=="function")try{et.onPostCommitFiberRoot(Ri,e)}catch{}o=!0}return o}finally{We=r,Pn.transition=n}}return!1}function bu(e,n,r){n=Sr(r,n),n=Pd(e,n,1),e=It(e,n,1),n=wn(),e!==null&&(Wr(e,1,n),Nn(e,n))}function Xe(e,n,r){if(e.tag===3)bu(e,e,r);else for(;n!==null;){if(n.tag===3){bu(n,e,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(At===null||!At.has(o))){e=Sr(r,e),e=Od(n,e,1),n=It(n,e,1),e=wn(),n!==null&&(Wr(n,1,e),Nn(n,e));break}}n=n.return}}function pg(e,n,r){var o=e.pingCache;o!==null&&o.delete(n),n=wn(),e.pingedLanes|=e.suspendedLanes&r,ln===e&&(pn&r)===r&&(on===4||on===3&&(pn&130023424)===pn&&500>en()-Wa?Xt(e,0):Ba|=r),Nn(e,n)}function ju(e,n){n===0&&((e.mode&1)===0?n=1:(n=Bi,Bi<<=1,(Bi&130023424)===0&&(Bi=4194304)));var r=wn();e=ut(e,n),e!==null&&(Wr(e,n,r),Nn(e,r))}function hg(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),ju(e,r)}function fg(e,n){var r=0;switch(e.tag){case 13:var o=e.stateNode,l=e.memoizedState;l!==null&&(r=l.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(a(314))}o!==null&&o.delete(n),ju(e,r)}var Su;Su=function(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps||Sn.current)zn=!0;else{if((e.lanes&r)===0&&(n.flags&128)===0)return zn=!1,ng(e,n,r);zn=(e.flags&131072)!==0}else zn=!1,Ye&&(n.flags&1048576)!==0&&rd(n,so,n.index);switch(n.lanes=0,n.tag){case 2:var o=n.type;bo(e,n),e=n.pendingProps;var l=mr(n,hn.current);br(n,r),l=ma(null,n,o,e,l,r);var u=ya();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Cn(o)?(u=!0,ro(n)):u=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ca(n),l.updater=vo,n.stateNode=l,l._reactInternals=n,ja(n,o,e,r),n=_a(null,n,o,!0,u,r)):(n.tag=0,Ye&&u&&Zs(n),xn(null,n,l,r),n=n.child),n;case 16:o=n.elementType;e:{switch(bo(e,n),e=n.pendingProps,l=o._init,o=l(o._payload),n.type=o,l=n.tag=mg(o),e=Kn(o,e),l){case 0:n=za(null,n,o,e,r);break e;case 1:n=Jd(null,n,o,e,r);break e;case 11:n=Ud(null,n,o,e,r);break e;case 14:n=Vd(null,n,o,Kn(o.type,e),r);break e}throw Error(a(306,o,""))}return n;case 0:return o=n.type,l=n.pendingProps,l=n.elementType===o?l:Kn(o,l),za(e,n,o,l,r);case 1:return o=n.type,l=n.pendingProps,l=n.elementType===o?l:Kn(o,l),Jd(e,n,o,l,r);case 3:e:{if(Gd(n),e===null)throw Error(a(387));o=n.pendingProps,u=n.memoizedState,l=u.element,pd(e,n),ho(n,o,null,r);var g=n.memoizedState;if(o=g.element,u.isDehydrated)if(u={element:o,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){l=Sr(Error(a(423)),n),n=Xd(e,n,o,r,l);break e}else if(o!==l){l=Sr(Error(a(424)),n),n=Xd(e,n,o,r,l);break e}else for(Dn=St(n.stateNode.containerInfo.firstChild),En=n,Ye=!0,Yn=null,r=dd(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(wr(),o===l){n=ht(e,n,r);break e}xn(e,n,o,r)}n=n.child}return n;case 5:return gd(n),e===null&&ta(n),o=n.type,l=n.pendingProps,u=e!==null?e.memoizedProps:null,g=l.children,Ys(o,l)?g=null:u!==null&&Ys(o,u)&&(n.flags|=32),Qd(e,n),xn(e,n,g,r),n.child;case 6:return e===null&&ta(n),null;case 13:return Zd(e,n,r);case 4:return da(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=vr(n,null,o,r):xn(e,n,o,r),n.child;case 11:return o=n.type,l=n.pendingProps,l=n.elementType===o?l:Kn(o,l),Ud(e,n,o,l,r);case 7:return xn(e,n,n.pendingProps,r),n.child;case 8:return xn(e,n,n.pendingProps.children,r),n.child;case 12:return xn(e,n,n.pendingProps.children,r),n.child;case 10:e:{if(o=n.type._context,l=n.pendingProps,u=n.memoizedProps,g=l.value,Fe(co,o._currentValue),o._currentValue=g,u!==null)if(Vn(u.value,g)){if(u.children===l.children&&!Sn.current){n=ht(e,n,r);break e}}else for(u=n.child,u!==null&&(u.return=n);u!==null;){var b=u.dependencies;if(b!==null){g=u.child;for(var z=b.firstContext;z!==null;){if(z.context===o){if(u.tag===1){z=pt(-1,r&-r),z.tag=2;var B=u.updateQueue;if(B!==null){B=B.shared;var G=B.pending;G===null?z.next=z:(z.next=G.next,G.next=z),B.pending=z}}u.lanes|=r,z=u.alternate,z!==null&&(z.lanes|=r),aa(u.return,r,n),b.lanes|=r;break}z=z.next}}else if(u.tag===10)g=u.type===n.type?null:u.child;else if(u.tag===18){if(g=u.return,g===null)throw Error(a(341));g.lanes|=r,b=g.alternate,b!==null&&(b.lanes|=r),aa(g,r,n),g=u.sibling}else g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===n){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}xn(e,n,l.children,r),n=n.child}return n;case 9:return l=n.type,o=n.pendingProps.children,br(n,r),l=Bn(l),o=o(l),n.flags|=1,xn(e,n,o,r),n.child;case 14:return o=n.type,l=Kn(o,n.pendingProps),l=Kn(o.type,l),Vd(e,n,o,l,r);case 15:return Yd(e,n,n.type,n.pendingProps,r);case 17:return o=n.type,l=n.pendingProps,l=n.elementType===o?l:Kn(o,l),bo(e,n),n.tag=1,Cn(o)?(e=!0,ro(n)):e=!1,br(n,r),Bd(n,o,l),ja(n,o,l,r),_a(null,n,o,!0,e,r);case 19:return nu(e,n,r);case 22:return Kd(e,n,r)}throw Error(a(156,n.tag))};function Cu(e,n){return ic(e,n)}function gg(e,n,r,o){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function On(e,n,r,o){return new gg(e,n,r,o)}function Ya(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mg(e){if(typeof e=="function")return Ya(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ie)return 11;if(e===de)return 14}return 2}function Tt(e,n){var r=e.alternate;return r===null?(r=On(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Do(e,n,r,o,l,u){var g=2;if(o=e,typeof e=="function")Ya(e)&&(g=1);else if(typeof e=="string")g=5;else e:switch(e){case ee:return er(r.children,l,u,n);case F:g=8,l|=8;break;case $:return e=On(12,r,n,l|2),e.elementType=$,e.lanes=u,e;case ge:return e=On(13,r,n,l),e.elementType=ge,e.lanes=u,e;case Ce:return e=On(19,r,n,l),e.elementType=Ce,e.lanes=u,e;case J:return Lo(r,l,u,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case K:g=10;break e;case oe:g=9;break e;case ie:g=11;break e;case de:g=14;break e;case Se:g=16,o=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return n=On(g,r,n,l),n.elementType=e,n.type=o,n.lanes=u,n}function er(e,n,r,o){return e=On(7,e,o,n),e.lanes=r,e}function Lo(e,n,r,o){return e=On(22,e,o,n),e.elementType=J,e.lanes=r,e.stateNode={isHidden:!1},e}function Ka(e,n,r){return e=On(6,e,null,n),e.lanes=r,e}function Qa(e,n,r){return n=On(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function yg(e,n,r,o,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bs(0),this.expirationTimes=bs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bs(0),this.identifierPrefix=o,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ja(e,n,r,o,l,u,g,b,z){return e=new yg(e,n,r,b,z),n===1?(n=1,u===!0&&(n|=8)):n=0,u=On(3,null,null,n),e.current=u,u.stateNode=e,u.memoizedState={element:o,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},ca(u),e}function xg(e,n,r){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:o==null?null:""+o,children:e,containerInfo:n,implementation:r}}function zu(e){if(!e)return zt;e=e._reactInternals;e:{if(Ft(e)!==e||e.tag!==1)throw Error(a(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Cn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(a(171))}if(e.tag===1){var r=e.type;if(Cn(r))return ed(e,r,n)}return n}function _u(e,n,r,o,l,u,g,b,z){return e=Ja(r,o,!0,e,l,u,g,b,z),e.context=zu(null),r=e.current,o=wn(),l=Dt(r),u=pt(o,l),u.callback=n??null,It(r,u,l),e.current.lanes=l,Wr(e,l,o),Nn(e,o),e}function To(e,n,r,o){var l=n.current,u=wn(),g=Dt(l);return r=zu(r),n.context===null?n.context=r:n.pendingContext=r,n=pt(u,g),n.payload={element:e},o=o===void 0?null:o,o!==null&&(n.callback=o),e=It(l,n,g),e!==null&&(Gn(e,l,g,u),po(e,l,g)),g}function Ro(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Nu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Ga(e,n){Nu(e,n),(e=e.alternate)&&Nu(e,n)}function wg(){return null}var Iu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Xa(e){this._internalRoot=e}Mo.prototype.render=Xa.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));To(e,n,null,null)},Mo.prototype.unmount=Xa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Gt(function(){To(null,e,null,null)}),n[at]=null}};function Mo(e){this._internalRoot=e}Mo.prototype.unstable_scheduleHydration=function(e){if(e){var n=pc();e={blockedOn:null,target:e,priority:n};for(var r=0;r<kt.length&&n!==0&&n<kt[r].priority;r++);kt.splice(r,0,e),r===0&&gc(e)}};function Za(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Hu(){}function vg(e,n,r,o,l){if(l){if(typeof o=="function"){var u=o;o=function(){var B=Ro(g);u.call(B)}}var g=_u(n,o,e,0,null,!1,!1,"",Hu);return e._reactRootContainer=g,e[at]=g.current,Zr(e.nodeType===8?e.parentNode:e),Gt(),g}for(;l=e.lastChild;)e.removeChild(l);if(typeof o=="function"){var b=o;o=function(){var B=Ro(z);b.call(B)}}var z=Ja(e,0,!1,null,null,!1,!1,"",Hu);return e._reactRootContainer=z,e[at]=z.current,Zr(e.nodeType===8?e.parentNode:e),Gt(function(){To(n,z,r,o)}),z}function Wo(e,n,r,o,l){var u=r._reactRootContainer;if(u){var g=u;if(typeof l=="function"){var b=l;l=function(){var z=Ro(g);b.call(z)}}To(n,g,e,l)}else g=vg(r,n,e,l,o);return Ro(g)}dc=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var r=Br(n.pendingLanes);r!==0&&(js(n,r|1),Nn(n,en()),(Re&6)===0&&(_r=en()+500,_t()))}break;case 13:Gt(function(){var o=ut(e,1);if(o!==null){var l=wn();Gn(o,e,1,l)}}),Ga(e,1)}},Ss=function(e){if(e.tag===13){var n=ut(e,134217728);if(n!==null){var r=wn();Gn(n,e,134217728,r)}Ga(e,134217728)}},uc=function(e){if(e.tag===13){var n=Dt(e),r=ut(e,n);if(r!==null){var o=wn();Gn(r,e,n,o)}Ga(e,n)}},pc=function(){return We},hc=function(e,n){var r=We;try{return We=e,n()}finally{We=r}},ms=function(e,n,r){switch(n){case"input":if(we(e,r),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==e&&o.form===e.form){var l=no(o);if(!l)throw Error(a(90));Ge(o),we(o,l)}}}break;case"textarea":jn(e,r);break;case"select":n=r.value,n!=null&&dn(e,!!r.multiple,n,!1)}},Gl=qa,Xl=Gt;var kg={usingClientEntryPoint:!1,Events:[ti,fr,no,Ql,Jl,qa]},mi={findFiberByHostInstance:$t,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bg={bundleType:mi.bundleType,version:mi.version,rendererPackageName:mi.rendererPackageName,rendererConfig:mi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Y.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=tc(e),e===null?null:e.stateNode},findFiberByHostInstance:mi.findFiberByHostInstance||wg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Po=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Po.isDisabled&&Po.supportsFiber)try{Ri=Po.inject(bg),et=Po}catch{}}return In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kg,In.createPortal=function(e,n){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Za(n))throw Error(a(200));return xg(e,n,null,r)},In.createRoot=function(e,n){if(!Za(e))throw Error(a(299));var r=!1,o="",l=Iu;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=Ja(e,1,!1,null,null,r,!1,o,l),e[at]=n.current,Zr(e.nodeType===8?e.parentNode:e),new Xa(n)},In.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=tc(n),e=e===null?null:e.stateNode,e},In.flushSync=function(e){return Gt(e)},In.hydrate=function(e,n,r){if(!Bo(n))throw Error(a(200));return Wo(null,e,n,!0,r)},In.hydrateRoot=function(e,n,r){if(!Za(e))throw Error(a(405));var o=r!=null&&r.hydratedSources||null,l=!1,u="",g=Iu;if(r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(g=r.onRecoverableError)),n=_u(n,null,e,1,r??null,l,!1,u,g),e[at]=n.current,Zr(e),o)for(e=0;e<o.length;e++)r=o[e],l=r._getVersion,l=l(r._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[r,l]:n.mutableSourceEagerHydrationData.push(r,l);return new Mo(n)},In.render=function(e,n,r){if(!Bo(n))throw Error(a(200));return Wo(null,e,n,!1,r)},In.unmountComponentAtNode=function(e){if(!Bo(e))throw Error(a(40));return e._reactRootContainer?(Gt(function(){Wo(null,null,e,!1,function(){e._reactRootContainer=null,e[at]=null})}),!0):!1},In.unstable_batchedUpdates=qa,In.unstable_renderSubtreeIntoContainer=function(e,n,r,o){if(!Bo(r))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return Wo(e,n,r,!1,o)},In.version="18.3.1-next-f1338f8080-20240426",In}var Bu;function Ag(){if(Bu)return tl.exports;Bu=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(s){console.error(s)}}return i(),tl.exports=Hg(),tl.exports}var Wu;function Eg(){if(Wu)return Oo;Wu=1;var i=Ag();return Oo.createRoot=i.createRoot,Oo.hydrateRoot=i.hydrateRoot,Oo}var Dg=Eg();const Lg=Ep(Dg);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dp=(...i)=>i.filter((s,a,c)=>!!s&&s.trim()!==""&&c.indexOf(s)===a).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=v.forwardRef(({color:i="currentColor",size:s=24,strokeWidth:a=2,absoluteStrokeWidth:c,className:d="",children:p,iconNode:f,...h},m)=>v.createElement("svg",{ref:m,...Rg,width:s,height:s,stroke:i,strokeWidth:c?Number(a)*24/Number(s):a,className:Dp("lucide",d),...h},[...f.map(([y,x])=>v.createElement(y,x)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=(i,s)=>{const a=v.forwardRef(({className:c,...d},p)=>v.createElement(Mg,{ref:p,iconNode:s,className:Dp(`lucide-${Tg(i)}`,c),...d}));return a.displayName=`${i}`,a};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=fe("ArrowDownUp",[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"m21 8-4-4-4 4",key:"1c9v7m"}],["path",{d:"M17 4v16",key:"7dpous"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=fe("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pu=fe("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=fe("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=fe("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=fe("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg=fe("Bug",[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Og=fe("CalendarCheck",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hl=fe("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fg=fe("CalendarPlus",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8",key:"3spt84"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M16 19h6",key:"xwg31i"}],["path",{d:"M19 16v6",key:"tddt3s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=fe("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ir=fe("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=fe("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Si=fe("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=fe("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ts=fe("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=fe("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug=fe("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=fe("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ol=fe("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=fe("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tr=fe("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fl=fe("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=fe("Ellipsis",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=fe("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg=fe("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=fe("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg=fe("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=fe("FileUp",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=fe("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zo=fe("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=fe("Folder",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=fe("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=fe("Headphones",[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ci=fe("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=fe("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zi=fe("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=fe("Languages",[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=fe("Library",[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=fe("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tm=fe("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=fe("ListOrdered",[["path",{d:"M10 12h11",key:"6m4ad9"}],["path",{d:"M10 18h11",key:"11hvi2"}],["path",{d:"M10 6h11",key:"c7qv1k"}],["path",{d:"M4 10h2",key:"16xx2s"}],["path",{d:"M4 6h1v4",key:"cnovpq"}],["path",{d:"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1",key:"m9a95d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bi=fe("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $u=fe("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qu=fe("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=fe("NotebookPen",[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",key:"re6nr2"}],["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"pqwjuv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=fe("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=fe("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=fe("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=fe("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=fe("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=fe("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=fe("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gl=fe("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ml=fe("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ls=fe("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zl=fe("StickyNote",[["path",{d:"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z",key:"qazsjp"}],["path",{d:"M15 3v4a2 2 0 0 0 2 2h4",key:"40519r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=fe("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=fe("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=fe("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yn=fe("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=fe("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Vu=[{id:"home",label:"首页",icon:nm},{id:"notes",label:"笔记",icon:rm},{id:"categories",label:"分类",icon:Rp},{id:"mine",label:"我的",icon:sm}];function lm({activePage:i,onNavigate:s,showMobileNav:a,children:c}){return t.jsxs("div",{className:"app-shell",children:[t.jsxs("aside",{className:"sidebar",children:[t.jsxs("div",{className:"brand-lockup",children:[t.jsx("div",{className:"brand-icon",children:t.jsx(bn,{size:23})}),t.jsxs("div",{children:[t.jsx("div",{className:"brand-name",children:"轻学单词"}),t.jsx("div",{className:"brand-subtitle",children:"QINGXUE WORDS"})]})]}),t.jsx("div",{className:"sidebar-label",children:"学习空间"}),t.jsx("nav",{className:"side-nav","aria-label":"主导航",children:Vu.map(({id:d,label:p,icon:f})=>t.jsxs("button",{className:`nav-item ${i===d?"active":""}`,onClick:()=>s(d),children:[t.jsx(f,{size:19,strokeWidth:1.9}),t.jsx("span",{children:p}),i===d&&t.jsx("span",{className:"active-dot"})]},d))}),t.jsxs("div",{className:"sidebar-bottom",children:[t.jsxs("div",{className:"sidebar-note",children:[t.jsx("div",{className:"note-mark",children:"✦"}),t.jsxs("p",{children:["每天一点点，",t.jsx("br",{}),"慢慢记住更多。"]})]}),t.jsx("div",{className:"version-text",children:"轻学单词 · 初版 0.1"})]})]}),t.jsxs("div",{className:"main-column",children:[t.jsx("main",{className:"page-content",children:c}),a&&t.jsx("nav",{className:"mobile-nav","aria-label":"底部导航",children:Vu.map(({id:d,label:p,icon:f})=>t.jsxs("button",{className:`mobile-nav-item ${i===d?"active":""}`,onClick:()=>s(d),children:[t.jsx(f,{size:21,strokeWidth:1.9}),t.jsx("span",{children:p})]},d))})]})]})}const cm="qingxue-words",dm=9,W={dictionaries:"dictionaries",words:"words",categories:"categories",wordCategories:"wordCategories",reviewRecords:"reviewRecords",learningSessions:"learningSessions",learningHistory:"learningHistory",dailyRecords:"dailyRecords",learningDictionaries:"learningDictionaries",learningDictionaryWords:"learningDictionaryWords",userCategories:"userCategories",categoryWords:"categoryWords"},um="personal",yl="unfiled";function Op(i){if(i.objectStoreNames.contains(W.learningDictionaries))return;const s=i.createObjectStore(W.learningDictionaries,{keyPath:"id"});s.createIndex("dictionaryId","dictionaryId",{unique:!1}),s.createIndex("dictionaryType","dictionaryType",{unique:!1}),s.createIndex("dictionaryType_dictionaryId",["dictionaryType","dictionaryId"],{unique:!0}),s.createIndex("addedAt","addedAt",{unique:!1})}function Fp(i){if(i.objectStoreNames.contains(W.learningDictionaryWords))return;const s=i.createObjectStore(W.learningDictionaryWords,{keyPath:"id"});s.createIndex("wordId","wordId",{unique:!1}),s.createIndex("dictionaryId","dictionaryId",{unique:!1}),s.createIndex("dictionaryType","dictionaryType",{unique:!1}),s.createIndex("dictionaryType_dictionaryId",["dictionaryType","dictionaryId"],{unique:!1}),s.createIndex("dictionaryType_dictionaryId_wordId",["dictionaryType","dictionaryId","wordId"],{unique:!0}),s.createIndex("addedAt","addedAt",{unique:!1})}function $p(i){if(i.objectStoreNames.contains(W.userCategories))return;const s=i.createObjectStore(W.userCategories,{keyPath:"id"});s.createIndex("parentId","parentId",{unique:!1}),s.createIndex("order","order",{unique:!1}),s.createIndex("parentId_order",["parentId","order"],{unique:!1}),s.createIndex("createdAt","createdAt",{unique:!1})}function qp(i){if(i.objectStoreNames.contains(W.categoryWords))return;const s=i.createObjectStore(W.categoryWords,{keyPath:["categoryId","wordId"]});s.createIndex("categoryId","categoryId",{unique:!1}),s.createIndex("wordId","wordId",{unique:!1}),s.createIndex("categoryId_order",["categoryId","order"],{unique:!1})}function Up(i){return{id:yl,name:"未命名词库",type:"unfiled",status:"active",description:"默认收纳尚未归类的单词",isSystem:!0,createdAt:i,updatedAt:i}}function pm(i){const s=i.get(yl);s.onsuccess=()=>{const a=s.result,c=Date.now();if(!a){i.add(Up(c));return}const d={...a,id:yl,name:"未命名词库",type:"unfiled",status:"active",description:a.description||"默认收纳尚未归类的单词",isSystem:!0,createdAt:a.createdAt||c,updatedAt:a.type!=="unfiled"||a.name!=="未命名词库"||a.status!=="active"||!a.isSystem?c:a.updatedAt||c};i.put(d)}}function Yu(i){const s=i.createObjectStore(W.dictionaries,{keyPath:"id"});s.createIndex("type","type",{unique:!1}),s.createIndex("status","status",{unique:!1});const a=i.createObjectStore(W.words,{keyPath:"wordId"});a.createIndex("dictionaryId","dictionaryId",{unique:!1}),a.createIndex("word","word",{unique:!1}),a.createIndex("createdAt","createdAt",{unique:!1}),a.createIndex("dictionaryId_normalizedWord",["dictionaryId","normalizedWord"],{unique:!0});const c=i.createObjectStore(W.categories,{keyPath:"categoryId"});c.createIndex("name","name",{unique:!1}),c.createIndex("createdAt","createdAt",{unique:!1});const d=i.createObjectStore(W.wordCategories,{keyPath:"id"});d.createIndex("wordId","wordId",{unique:!1}),d.createIndex("categoryId","categoryId",{unique:!1}),d.createIndex("wordId_categoryId",["wordId","categoryId"],{unique:!0});const p=i.createObjectStore(W.reviewRecords,{keyPath:"wordId"});p.createIndex("nextReviewAt","nextReviewAt",{unique:!1}),p.createIndex("masteryStatus","masteryStatus",{unique:!1});const f=i.createObjectStore(W.learningSessions,{keyPath:"id"});f.createIndex("status","status",{unique:!1}),f.createIndex("updatedAt","updatedAt",{unique:!1});const h=i.createObjectStore(W.learningHistory,{keyPath:"id"});h.createIndex("completedAt","completedAt",{unique:!1}),h.createIndex("dictionaryId","dictionaryId",{unique:!1}),i.createObjectStore(W.dailyRecords,{keyPath:"date"}).createIndex("completedAt","completedAt",{unique:!1}),Op(i),Fp(i),$p(i),qp(i);const y=Date.now();s.add({id:um,name:"我的词库",type:"personal",status:"active",description:"个人学习单词汇总",isSystem:!0,createdAt:y,updatedAt:y}),s.add(Up(y))}function Tn(){return new Promise((i,s)=>{if(typeof indexedDB>"u"){s(new Error("当前浏览器不支持本地数据库"));return}let a=!1;const c=indexedDB.open(cm,dm);c.onupgradeneeded=d=>{var h;const p=c.result,f=d.oldVersion;try{if(f===0){Yu(p);return}if(f<5){Array.from(p.objectStoreNames).forEach(m=>{p.deleteObjectStore(m)}),Yu(p);return}if(f<6&&Op(p),f<7&&Fp(p),f<8){if(!p.objectStoreNames.contains(W.dictionaries))throw new Error("词库数据表不存在，无法初始化未命名词库");const m=c.transaction.objectStore(W.dictionaries);pm(m)}f<9&&($p(p),qp(p))}catch(m){(h=c.transaction)==null||h.abort(),console.error("数据库结构升级失败：",m)}},c.onsuccess=()=>{const d=c.result;if(a){d.close();return}a=!0,d.onversionchange=()=>{d.close()},i(d)},c.onerror=()=>{a||(a=!0,s(c.error||new Error("数据库打开失败")))},c.onblocked=()=>{a||(a=!0,s(new Error("数据库升级被其他页面阻止，请关闭其他轻学单词页面后重试")))}})}async function Be(i,s,a,c){const d=await Tn();return new Promise((p,f)=>{let h=!1,m;const y=()=>h?!1:(h=!0,d.close(),!0);try{m=d.transaction(i,s)}catch(x){y(),f(x instanceof Error?x:new Error("数据库事务创建失败"));return}m.oncomplete=()=>{if(y())try{p(c?c():void 0)}catch(x){f(x instanceof Error?x:new Error("获取数据库操作结果失败"))}},m.onerror=()=>{y()&&f(m.error||new Error("数据库事务执行失败"))},m.onabort=()=>{y()&&f(m.error||new Error("数据库事务已中止"))};try{a(m)}catch(x){try{m.abort()}catch{}y()&&f(x instanceof Error?x:new Error("数据库操作初始化失败"))}})}const hm=[{name:"OpenDictionary",url:"https://api.opendictionary.dev/api/v2/entries/en/"},{name:"DictionaryAPI",url:"https://api.dictionaryapi.dev/api/v2/entries/en/"}];async function fm(i){const s=i.trim().toLowerCase();if(!s)return[];const a=await Promise.all(hm.map(async p=>{try{const f=await fetch(`${p.url}${encodeURIComponent(s)}`);if(!f.ok)return{name:p.name,success:!1,data:[]};const h=await f.json(),m=Array.isArray(h)?h:[];return{name:p.name,success:m.length>0,data:m}}catch(f){return console.warn(`${p.name} 查询失败：`,f),{name:p.name,success:!1,data:[]}}}));console.group(`双词典合并查询：${s}`),a.forEach(p=>{console.log(p.name,p.success,p.data)}),console.groupEnd();const c=a.filter(p=>p.success);if(c.length===0)throw new Error("两个免费词典都没有查询到这个单词");return c.flatMap(p=>p.data.map(f=>({entry:f,apiName:p.name})))}function gm(i){if(!i||!i.trim())return"";let s=i.trim();return s=s.replace(/ɹ/g,"r"),s=s.replace(/^\/+|\/+$/g,""),s?`/${s}/`:""}function mm(i){return/(?:en[-_]us|(?:^|[\/_.-])us(?:[\/_.-]|$)|-us\.)/i.test(i)}function ym(i){if(i)return i.startsWith("//")?`https:${i}`:i}function xm(i){var a,c,d;const s=i.find(p=>!!(p.item.audio&&mm(p.item.audio)));return s?{phonetic:gm(s.item.text),audioUrl:ym(s.item.audio),pronunciationSource:s.item.sourceUrl||((a=s.entry.sourceUrls)==null?void 0:a[0])||void 0,pronunciationLicense:((c=s.item.license)==null?void 0:c.name)||((d=s.entry.license)==null?void 0:d.name)||void 0}:{phonetic:"",audioUrl:void 0,pronunciationSource:void 0,pronunciationLicense:void 0}}function xl(i){return i.trim().toLowerCase().replace(/\s+/g," ")}function Mt(i){const s=new Map;return i.forEach(a=>{if(!a||!a.trim())return;const c=a.trim(),d=xl(c);s.has(d)||s.set(d,c)}),Array.from(s.values())}function nr(i){return Array.isArray(i)?i.filter(s=>typeof s=="string"&&s.trim().length>0):[]}function wm(i){var f,h,m;const s=new Map,a=[],c=[],d=new Map;for(const{entry:y,apiName:x}of i){a.push(...nr(y.synonyms)),c.push(...nr(y.antonyms));const j=nr(y.sourceUrls),S=((f=y.license)==null?void 0:f.name)||void 0,w=`${x}:${j.join("|")}`;d.has(w)||d.set(w,{api:x,sourceUrls:j,license:S});for(const N of y.meanings||[]){const C=N.partOfSpeech||"其他",E=xl(C);s.has(E)||s.set(E,{partOfSpeech:C,definitions:new Map,synonyms:[],antonyms:[]});const q=s.get(E);q.synonyms.push(...nr(N.synonyms)),q.antonyms.push(...nr(N.antonyms));for(const P of N.definitions||[]){const O=((h=P.definition)==null?void 0:h.trim())||"";if(!O)continue;const Y=xl(O);q.definitions.has(Y)||q.definitions.set(Y,{text:O,examples:[],synonyms:[],antonyms:[],sources:[]});const M=q.definitions.get(Y);M.synonyms.push(...nr(P.synonyms)),M.antonyms.push(...nr(P.antonyms)),M.sources.push(x);const U=(m=P.example)==null?void 0:m.trim();U&&M.examples.push(U)}}}return{meanings:Array.from(s.values()).map(y=>({partOfSpeech:y.partOfSpeech,synonyms:Mt(y.synonyms),antonyms:Mt(y.antonyms),definitions:Array.from(y.definitions.values()).map(x=>({text:x.text,translation:"",examples:Mt(x.examples).map(j=>({english:j,chinese:""})),synonyms:Mt(x.synonyms),antonyms:Mt(x.antonyms),sources:Mt(x.sources)}))})),synonyms:Mt(a),antonyms:Mt(c),sources:Array.from(d.values())}}function vm(){const i=new Map,s=c=>c.trim().toLowerCase().replace(/\s+/g," ");async function a(c){const d=c.trim();if(!d)return"";const p=s(d),f=i.get(p);if(f)return f;const h=(async()=>{var m;try{const y=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(d)}&langpair=en|zh-CN`,x=await fetch(y);if(!x.ok)throw new Error("翻译请求失败");const j=await x.json();if(j.responseStatus!==200)throw new Error("翻译服务暂时不可用");return((m=j.responseData)==null?void 0:m.translatedText)||d}catch(y){return console.warn("翻译失败：",d,y),d}})();return i.set(p,h),h}return a}async function Vp(i){var a,c;const s=i.trim().toLowerCase();if(!s)return null;try{const d=await fm(s),p=d.flatMap(({entry:M})=>(M.phonetics||[]).filter(U=>!!U.audio).map(U=>({item:U,entry:M}))),f=xm(p),{phonetic:h,audioUrl:m,pronunciationSource:y,pronunciationLicense:x}=f,j=wm(d),{meanings:S,synonyms:w,antonyms:N,sources:C}=j,E=vm();await Promise.all(S.flatMap(M=>M.definitions.map(async U=>{U.translation=await E(U.text),U.examples=await Promise.all(U.examples.map(async ee=>({english:ee.english,chinese:await E(ee.english)})))})));const q=S[0],P=q==null?void 0:q.definitions[0],O=P==null?void 0:P.examples[0],Y={word:((c=(a=d[0])==null?void 0:a.entry)==null?void 0:c.word)||s,phonetic:h,meaning:(P==null?void 0:P.translation)||"",partOfSpeech:(q==null?void 0:q.partOfSpeech)||"",example:(O==null?void 0:O.english)||"",exampleTranslation:(O==null?void 0:O.chinese)||"",audioUrl:m,meanings:S,synonyms:w,antonyms:N,pronunciationSource:y,pronunciationLicense:x,sources:C};return console.log("最终合并词条：",Y),Y}catch(d){return console.error("单词查询失败：",d),null}}const Hn="unfiled",Dr="personal";function km(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`dictionary_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function bm(i){if(i.type!=="topic"||i.isSystem)throw new Error("该词库不允许修改")}async function Bt(){let i=[];return Be(W.dictionaries,"readonly",s=>{const a=s.objectStore(W.dictionaries).getAll();a.onsuccess=()=>{i=a.result}},()=>i.sort((s,a)=>s.createdAt-a.createdAt))}async function $n(i){let s;return Be(W.dictionaries,"readonly",a=>{const c=a.objectStore(W.dictionaries).get(i);c.onsuccess=()=>{s=c.result}},()=>s)}async function jm(){let i=[];return Be(W.dictionaries,"readonly",s=>{const a=s.objectStore(W.dictionaries).index("status").getAll("active");a.onsuccess=()=>{i=a.result}},()=>i.sort((s,a)=>s.createdAt-a.createdAt))}async function _l(i){var d;const s=i.name.trim();if(!s)throw new Error("词库名称不能为空");const a=Date.now(),c={id:km(),name:s,type:"topic",status:"active",description:((d=i.description)==null?void 0:d.trim())??"",isSystem:!1,createdAt:a,updatedAt:a};return Be(W.dictionaries,"readwrite",p=>{p.objectStore(W.dictionaries).add(c)},()=>c)}async function Sm(i,s){if(s.name!==void 0&&!s.name.trim())throw new Error("词库名称不能为空");let a;return Be(W.dictionaries,"readwrite",c=>{const d=c.objectStore(W.dictionaries),p=d.get(i);p.onsuccess=()=>{const f=p.result;f&&(bm(f),a={...f,name:s.name!==void 0?s.name.trim():f.name,description:s.description!==void 0?s.description.trim():f.description,updatedAt:Date.now()},d.put(a))}},()=>{if(!a)throw new Error("词库不存在或无法修改");return a})}async function Yp(i,s){let a,c;return Be(W.dictionaries,"readwrite",d=>{const p=d.objectStore(W.dictionaries),f=p.get(i);f.onsuccess=()=>{const h=f.result;if(!h){c="词库不存在";return}if(h.type==="personal"){if(s==="inactive"){c="个人词库不能停用";return}a=h;return}if(h.type==="unfiled"){if(s==="inactive"){c="未命名词库不能停用";return}if(h.status==="active"){a=h;return}a={...h,status:"active",updatedAt:Date.now()},p.put(a);return}if(h.type!=="topic"||h.isSystem){c="该词库不允许修改状态";return}if(h.status===s){a=h;return}a={...h,status:s,updatedAt:Date.now()},p.put(a)}},()=>{if(c)throw new Error(c);if(!a)throw new Error("词库状态修改失败");return a})}async function Cm(i){return Yp(i,"inactive")}async function zm(i){return Yp(i,"active")}async function _m(i){let s,a;return Be(W.dictionaries,"readwrite",c=>{const d=c.objectStore(W.dictionaries),p=d.get(i);p.onsuccess=()=>{const f=p.result;if(!f){a="测试词库不存在";return}if(f.type!=="topic"||f.isSystem){a="禁止删除个人词库、未命名词库或系统词库";return}if(f.name!=="Storage测试词库"||f.description!=="用于验证词库 Storage 的创建、修改和状态管理"){a="该词库不是指定的测试词库，禁止删除";return}s=f,d.delete(i)}},()=>{if(a)throw new Error(a);if(!s)throw new Error("测试词库清理失败");return s})}function Nm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`word_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function Nl(i){return i.trim().toLowerCase()}function Im(i){if(i.status!=="active")throw new Error("该词库已停用，不能添加单词");if(i.type!=="unfiled"&&i.type!=="topic")throw new Error("该词库不允许直接添加单词")}async function Il(i){const s=i.data.word.trim(),a=Nl(s),c=i.dictionaryId??Hn;if(!a)throw new Error("单词不能为空");let d="added",p;const f=Date.now(),h=i.data,m={...i.data,word:s,wordId:Nm(),dictionaryId:c,normalizedWord:a,pronunciationHint:h.pronunciationHint??"",visualHint:h.visualHint??"",notes:h.notes??"",createdAt:f,updatedAt:f};return Be([W.dictionaries,W.words],"readwrite",y=>{const x=y.objectStore(W.dictionaries),j=y.objectStore(W.words),S=x.get(c);S.onsuccess=()=>{const w=S.result;if(!w){p="指定的词库不存在";return}try{Im(w)}catch(C){p=C instanceof Error?C.message:"该词库不允许添加单词";return}const N=j.add(m);N.onerror=C=>{var E;((E=N.error)==null?void 0:E.name)==="ConstraintError"&&(C.preventDefault(),C.stopPropagation(),d="exists")}}},()=>{if(p)throw new Error(p);return d})}async function is(i){let s;return Be(W.words,"readonly",a=>{const c=a.objectStore(W.words).get(i);c.onsuccess=()=>{s=c.result}},()=>s)}async function Hr(i,s){const a=Nl(s);if(!a)return;let c;return Be(W.words,"readonly",d=>{const p=d.objectStore(W.words).index("dictionaryId_normalizedWord").get([i,a]);p.onsuccess=()=>{c=p.result}},()=>c)}async function Ar(i){let s=[];return Be(W.words,"readonly",a=>{const c=a.objectStore(W.words).index("dictionaryId").getAll(i);c.onsuccess=()=>{s=c.result}},()=>s.sort((a,c)=>a.createdAt-c.createdAt))}async function rr(){let i=[];return Be(W.words,"readonly",s=>{const a=s.objectStore(W.words).getAll();a.onsuccess=()=>{i=a.result}},()=>i.sort((s,a)=>s.createdAt-a.createdAt))}async function _i(i,s){let a,c;return Be(W.words,"readwrite",d=>{const p=d.objectStore(W.words),f=p.get(i);f.onsuccess=()=>{var x,j,S,w;const h=f.result;if(!h){c="单词不存在";return}const m=((x=s.data)==null?void 0:x.word)!==void 0?s.data.word.trim():h.word,y=Nl(m);if(!y){c="单词不能为空";return}a={...h,...s.data,wordId:h.wordId,dictionaryId:h.dictionaryId,createdAt:h.createdAt,word:m,normalizedWord:y,pronunciationHint:s.pronunciationHint??((j=s.data)==null?void 0:j.pronunciationHint)??h.pronunciationHint,visualHint:s.visualHint??((S=s.data)==null?void 0:S.visualHint)??h.visualHint,notes:s.notes??((w=s.data)==null?void 0:w.notes)??h.notes,updatedAt:Date.now()},p.put(a)}},()=>{if(c)throw new Error(c);if(!a)throw new Error("单词修改失败");return a})}function Hm(i,s,a){const c=i.get(a);return c.onsuccess=()=>{if(!c.result)return;i.delete(a);const p=s.index("wordId").getAllKeys(a);p.onsuccess=()=>{p.result.forEach(f=>{s.delete(f)})}},c}async function Am(i){let s;return Be([W.words,W.wordCategories],"readwrite",a=>{const c=a.objectStore(W.words),d=a.objectStore(W.wordCategories),p=Hm(c,d,i);p.addEventListener("success",()=>{p.result||(s="单词不存在")})},()=>{if(s)throw new Error(s)})}async function Em(i){let s=0;return Be(W.words,"readonly",a=>{const c=a.objectStore(W.words).index("dictionaryId").count(i);c.onsuccess=()=>{s=c.result}},()=>s)}function Dm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`relation_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}async function Hl(i,s,a="common"){let c,d;const p=Date.now(),f={id:Dm(),wordId:i,categoryId:s,level:a,createdAt:p,updatedAt:p};return Be([W.words,W.categories,W.wordCategories],"readwrite",h=>{const m=h.objectStore(W.words),y=h.objectStore(W.categories),x=h.objectStore(W.wordCategories),j=m.get(i);j.onsuccess=()=>{if(!j.result){d="单词不存在";return}const S=y.get(s);S.onsuccess=()=>{if(!S.result){d="分类不存在";return}const w=x.index("wordId_categoryId").get([i,s]);w.onsuccess=()=>{if(w.result){d="该单词已经关联此分类";return}c=f,x.add(f)}}}},()=>{if(d)throw new Error(d);if(!c)throw new Error("添加分类关联失败");return c})}async function Hi(i){let s=[];return Be(W.wordCategories,"readonly",a=>{const c=a.objectStore(W.wordCategories).index("wordId").getAll(i);c.onsuccess=()=>{s=c.result}},()=>s.sort((a,c)=>a.createdAt-c.createdAt))}async function Kp(i){let s=[];return Be(W.wordCategories,"readonly",a=>{const c=a.objectStore(W.wordCategories).index("categoryId").getAll(i);c.onsuccess=()=>{s=c.result}},()=>s.sort((a,c)=>a.createdAt-c.createdAt))}async function Lm(i,s,a){let c,d;return Be(W.wordCategories,"readwrite",p=>{const f=p.objectStore(W.wordCategories),h=f.index("wordId_categoryId").get([i,s]);h.onsuccess=()=>{const m=h.result;if(!m){d="单词分类关联不存在";return}if(m.level===a){c=m;return}c={...m,level:a,updatedAt:Date.now()},f.put(c)}},()=>{if(d)throw new Error(d);if(!c)throw new Error("修改分类关联等级失败");return c})}async function Tm(i,s){let a;return Be(W.wordCategories,"readwrite",c=>{const d=c.objectStore(W.wordCategories),p=d.index("wordId_categoryId").getKey([i,s]);p.onsuccess=()=>{if(p.result===void 0){a="单词分类关联不存在";return}d.delete(p.result)}},()=>{if(a)throw new Error(a)})}const Rm=JSON.parse(`[{"mainCategory":"数字","subCategory":"基数词","word":"zero","phonetic":"/ˈzɪroʊ/","meaning":"零","partOfSpeech":"numeral","pronunciationHint":"贼柔","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问比分","dialogue":[{"speaker":"A","english":"What's the score?","chinese":"比分是多少？","phonetic":"/wʌts ðə skɔːr/","pronunciationHint":"沃茨 德 斯考儿"},{"speaker":"B","english":"It's three to zero.","chinese":"三比零。","phonetic":"/ɪts θriː tə ˈzɪroʊ/","pronunciationHint":"伊茨 思瑞 特 贼柔"}]},{"scene":"手机电量","dialogue":[{"speaker":"A","english":"How much battery do you have?","chinese":"你的手机还剩多少电？","phonetic":"/haʊ mʌtʃ ˈbætəri də juː hæv/","pronunciationHint":"好 马奇 拜特瑞 德优 海夫"},{"speaker":"B","english":"Zero. My phone just died.","chinese":"零了，我手机刚刚没电了。","phonetic":"/ˈzɪroʊ maɪ foʊn dʒʌst daɪd/","pronunciationHint":"贼柔 麦 佛恩 贾斯特 戴德"}]},{"scene":"价格确认","dialogue":[{"speaker":"A","english":"How much is the delivery fee?","chinese":"配送费是多少？","phonetic":"/haʊ mʌtʃ ɪz ðə dɪˈlɪvəri fiː/","pronunciationHint":"好 马奇 伊兹 德 迪利佛瑞 菲"},{"speaker":"B","english":"It's zero dollars.","chinese":"免费，不收钱。","phonetic":"/ɪts ˈzɪroʊ ˈdɑːlərz/","pronunciationHint":"伊茨 贼柔 达勒儿兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"one","phonetic":"/wʌn/","meaning":"一","partOfSpeech":"numeral","pronunciationHint":"万","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"点一杯咖啡","dialogue":[{"speaker":"A","english":"What would you like?","chinese":"你想要什么？","phonetic":"/wʌt wʊd juː laɪk/","pronunciationHint":"沃特 沃德优 莱克"},{"speaker":"B","english":"One coffee, please.","chinese":"请给我一杯咖啡。","phonetic":"/wʌn ˈkɔːfi pliːz/","pronunciationHint":"万 考菲 普利兹"}]},{"scene":"询问人数","dialogue":[{"speaker":"A","english":"How many people are coming?","chinese":"有多少人要来？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ˈkʌmɪŋ/","pronunciationHint":"好 梅尼 批破 儿 卡明"},{"speaker":"B","english":"Just one.","chinese":"就一个人。","phonetic":"/dʒʌst wʌn/","pronunciationHint":"贾斯特 万"}]},{"scene":"购物数量","dialogue":[{"speaker":"A","english":"Do you need a bag?","chinese":"你需要袋子吗？","phonetic":"/də juː niːd ə bæɡ/","pronunciationHint":"德优 尼德 呃 拜格"},{"speaker":"B","english":"Yes, just one, please.","chinese":"需要，请给我一个。","phonetic":"/jɛs dʒʌst wʌn pliːz/","pronunciationHint":"耶斯 贾斯特 万 普利兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"two","phonetic":"/tuː/","meaning":"二","partOfSpeech":"numeral","pronunciationHint":"兔","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"订餐","dialogue":[{"speaker":"A","english":"A table for how many?","chinese":"请问几位？","phonetic":"/ə ˈteɪbəl fər haʊ ˈmɛni/","pronunciationHint":"呃 忒波儿 佛 好 梅尼"},{"speaker":"B","english":"A table for two, please.","chinese":"两位，谢谢。","phonetic":"/ə ˈteɪbəl fər tuː pliːz/","pronunciationHint":"呃 忒波儿 佛 兔 普利兹"}]},{"scene":"买票","dialogue":[{"speaker":"A","english":"How many tickets do you need?","chinese":"你需要几张票？","phonetic":"/haʊ ˈmɛni ˈtɪkɪts də juː niːd/","pronunciationHint":"好 梅尼 提克茨 德优 尼德"},{"speaker":"B","english":"Two tickets, please.","chinese":"请给我两张票。","phonetic":"/tuː ˈtɪkɪts pliːz/","pronunciationHint":"兔 提克茨 普利兹"}]},{"scene":"安排时间","dialogue":[{"speaker":"A","english":"How long will it take?","chinese":"需要多长时间？","phonetic":"/haʊ lɔːŋ wɪl ɪt teɪk/","pronunciationHint":"好 隆 威尔 伊特 忒克"},{"speaker":"B","english":"About two hours.","chinese":"大约两个小时。","phonetic":"/əˈbaʊt tuː ˈaʊərz/","pronunciationHint":"呃包特 兔 奥尔兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"three","phonetic":"/θriː/","meaning":"三","partOfSpeech":"numeral","pronunciationHint":"思瑞（舌尖轻咬）","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many apples do you want?","chinese":"你想要几个苹果？","phonetic":"/haʊ ˈmɛni ˈæpəlz də juː wɑːnt/","pronunciationHint":"好 梅尼 艾破兹 德优 旺特"},{"speaker":"B","english":"Three, please.","chinese":"请给我三个。","phonetic":"/θriː pliːz/","pronunciationHint":"舌尖轻咬的 思瑞 普利兹"}]},{"scene":"约定见面","dialogue":[{"speaker":"A","english":"What time should we meet?","chinese":"我们几点见面？","phonetic":"/wʌt taɪm ʃʊd wiː miːt/","pronunciationHint":"沃特 太姆 舒德 威 米特"},{"speaker":"B","english":"Let's meet at three.","chinese":"我们三点见吧。","phonetic":"/lɛts miːt æt θriː/","pronunciationHint":"莱茨 米特 艾特 思瑞"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many classes do you have today?","chinese":"你今天有几节课？","phonetic":"/haʊ ˈmɛni ˈklæsɪz də juː hæv təˈdeɪ/","pronunciationHint":"好 梅尼 克莱西兹 德优 海夫 特得诶"},{"speaker":"B","english":"I have three.","chinese":"我有三节。","phonetic":"/aɪ hæv θriː/","pronunciationHint":"爱 海夫 思瑞"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"four","phonetic":"/fɔːr/","meaning":"四","partOfSpeech":"numeral","pronunciationHint":"佛儿","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问房间号","dialogue":[{"speaker":"A","english":"What's your room number?","chinese":"你的房间号是多少？","phonetic":"/wʌts jər ruːm ˈnʌmbər/","pronunciationHint":"沃茨 耶儿 入姆 南波儿"},{"speaker":"B","english":"It's room four.","chinese":"四号房间。","phonetic":"/ɪts ruːm fɔːr/","pronunciationHint":"伊茨 入姆 佛儿"}]},{"scene":"购买饮料","dialogue":[{"speaker":"A","english":"How many bottles do you need?","chinese":"你需要几瓶？","phonetic":"/haʊ ˈmɛni ˈbɑːtəlz də juː niːd/","pronunciationHint":"好 梅尼 巴特尔兹 德优 尼德"},{"speaker":"B","english":"Four bottles.","chinese":"四瓶。","phonetic":"/fɔːr ˈbɑːtəlz/","pronunciationHint":"佛儿 巴特尔兹"}]},{"scene":"家庭成员","dialogue":[{"speaker":"A","english":"How many people are in your family?","chinese":"你家有几口人？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ɪn jər ˈfæməli/","pronunciationHint":"好 梅尼 批破 儿 因 耶儿 费么利"},{"speaker":"B","english":"There are four of us.","chinese":"我们家有四口人。","phonetic":"/ðɛr ər fɔːr əv ʌs/","pronunciationHint":"泽儿 儿 佛儿 呃夫 阿斯"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"five","phonetic":"/faɪv/","meaning":"五","partOfSpeech":"numeral","pronunciationHint":"发艾夫","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"等待时间","dialogue":[{"speaker":"A","english":"Can you wait a minute?","chinese":"你能等一下吗？","phonetic":"/kæn juː weɪt ə ˈmɪnɪt/","pronunciationHint":"肯优 威特 呃 米尼特"},{"speaker":"B","english":"Sure, I'll be there in five minutes.","chinese":"当然，我五分钟后到。","phonetic":"/ʃʊr aɪl bi ðɛr ɪn faɪv ˈmɪnɪts/","pronunciationHint":"舒儿 艾欧 比 泽儿 因 发艾夫 米尼茨"}]},{"scene":"购买鸡蛋","dialogue":[{"speaker":"A","english":"How many eggs would you like?","chinese":"你想要几个鸡蛋？","phonetic":"/haʊ ˈmɛni ɛɡz wʊd juː laɪk/","pronunciationHint":"好 梅尼 艾格兹 沃德优 莱克"},{"speaker":"B","english":"Five eggs, please.","chinese":"请给我五个鸡蛋。","phonetic":"/faɪv ɛɡz pliːz/","pronunciationHint":"发艾夫 艾格兹 普利兹"}]},{"scene":"工作日安排","dialogue":[{"speaker":"A","english":"How many days do you work a week?","chinese":"你一周工作几天？","phonetic":"/haʊ ˈmɛni deɪz də juː wɝːk ə wiːk/","pronunciationHint":"好 梅尼 得兹 德优 沃儿克 呃 威克"},{"speaker":"B","english":"Five days a week.","chinese":"一周五天。","phonetic":"/faɪv deɪz ə wiːk/","pronunciationHint":"发艾夫 得兹 呃 威克"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"six","phonetic":"/sɪks/","meaning":"六","partOfSpeech":"numeral","pronunciationHint":"塞克斯","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问起床时间","dialogue":[{"speaker":"A","english":"What time do you get up?","chinese":"你几点起床？","phonetic":"/wʌt taɪm də juː ɡɛt ʌp/","pronunciationHint":"沃特 太姆 德优 盖特 阿普"},{"speaker":"B","english":"I get up at six.","chinese":"我六点起床。","phonetic":"/aɪ ɡɛt ʌp æt sɪks/","pronunciationHint":"爱 盖特 阿普 艾特 塞克斯"}]},{"scene":"购买饮料","dialogue":[{"speaker":"A","english":"Would you like some bottles of water?","chinese":"你想要几瓶水吗？","phonetic":"/wʊd juː laɪk sʌm ˈbɑːtəlz əv ˈwɔːtər/","pronunciationHint":"沃德优 莱克 萨姆 巴特尔兹 呃夫 沃特儿"},{"speaker":"B","english":"Yes, six bottles, please.","chinese":"要的，请给我六瓶。","phonetic":"/jɛs sɪks ˈbɑːtəlz pliːz/","pronunciationHint":"耶斯 塞克斯 巴特尔兹 普利兹"}]},{"scene":"询问课程数量","dialogue":[{"speaker":"A","english":"How many lessons are there?","chinese":"一共有多少节课？","phonetic":"/haʊ ˈmɛni ˈlɛsənz ər ðɛr/","pronunciationHint":"好 梅尼 莱森兹 儿 泽儿"},{"speaker":"B","english":"There are six lessons.","chinese":"一共有六节课。","phonetic":"/ðɛr ər sɪks ˈlɛsənz/","pronunciationHint":"泽儿 儿 塞克斯 莱森兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"seven","phonetic":"/ˈsɛvən/","meaning":"七","partOfSpeech":"numeral","pronunciationHint":"塞文","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"预约时间","dialogue":[{"speaker":"A","english":"What time does the movie start?","chinese":"电影几点开始？","phonetic":"/wʌt taɪm dəz ðə ˈmuːvi stɑːrt/","pronunciationHint":"沃特 太姆 达兹 德 穆维 斯达儿特"},{"speaker":"B","english":"It starts at seven.","chinese":"七点开始。","phonetic":"/ɪt stɑːrts æt ˈsɛvən/","pronunciationHint":"伊特 斯达儿茨 艾特 塞文"}]},{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many oranges do you want?","chinese":"你想要几个橙子？","phonetic":"/haʊ ˈmɛni ˈɔːrɪndʒɪz də juː wɑːnt/","pronunciationHint":"好 梅尼 奥润吉兹 德优 旺特"},{"speaker":"B","english":"Seven, please.","chinese":"请给我七个。","phonetic":"/ˈsɛvən pliːz/","pronunciationHint":"塞文 普利兹"}]},{"scene":"一周安排","dialogue":[{"speaker":"A","english":"How many days are there in a week?","chinese":"一周有多少天？","phonetic":"/haʊ ˈmɛni deɪz ər ðɛr ɪn ə wiːk/","pronunciationHint":"好 梅尼 得兹 儿 泽儿 因 呃 威克"},{"speaker":"B","english":"There are seven days.","chinese":"一周有七天。","phonetic":"/ðɛr ər ˈsɛvən deɪz/","pronunciationHint":"泽儿 儿 塞文 得兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"eight","phonetic":"/eɪt/","meaning":"八","partOfSpeech":"numeral","pronunciationHint":"诶特","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问上班时间","dialogue":[{"speaker":"A","english":"What time do you start work?","chinese":"你几点开始上班？","phonetic":"/wʌt taɪm də juː stɑːrt wɝːk/","pronunciationHint":"沃特 太姆 德优 斯达儿特 沃儿克"},{"speaker":"B","english":"I start work at eight.","chinese":"我八点开始上班。","phonetic":"/aɪ stɑːrt wɝːk æt eɪt/","pronunciationHint":"爱 斯达儿特 沃儿克 艾特 诶特"}]},{"scene":"购买面包","dialogue":[{"speaker":"A","english":"How many rolls would you like?","chinese":"你想要几个小面包？","phonetic":"/haʊ ˈmɛni roʊlz wʊd juː laɪk/","pronunciationHint":"好 梅尼 柔欧兹 沃德优 莱克"},{"speaker":"B","english":"Eight, please.","chinese":"请给我八个。","phonetic":"/eɪt pliːz/","pronunciationHint":"诶特 普利兹"}]},{"scene":"询问人数","dialogue":[{"speaker":"A","english":"How many people are in the group?","chinese":"这个小组有多少人？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ɪn ðə ɡruːp/","pronunciationHint":"好 梅尼 批破 儿 因 德 格鲁普"},{"speaker":"B","english":"There are eight people.","chinese":"有八个人。","phonetic":"/ðɛr ər eɪt ˈpiːpəl/","pronunciationHint":"泽儿 儿 诶特 批破"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"nine","phonetic":"/naɪn/","meaning":"九","partOfSpeech":"numeral","pronunciationHint":"乃恩","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问营业时间","dialogue":[{"speaker":"A","english":"What time does the store open?","chinese":"商店几点开门？","phonetic":"/wʌt taɪm dəz ðə stɔːr ˈoʊpən/","pronunciationHint":"沃特 太姆 达兹 德 斯多儿 欧喷"},{"speaker":"B","english":"It opens at nine.","chinese":"九点开门。","phonetic":"/ɪt ˈoʊpənz æt naɪn/","pronunciationHint":"伊特 欧喷兹 艾特 乃恩"}]},{"scene":"购买鸡蛋","dialogue":[{"speaker":"A","english":"Do you need more eggs?","chinese":"你还需要鸡蛋吗？","phonetic":"/də juː niːd mɔːr ɛɡz/","pronunciationHint":"德优 尼德 莫儿 艾格兹"},{"speaker":"B","english":"Yes, I need nine.","chinese":"需要，我还要九个。","phonetic":"/jɛs aɪ niːd naɪn/","pronunciationHint":"耶斯 爱 尼德 乃恩"}]},{"scene":"询问电话号码","dialogue":[{"speaker":"A","english":"What's the last digit?","chinese":"最后一位数字是多少？","phonetic":"/wʌts ðə læst ˈdɪdʒɪt/","pronunciationHint":"沃茨 德 莱斯特 迪吉特"},{"speaker":"B","english":"It's nine.","chinese":"是九。","phonetic":"/ɪts naɪn/","pronunciationHint":"伊茨 乃恩"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"ten","phonetic":"/tɛn/","meaning":"十","partOfSpeech":"numeral","pronunciationHint":"滕","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买饮料","dialogue":[{"speaker":"A","english":"How much is this drink?","chinese":"这瓶饮料多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðɪs drɪŋk/","pronunciationHint":"好 马奇 伊兹 迪斯 追恩克"},{"speaker":"B","english":"It's ten dollars.","chinese":"十美元。","phonetic":"/ɪts tɛn ˈdɑːlərz/","pronunciationHint":"伊茨 滕 达勒儿兹"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many do we need?","chinese":"我们需要多少个？","phonetic":"/haʊ ˈmɛni də wiː niːd/","pronunciationHint":"好 梅尼 德 威 尼德"},{"speaker":"B","english":"We need ten.","chinese":"我们需要十个。","phonetic":"/wiː niːd tɛn/","pronunciationHint":"威 尼德 滕"}]},{"scene":"询问距离","dialogue":[{"speaker":"A","english":"How far is the station?","chinese":"车站有多远？","phonetic":"/haʊ fɑːr ɪz ðə ˈsteɪʃən/","pronunciationHint":"好 发儿 伊兹 德 斯得申"},{"speaker":"B","english":"About ten minutes away.","chinese":"大约十分钟的路程。","phonetic":"/əˈbaʊt tɛn ˈmɪnɪts əˈweɪ/","pronunciationHint":"呃包特 滕 米尼茨 呃威"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"eleven","phonetic":"/ɪˈlɛvən/","meaning":"十一","partOfSpeech":"numeral","pronunciationHint":"伊莱文","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many bananas should I buy?","chinese":"我应该买多少根香蕉？","phonetic":"/haʊ ˈmɛni bəˈnænəz ʃʊd aɪ baɪ/","pronunciationHint":"好 梅尼 波南呢兹 舒德 爱 拜"},{"speaker":"B","english":"Buy eleven.","chinese":"买十一根吧。","phonetic":"/baɪ ɪˈlɛvən/","pronunciationHint":"拜 伊莱文"}]},{"scene":"询问时间","dialogue":[{"speaker":"A","english":"What time is your flight?","chinese":"你的航班几点？","phonetic":"/wʌt taɪm ɪz jər flaɪt/","pronunciationHint":"沃特 太姆 伊兹 耶儿 弗莱特"},{"speaker":"B","english":"It's at eleven.","chinese":"十一点。","phonetic":"/ɪts æt ɪˈlɛvən/","pronunciationHint":"伊茨 艾特 伊莱文"}]},{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"How old is your brother?","chinese":"你弟弟多大了？","phonetic":"/haʊ oʊld ɪz jər ˈbrʌðər/","pronunciationHint":"好 欧欧德 伊兹 耶儿 布拉泽儿"},{"speaker":"B","english":"He's eleven years old.","chinese":"他十一岁。","phonetic":"/hiːz ɪˈlɛvən jɪrz oʊld/","pronunciationHint":"希兹 伊莱文 耶儿兹 欧欧德"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"twelve","phonetic":"/twɛlv/","meaning":"十二","partOfSpeech":"numeral","pronunciationHint":"特威尔夫","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"午餐时间","dialogue":[{"speaker":"A","english":"What time do you have lunch?","chinese":"你几点吃午饭？","phonetic":"/wʌt taɪm də juː hæv lʌntʃ/","pronunciationHint":"沃特 太姆 德优 海夫 朗奇"},{"speaker":"B","english":"At twelve.","chinese":"十二点。","phonetic":"/æt twɛlv/","pronunciationHint":"艾特 特威尔夫"}]},{"scene":"购买鸡蛋","dialogue":[{"speaker":"A","english":"How many eggs are in the box?","chinese":"盒子里有多少个鸡蛋？","phonetic":"/haʊ ˈmɛni ɛɡz ər ɪn ðə bɑːks/","pronunciationHint":"好 梅尼 艾格兹 儿 因 德 巴克斯"},{"speaker":"B","english":"There are twelve.","chinese":"有十二个。","phonetic":"/ðɛr ər twɛlv/","pronunciationHint":"泽儿 儿 特威尔夫"}]},{"scene":"询问月份","dialogue":[{"speaker":"A","english":"How many months are there in a year?","chinese":"一年有多少个月？","phonetic":"/haʊ ˈmɛni mʌnθs ər ðɛr ɪn ə jɪr/","pronunciationHint":"好 梅尼 芒斯 儿 泽儿 因 呃 耶儿"},{"speaker":"B","english":"There are twelve months.","chinese":"一年有十二个月。","phonetic":"/ðɛr ər twɛlv mʌnθs/","pronunciationHint":"泽儿 儿 特威尔夫 芒斯"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"thirteen","phonetic":"/ˌθɝːˈtiːn/","meaning":"十三","partOfSpeech":"numeral","pronunciationHint":"瑟儿听（舌尖轻咬）","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买午餐","dialogue":[{"speaker":"A","english":"How much is the lunch?","chinese":"这份午餐多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðə lʌntʃ/","pronunciationHint":"好 马奇 伊兹 德 朗奇"},{"speaker":"B","english":"It's thirteen dollars.","chinese":"十三美元。","phonetic":"/ɪts ˌθɝːˈtiːn ˈdɑːlərz/","pronunciationHint":"伊茨 瑟儿听 达勒儿兹"}]},{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"How old is your sister?","chinese":"你妹妹多大了？","phonetic":"/haʊ oʊld ɪz jər ˈsɪstər/","pronunciationHint":"好 欧欧德 伊兹 耶儿 西斯特儿"},{"speaker":"B","english":"She's thirteen.","chinese":"她十三岁。","phonetic":"/ʃiːz ˌθɝːˈtiːn/","pronunciationHint":"希兹 瑟儿听"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many students are in your class?","chinese":"你们班有多少名学生？","phonetic":"/haʊ ˈmɛni ˈstuːdənts ər ɪn jər klæs/","pronunciationHint":"好 梅尼 斯图登茨 儿 因 耶儿 克莱斯"},{"speaker":"B","english":"Thirteen students.","chinese":"十三名学生。","phonetic":"/ˌθɝːˈtiːn ˈstuːdənts/","pronunciationHint":"瑟儿听 斯图登茨"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"fourteen","phonetic":"/ˌfɔːrˈtiːn/","meaning":"十四","partOfSpeech":"numeral","pronunciationHint":"佛儿听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买衣服","dialogue":[{"speaker":"A","english":"How much is this shirt?","chinese":"这件衬衫多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðɪs ʃɝːt/","pronunciationHint":"好 马奇 伊兹 迪斯 舍儿特"},{"speaker":"B","english":"It's fourteen dollars.","chinese":"十四美元。","phonetic":"/ɪts ˌfɔːrˈtiːn ˈdɑːlərz/","pronunciationHint":"伊茨 佛儿听 达勒儿兹"}]},{"scene":"询问日期","dialogue":[{"speaker":"A","english":"What's the date today?","chinese":"今天几号？","phonetic":"/wʌts ðə deɪt təˈdeɪ/","pronunciationHint":"沃茨 德 得特 特得诶"},{"speaker":"B","english":"It's the fourteenth.","chinese":"今天是十四号。","phonetic":"/ɪts ðə ˌfɔːrˈtiːnθ/","pronunciationHint":"伊茨 德 佛儿听斯"}]},{"scene":"安排活动","dialogue":[{"speaker":"A","english":"How many people are coming?","chinese":"有多少人要来？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ˈkʌmɪŋ/","pronunciationHint":"好 梅尼 批破 儿 卡明"},{"speaker":"B","english":"Fourteen people.","chinese":"十四个人。","phonetic":"/ˌfɔːrˈtiːn ˈpiːpəl/","pronunciationHint":"佛儿听 批破"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"fifteen","phonetic":"/ˌfɪfˈtiːn/","meaning":"十五","partOfSpeech":"numeral","pronunciationHint":"菲夫听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"等待时间","dialogue":[{"speaker":"A","english":"How long do we have to wait?","chinese":"我们还要等多久？","phonetic":"/haʊ lɔːŋ də wiː hæv tə weɪt/","pronunciationHint":"好 隆 德 威 海夫 特 威特"},{"speaker":"B","english":"About fifteen minutes.","chinese":"大约十五分钟。","phonetic":"/əˈbaʊt ˌfɪfˈtiːn ˈmɪnɪts/","pronunciationHint":"呃包特 菲夫听 米尼茨"}]},{"scene":"运动时间","dialogue":[{"speaker":"A","english":"How long do you run every day?","chinese":"你每天跑步多长时间？","phonetic":"/haʊ lɔːŋ də juː rʌn ˈɛvri deɪ/","pronunciationHint":"好 隆 德优 然 恶弗瑞 得诶"},{"speaker":"B","english":"I run for fifteen minutes.","chinese":"我跑十五分钟。","phonetic":"/aɪ rʌn fər ˌfɪfˈtiːn ˈmɪnɪts/","pronunciationHint":"爱 然 佛 菲夫听 米尼茨"}]},{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many strawberries do you need?","chinese":"你需要多少颗草莓？","phonetic":"/haʊ ˈmɛni ˈstrɔːˌbɛriz də juː niːd/","pronunciationHint":"好 梅尼 斯追奥贝瑞兹 德优 尼德"},{"speaker":"B","english":"Fifteen, please.","chinese":"请给我十五颗。","phonetic":"/ˌfɪfˈtiːn pliːz/","pronunciationHint":"菲夫听 普利兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"sixteen","phonetic":"/ˌsɪkˈstiːn/","meaning":"十六","partOfSpeech":"numeral","pronunciationHint":"塞克斯听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"How old are you now?","chinese":"你现在多大了？","phonetic":"/haʊ oʊld ər juː naʊ/","pronunciationHint":"好 欧欧德 儿优 瑙"},{"speaker":"B","english":"I'm sixteen.","chinese":"我十六岁。","phonetic":"/aɪm ˌsɪkˈstiːn/","pronunciationHint":"爱姆 塞克斯听"}]},{"scene":"购买门票","dialogue":[{"speaker":"A","english":"How much are the tickets?","chinese":"门票多少钱？","phonetic":"/haʊ mʌtʃ ər ðə ˈtɪkɪts/","pronunciationHint":"好 马奇 儿 德 提克茨"},{"speaker":"B","english":"Sixteen dollars each.","chinese":"每张十六美元。","phonetic":"/ˌsɪkˈstiːn ˈdɑːlərz iːtʃ/","pronunciationHint":"塞克斯听 达勒儿兹 伊奇"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many chairs do we need?","chinese":"我们需要多少把椅子？","phonetic":"/haʊ ˈmɛni tʃɛrz də wiː niːd/","pronunciationHint":"好 梅尼 切儿兹 德 威 尼德"},{"speaker":"B","english":"We need sixteen.","chinese":"我们需要十六把。","phonetic":"/wiː niːd ˌsɪkˈstiːn/","pronunciationHint":"威 尼德 塞克斯听"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"seventeen","phonetic":"/ˌsɛvənˈtiːn/","meaning":"十七","partOfSpeech":"numeral","pronunciationHint":"塞文听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"Is your brother seventeen?","chinese":"你哥哥十七岁吗？","phonetic":"/ɪz jər ˈbrʌðər ˌsɛvənˈtiːn/","pronunciationHint":"伊兹 耶儿 布拉泽儿 塞文听"},{"speaker":"B","english":"Yes, he is.","chinese":"是的，他十七岁。","phonetic":"/jɛs hiː ɪz/","pronunciationHint":"耶斯 希 伊兹"}]},{"scene":"购买食物","dialogue":[{"speaker":"A","english":"How many sandwiches should I make?","chinese":"我应该做多少个三明治？","phonetic":"/haʊ ˈmɛni ˈsænwɪtʃɪz ʃʊd aɪ meɪk/","pronunciationHint":"好 梅尼 三威奇兹 舒德 爱 梅克"},{"speaker":"B","english":"Seventeen should be enough.","chinese":"十七个应该够了。","phonetic":"/ˌsɛvənˈtiːn ʃʊd bi ɪˈnʌf/","pronunciationHint":"塞文听 舒德 比 伊纳夫"}]},{"scene":"询问房间数量","dialogue":[{"speaker":"A","english":"How many rooms does the hotel have?","chinese":"这家酒店有多少个房间？","phonetic":"/haʊ ˈmɛni ruːmz dəz ðə hoʊˈtɛl hæv/","pronunciationHint":"好 梅尼 入姆兹 达兹 德 后泰欧 海夫"},{"speaker":"B","english":"It has seventeen rooms.","chinese":"它有十七个房间。","phonetic":"/ɪt hæz ˌsɛvənˈtiːn ruːmz/","pronunciationHint":"伊特 海兹 塞文听 入姆兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"eighteen","phonetic":"/ˌeɪˈtiːn/","meaning":"十八","partOfSpeech":"numeral","pronunciationHint":"诶听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买衣服","dialogue":[{"speaker":"A","english":"How much are these shoes?","chinese":"这双鞋多少钱？","phonetic":"/haʊ mʌtʃ ər ðiːz ʃuːz/","pronunciationHint":"好 马奇 儿 迪兹 舒兹"},{"speaker":"B","english":"They're eighteen dollars.","chinese":"十八美元。","phonetic":"/ðɛr ˌeɪˈtiːn ˈdɑːlərz/","pronunciationHint":"泽儿 诶听 达勒儿兹"}]},{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"Are you eighteen yet?","chinese":"你满十八岁了吗？","phonetic":"/ər juː ˌeɪˈtiːn jɛt/","pronunciationHint":"儿优 诶听 耶特"},{"speaker":"B","english":"Yes, I turned eighteen last month.","chinese":"是的，我上个月满十八岁。","phonetic":"/jɛs aɪ tɝːnd ˌeɪˈtiːn læst mʌnθ/","pronunciationHint":"耶斯 爱 特恩德 诶听 莱斯特 芒斯"}]},{"scene":"预约人数","dialogue":[{"speaker":"A","english":"How many seats should I reserve?","chinese":"我应该预订多少个座位？","phonetic":"/haʊ ˈmɛni siːts ʃʊd aɪ rɪˈzɝːv/","pronunciationHint":"好 梅尼 西茨 舒德 爱 瑞泽儿夫"},{"speaker":"B","english":"Please reserve eighteen seats.","chinese":"请预订十八个座位。","phonetic":"/pliːz rɪˈzɝːv ˌeɪˈtiːn siːts/","pronunciationHint":"普利兹 瑞泽儿夫 诶听 西茨"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"nineteen","phonetic":"/ˌnaɪnˈtiːn/","meaning":"十九","partOfSpeech":"numeral","pronunciationHint":"乃恩听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买早餐","dialogue":[{"speaker":"A","english":"How much is breakfast for everyone?","chinese":"大家的早餐一共多少钱？","phonetic":"/haʊ mʌtʃ ɪz ˈbrɛkfəst fər ˈɛvriwʌn/","pronunciationHint":"好 马奇 伊兹 布瑞克佛斯特 佛 恶弗瑞万"},{"speaker":"B","english":"It's nineteen dollars.","chinese":"十九美元。","phonetic":"/ɪts ˌnaɪnˈtiːn ˈdɑːlərz/","pronunciationHint":"伊茨 乃恩听 达勒儿兹"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many pages are left?","chinese":"还剩多少页？","phonetic":"/haʊ ˈmɛni ˈpeɪdʒɪz ər lɛft/","pronunciationHint":"好 梅尼 配吉兹 儿 莱夫特"},{"speaker":"B","english":"Nineteen pages.","chinese":"十九页。","phonetic":"/ˌnaɪnˈtiːn ˈpeɪdʒɪz/","pronunciationHint":"乃恩听 配吉兹"}]},{"scene":"询问房间号","dialogue":[{"speaker":"A","english":"What's your apartment number?","chinese":"你的公寓房号是多少？","phonetic":"/wʌts jər əˈpɑːrtmənt ˈnʌmbər/","pronunciationHint":"沃茨 耶儿 呃帕儿特门特 南波儿"},{"speaker":"B","english":"It's apartment nineteen.","chinese":"十九号公寓。","phonetic":"/ɪts əˈpɑːrtmənt ˌnaɪnˈtiːn/","pronunciationHint":"伊茨 呃帕儿特门特 乃恩听"}]}]},{"word":"twenty","phonetic":"/ˈtwɛnti/","meaning":"二十","partOfSpeech":"numeral","pronunciationHint":"推恩提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"I'm twenty years old.","chinese":"我二十岁。","phonetic":"/aɪm ˈtwɛnti jɪrz oʊld/","pronunciationHint":"爱姆 推恩提 耶尔兹 欧欧德","linking":[{"text":"I'm","rule":"I'm 是 I am 的缩写，/aɪ/ 与 /m/ 自然连贯发音。"}]}]},{"scene":"购物","dialogue":[{"speaker":"A","english":"The tickets are twenty dollars each.","chinese":"每张票二十美元。","phonetic":"/ðə ˈtɪkɪts ɑr ˈtwɛnti ˈdɑlərz iːtʃ/","pronunciationHint":"泽 提凯茨 阿尔 推恩提 达勒尔兹 伊奇","linking":[{"text":"tickets are","rule":"tickets 末尾的 /s/ 与 are 开头的 /ɑr/ 自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are twenty people in the room.","chinese":"房间里有二十个人。","phonetic":"/ðɛr ɑr ˈtwɛnti ˈpiːpəl ɪn ðə ruːm/","pronunciationHint":"泽尔 阿尔 推恩提 批剖 因 泽 鲁姆","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 自然衔接，连贯读作一个语流。"},{"text":"people in","rule":"people 末尾的元音与 in 自然衔接，不需要停顿。"}]}]}]},{"word":"thirty","phonetic":"/ˈθɝːti/","meaning":"三十","partOfSpeech":"numeral","pronunciationHint":"瑟儿提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"家庭","dialogue":[{"speaker":"A","english":"My dad is thirty years old.","chinese":"我爸爸三十岁。","phonetic":"/maɪ dæd ɪz ˈθɝːti jɪrz oʊld/","pronunciationHint":"麦 爹德 伊兹 瑟儿提 耶尔兹 欧欧德","linking":[{"text":"dad is","rule":"dad 末尾的 /d/ 与 is 开头的 /ɪ/ 自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"时间","dialogue":[{"speaker":"A","english":"It takes thirty minutes to get there.","chinese":"到那里需要三十分钟。","phonetic":"/ɪt teɪks ˈθɝːti ˈmɪnɪts tə ɡɛt ðɛr/","pronunciationHint":"伊特 泰克斯 瑟儿提 米尼茨 特 盖特 泽尔","linking":[{"text":"minutes to","rule":"minutes 末尾的 /s/ 与弱读的 to /tə/ 自然衔接。"},{"text":"get there","rule":"get 末尾的 /t/ 与 there 开头的 /ð/ 连贯过渡。"}]}]},{"scene":"购物","dialogue":[{"speaker":"A","english":"I need thirty eggs.","chinese":"我需要三十个鸡蛋。","phonetic":"/aɪ niːd ˈθɝːti ɛɡz/","pronunciationHint":"爱 尼德 瑟儿提 艾格兹","linking":[{"text":"thirty eggs","rule":"thirty 末尾的元音 /i/ 与 eggs 开头的元音 /ɛ/ 自然衔接。"}]}]}]},{"word":"forty","phonetic":"/ˈfɔːrti/","meaning":"四十","partOfSpeech":"numeral","pronunciationHint":"佛儿提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My grandfather is forty years old.","chinese":"我爷爷四十岁。","phonetic":"/maɪ ˈɡrændˌfɑðɚ ɪz ˈfɔːrti jɪrz oʊld/","pronunciationHint":"麦 格软德发泽 伊兹 佛儿提 耶尔兹 欧欧德","linking":[{"text":"grandfather is","rule":"grandfather 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"距离","dialogue":[{"speaker":"A","english":"The hotel is forty miles away.","chinese":"酒店距离这里四十英里。","phonetic":"/ðə hoʊˈtɛl ɪz ˈfɔːrti maɪlz əˈweɪ/","pronunciationHint":"泽 后泰欧 伊兹 佛儿提 麦欧兹 呃威","linking":[{"text":"miles away","rule":"miles 末尾的 /z/ 与 away 开头的元音自然衔接。"}]}]},{"scene":"时间","dialogue":[{"speaker":"A","english":"We have forty minutes left.","chinese":"我们还剩四十分钟。","phonetic":"/wi hæv ˈfɔːrti ˈmɪnɪts lɛft/","pronunciationHint":"威 海夫 佛儿提 米尼茨 莱夫特","linking":[]}]}]},{"word":"fifty","phonetic":"/ˈfɪfti/","meaning":"五十","partOfSpeech":"numeral","pronunciationHint":"菲夫提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"购物","dialogue":[{"speaker":"A","english":"The shirt costs fifty dollars.","chinese":"这件衬衫五十美元。","phonetic":"/ðə ʃɝːt kɔːsts ˈfɪfti ˈdɑlərz/","pronunciationHint":"泽 舍尔特 考斯茨 菲夫提 达勒尔兹","linking":[]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are fifty students in the school.","chinese":"学校里有五十名学生。","phonetic":"/ðɛr ɑr ˈfɪfti ˈstuːdənts ɪn ðə skuːl/","pronunciationHint":"泽尔 阿尔 菲夫提 斯图登茨 因 泽 斯库欧","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 开头的元音自然衔接。"},{"text":"students in","rule":"students 末尾的 /s/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"金钱","dialogue":[{"speaker":"A","english":"I can give you fifty dollars.","chinese":"我可以给你五十美元。","phonetic":"/aɪ kən ɡɪv ju ˈfɪfti ˈdɑlərz/","pronunciationHint":"爱 肯 给夫 优 菲夫提 达勒尔兹","linking":[{"text":"give you","rule":"give you 在自然口语中可以连贯读，you 的 /j/ 与前面的 /v/ 平滑衔接。"}]}]}]},{"word":"sixty","phonetic":"/ˈsɪksti/","meaning":"六十","partOfSpeech":"numeral","pronunciationHint":"西克斯提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My mother is sixty years old.","chinese":"我妈妈六十岁。","phonetic":"/maɪ ˈmʌðɚ ɪz ˈsɪksti jɪrz oʊld/","pronunciationHint":"麦 马泽 伊兹 西克斯提 耶尔兹 欧欧德","linking":[{"text":"mother is","rule":"mother 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"交通","dialogue":[{"speaker":"A","english":"The speed limit is sixty miles per hour.","chinese":"限速是每小时六十英里。","phonetic":"/ðə spiːd ˈlɪmɪt ɪz ˈsɪksti maɪlz pɚ ˈaʊɚ/","pronunciationHint":"泽 斯皮德 利米特 伊兹 西克斯提 麦欧兹 珀尔 奥尔","linking":[{"text":"limit is","rule":"limit 末尾的 /t/ 与 is 开头的元音自然衔接。"},{"text":"miles per","rule":"miles 末尾的 /z/ 与 per 开头的 /p/ 连贯过渡。"},{"text":"per hour","rule":"per 末尾的 /r/ 与 hour 开头的元音自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"We need sixty plates for dinner.","chinese":"晚餐我们需要六十个盘子。","phonetic":"/wi niːd ˈsɪksti pleɪts fɚ ˈdɪnɚ/","pronunciationHint":"威 尼德 西克斯提 普雷茨 佛尔 迪纳","linking":[{"text":"plates for","rule":"plates 末尾的 /s/ 与弱读的 for /fɚ/ 连贯衔接。"}]}]}]},{"word":"seventy","phonetic":"/ˈsɛvənti/","meaning":"七十","partOfSpeech":"numeral","pronunciationHint":"塞文提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My grandmother is seventy years old.","chinese":"我奶奶七十岁。","phonetic":"/maɪ ˈɡrænˌmʌðɚ ɪz ˈsɛvənti jɪrz oʊld/","pronunciationHint":"麦 格软马泽 伊兹 塞文提 耶尔兹 欧欧德","linking":[{"text":"grandmother is","rule":"grandmother 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"交通","dialogue":[{"speaker":"A","english":"The bus arrives in seventy minutes.","chinese":"公交车七十分钟后到。","phonetic":"/ðə bʌs əˈraɪvz ɪn ˈsɛvənti ˈmɪnɪts/","pronunciationHint":"泽 巴斯 呃赖夫兹 因 塞文提 米尼茨","linking":[{"text":"bus arrives","rule":"bus 末尾的 /s/ 与 arrives 开头的元音自然衔接。"},{"text":"arrives in","rule":"arrives 末尾的 /z/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"I have seventy photos on my phone.","chinese":"我的手机里有七十张照片。","phonetic":"/aɪ hæv ˈsɛvənti ˈfoʊtoʊz ɑn maɪ foʊn/","pronunciationHint":"爱 海夫 塞文提 佛欧投兹 昂 麦 佛欧恩","linking":[{"text":"photos on","rule":"photos 末尾的 /z/ 与 on 开头的元音自然衔接。"},{"text":"on my","rule":"on 末尾的 /n/ 与 my 开头的 /m/ 连贯过渡。"}]}]}]},{"word":"eighty","phonetic":"/ˈeɪti/","meaning":"八十","partOfSpeech":"numeral","pronunciationHint":"诶提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"房间号","dialogue":[{"speaker":"A","english":"The room number is eighty.","chinese":"房间号是八十。","phonetic":"/ðə ruːm ˈnʌmbɚ ɪz ˈeɪti/","pronunciationHint":"泽 鲁姆 南波尔 伊兹 诶提","linking":[{"text":"number is","rule":"number 末尾的 /r/ 与 is 开头的元音自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are eighty pages in this book.","chinese":"这本书有八十页。","phonetic":"/ðɛr ɑr ˈeɪti ˈpeɪdʒɪz ɪn ðɪs bʊk/","pronunciationHint":"泽尔 阿尔 诶提 配吉兹 因 迪斯 布克","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 开头的元音自然衔接。"},{"text":"pages in","rule":"pages 末尾的 /z/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"购物","dialogue":[{"speaker":"A","english":"The jacket is eighty dollars.","chinese":"这件夹克八十美元。","phonetic":"/ðə ˈdʒækɪt ɪz ˈeɪti ˈdɑlərz/","pronunciationHint":"泽 杰凯特 伊兹 诶提 达勒尔兹","linking":[{"text":"jacket is","rule":"jacket 末尾的 /t/ 与 is 开头的元音自然衔接。"}]}]}]},{"word":"ninety","phonetic":"/ˈnaɪnti/","meaning":"九十","partOfSpeech":"numeral","pronunciationHint":"奈恩提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My grandfather is ninety years old.","chinese":"我爷爷九十岁。","phonetic":"/maɪ ˈɡrænˌfɑðɚ ɪz ˈnaɪnti jɪrz oʊld/","pronunciationHint":"麦 格软发泽 伊兹 奈恩提 耶尔兹 欧欧德","linking":[{"text":"grandfather is","rule":"grandfather 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"学习","dialogue":[{"speaker":"A","english":"The test has ninety questions.","chinese":"这场考试有九十道题。","phonetic":"/ðə tɛst hæz ˈnaɪnti ˈkwɛstʃənz/","pronunciationHint":"泽 泰斯特 海兹 奈恩提 奎斯晨兹","linking":[{"text":"test has","rule":"test 末尾的 /t/ 与 has 开头的 /h/ 连贯过渡。"}]}]},{"scene":"运动","dialogue":[{"speaker":"A","english":"We walked ninety minutes today.","chinese":"我们今天走了九十分钟。","phonetic":"/wi wɔkt ˈnaɪnti ˈmɪnɪts təˈdeɪ/","pronunciationHint":"威 沃克特 奈恩提 米尼茨 特得诶","linking":[]}]}]},{"word":"hundred","phonetic":"/ˈhʌndrəd/","meaning":"一百；百","partOfSpeech":"numeral","pronunciationHint":"汉德惹德","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"金钱","dialogue":[{"speaker":"A","english":"I have one hundred dollars.","chinese":"我有一百美元。","phonetic":"/aɪ hæv wʌn ˈhʌndrəd ˈdɑlərz/","pronunciationHint":"爱 海夫 万 汉德惹德 达勒尔兹","linking":[{"text":"hundred dollars","rule":"hundred 末尾的 /d/ 与 dollars 开头的 /d/ 连贯衔接，发音时不必刻意停顿。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are one hundred students in the school.","chinese":"学校里有一百名学生。","phonetic":"/ðɛr ɑr wʌn ˈhʌndrəd ˈstuːdənts ɪn ðə skuːl/","pronunciationHint":"泽尔 阿尔 万 汉德惹德 斯图登茨 因 泽 斯库欧","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 开头的元音自然衔接。"},{"text":"students in","rule":"students 末尾的 /s/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"距离","dialogue":[{"speaker":"A","english":"The hotel is one hundred miles away.","chinese":"酒店距离这里一百英里。","phonetic":"/ðə hoʊˈtɛl ɪz wʌn ˈhʌndrəd maɪlz əˈweɪ/","pronunciationHint":"泽 后泰欧 伊兹 万 汉德惹德 麦欧兹 呃威","linking":[{"text":"hotel is","rule":"hotel 末尾的 /l/ 与 is 开头的元音自然衔接。"},{"text":"miles away","rule":"miles 末尾的 /z/ 与 away 开头的元音自然衔接。"}]}]}]},{"word":"thousand","phonetic":"/ˈθaʊzənd/","meaning":"一千；千","partOfSpeech":"numeral","pronunciationHint":"骚怎德","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"购物","dialogue":[{"speaker":"A","english":"This computer costs one thousand dollars.","chinese":"这台电脑一千美元。","phonetic":"/ðɪs kəmˈpjuːtɚ kɔːsts wʌn ˈθaʊzənd ˈdɑlərz/","pronunciationHint":"迪斯 肯姆皮尤特尔 考斯茨 万 骚怎德 达勒尔兹","linking":[]}]},{"scene":"人口","dialogue":[{"speaker":"A","english":"The town has about three thousand people.","chinese":"这个小镇大约有三千人。","phonetic":"/ðə taʊn hæz əˈbaʊt θriː ˈθaʊzənd ˈpiːpəl/","pronunciationHint":"泽 汤 海兹 呃包特 思瑞 骚怎德 批剖","linking":[{"text":"about three","rule":"about 末尾的 /t/ 与 three 开头的 /θ/ 连贯过渡。"}]}]},{"scene":"储蓄","dialogue":[{"speaker":"A","english":"I saved five thousand dollars last year.","chinese":"去年我存了五千美元。","phonetic":"/aɪ seɪvd faɪv ˈθaʊzənd ˈdɑlərz læst jɪr/","pronunciationHint":"爱 塞夫德 法伊夫 骚怎德 达勒尔兹 莱斯特 耶尔","linking":[{"text":"saved five","rule":"saved 末尾的 /d/ 与 five 开头的 /f/ 连贯过渡。"}]}]}]},{"word":"million","phonetic":"/ˈmɪljən/","meaning":"一百万；百万","partOfSpeech":"numeral","pronunciationHint":"米利恩","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"人口","dialogue":[{"speaker":"A","english":"The city has one million people.","chinese":"这座城市有一百万人。","phonetic":"/ðə ˈsɪti hæz wʌn ˈmɪljən ˈpiːpəl/","pronunciationHint":"泽 西提 海兹 万 米利恩 批剖","linking":[{"text":"million people","rule":"million 末尾的 /n/ 与 people 开头的 /p/ 连贯过渡。"}]}]},{"scene":"商业","dialogue":[{"speaker":"A","english":"That company made ten million dollars.","chinese":"那家公司赚了一千万美元。","phonetic":"/ðæt ˈkʌmpəni meɪd tɛn ˈmɪljən ˈdɑlərz/","pronunciationHint":"泽特 康帕尼 梅德 滕 米利恩 达勒尔兹","linking":[{"text":"made ten","rule":"made 末尾的 /d/ 与 ten 开头的 /t/ 连贯衔接，不必刻意停顿。"}]}]},{"scene":"日常生活","dialogue":[{"speaker":"A","english":"Millions of people use the internet every day.","chinese":"每天有数百万人使用互联网。","phonetic":"/ˈmɪljənz əv ˈpiːpəl juːz ði ˈɪntɚˌnɛt ˈɛvri deɪ/","pronunciationHint":"米利恩兹 呃夫 批剖 优兹 迪 因特尔奈特 艾夫瑞 得诶","linking":[{"text":"millions of","rule":"millions 末尾的 /z/ 与弱读的 of /əv/ 自然衔接。"},{"text":"use the","rule":"use 末尾的 /z/ 与 the 开头的 /ð/ 连贯衔接。"}]}]}]},{"word":"billion","phonetic":"/ˈbɪljən/","meaning":"十亿；十亿","partOfSpeech":"numeral","pronunciationHint":"比利恩","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"人口","dialogue":[{"speaker":"A","english":"The country has over one billion people.","chinese":"这个国家有超过十亿人口。","phonetic":"/ðə ˈkʌntri hæz ˈoʊvɚ wʌn ˈbɪljən ˈpiːpəl/","pronunciationHint":"泽 康吹 海兹 欧沃 万 比利恩 批剖","linking":[{"text":"over one","rule":"over 末尾的 /r/ 与 one 开头的 /w/ 连贯过渡。"}]}]},{"scene":"商业","dialogue":[{"speaker":"A","english":"The business is worth two billion dollars.","chinese":"这家企业价值二十亿美元。","phonetic":"/ðə ˈbɪznəs ɪz wɝːθ tuː ˈbɪljən ˈdɑlərz/","pronunciationHint":"泽 比兹尼斯 伊兹 沃斯 图 比利恩 达勒尔兹","linking":[{"text":"business is","rule":"business 末尾的 /s/ 与 is 开头的元音自然衔接。"},{"text":"worth two","rule":"worth 末尾的 /θ/ 与 two 开头的 /t/ 连贯过渡。"}]}]},{"scene":"科技","dialogue":[{"speaker":"A","english":"The app has one billion downloads worldwide.","chinese":"这款应用在全球有十亿次下载。","phonetic":"/ði æp hæz wʌn ˈbɪljən ˈdaʊnˌloʊdz ˌwɝːldˈwaɪd/","pronunciationHint":"迪 艾普 海兹 万 比利恩 当楼兹 沃尔德外德","linking":[{"text":"The app","rule":"The /ði/ 末尾的元音与 app 开头的元音自然衔接。"},{"text":"downloads worldwide","rule":"downloads 末尾的 /z/ 与 worldwide 开头的 /w/ 连贯过渡。"}]}]}]}]`),Mm=JSON.parse(`[{"word":"apple","phonetic":"/ˈæpəl/","meaning":"苹果","partOfSpeech":"noun","pronunciationHint":"艾-破（轻读）","frequencyLevel":"high","image":"fruits/apple.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"在水果店买苹果","dialogue":[{"speaker":"A","english":"I'd like some apples, please.","chinese":"我想买一些苹果。","phonetic":"/aɪd laɪk səm ˈæpəlz pliːz/","pronunciationHint":"爱德 莱克 瑟姆 艾破尔兹，普利兹","linking":[{"text":"like some","rule":"/k/ 与 /s/ 自然衔接，连贯读出"}]},{"speaker":"B","english":"Sure. How many would you like?","chinese":"好的。你想要多少？","phonetic":"/ʃʊr haʊ ˈmɛni wʊdʒə laɪk/","pronunciationHint":"舒尔，豪 梅尼，乌居 莱克","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，听起来接近 /dʒ/"}]}]},{"scene":"在家分享水果","dialogue":[{"speaker":"A","english":"Do you want an apple?","chinese":"你想吃一个苹果吗？","phonetic":"/də jə wɑnt ən ˈæpəl/","pronunciationHint":"德耶 旺特 恩 艾破","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"want an","rule":"/t/ 与后面的元音自然衔接"}]},{"speaker":"B","english":"Yes, I'll have one.","chinese":"好啊，我吃一个。","phonetic":"/jɛs aɪl hæv wʌn/","pronunciationHint":"耶斯，爱尔 海夫 万","linking":[]}]},{"scene":"讨论苹果的味道","dialogue":[{"speaker":"A","english":"This apple is really sweet.","chinese":"这个苹果真的很甜。","phonetic":"/ðɪs ˈæpəl ɪz ˈrɪli swiːt/","pronunciationHint":"迪斯 艾破尔 伊兹 瑞利 斯威特","linking":[{"text":"apple is","rule":"词尾元音与后面的 /ɪ/ 自然衔接"}]},{"speaker":"B","english":"I know. It's my favorite.","chinese":"我知道，这是我的最爱。","phonetic":"/aɪ noʊ ɪts maɪ ˈfeɪvərɪt/","pronunciationHint":"爱 诺，伊茨 麦 费沃瑞特","linking":[]}]}]},{"word":"banana","phonetic":"/bəˈnænə/","meaning":"香蕉","partOfSpeech":"noun","pronunciationHint":"波-奈-呢","frequencyLevel":"high","image":"fruits/banana.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"早餐吃香蕉","dialogue":[{"speaker":"A","english":"Would you like a banana?","chinese":"你想吃根香蕉吗？","phonetic":"/wʊdʒə laɪk ə bəˈnænə/","pronunciationHint":"乌居 莱克 呃 波奈呢","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"},{"text":"like a","rule":"词尾辅音与弱读 /ə/ 连读"}]},{"speaker":"B","english":"Yes, I eat one every morning.","chinese":"好啊，我每天早上都吃一根。","phonetic":"/jɛs aɪ iːt wʌn ˈɛvri ˈmɔrnɪŋ/","pronunciationHint":"耶斯，爱 伊特 万 艾弗瑞 莫宁","linking":[]}]},{"scene":"香蕉熟了吗","dialogue":[{"speaker":"A","english":"Are these bananas ripe?","chinese":"这些香蕉熟了吗？","phonetic":"/ɑr ðiz bəˈnænəz raɪp/","pronunciationHint":"阿尔 迪兹 波奈呢兹，赖普","linking":[]},{"speaker":"B","english":"Yes, they're ready to eat.","chinese":"熟了，可以吃了。","phonetic":"/jɛs ðɛr ˈrɛdi tə iːt/","pronunciationHint":"耶斯，泽尔 瑞迪 特 伊特","linking":[{"text":"to eat","rule":"to 弱读为 /tə/，与 eat 连贯衔接"}]}]},{"scene":"做香蕉奶昔","dialogue":[{"speaker":"A","english":"Can we make a banana smoothie?","chinese":"我们可以做香蕉奶昔吗？","phonetic":"/kən wi meɪk ə bəˈnænə ˈsmuːði/","pronunciationHint":"肯 威 梅克 呃 波奈呢 斯穆迪","linking":[{"text":"make a","rule":"/k/ 与弱读 /ə/ 连读"}]},{"speaker":"B","english":"Sure. I'll get the milk.","chinese":"当然。我去拿牛奶。","phonetic":"/ʃʊr aɪl ɡɛt ðə mɪlk/","pronunciationHint":"舒尔，爱尔 盖特 泽 米尔克","linking":[]}]}]},{"word":"orange","phonetic":"/ˈɔrɪndʒ/","meaning":"橙子；橙色","partOfSpeech":"noun","pronunciationHint":"奥-润居","frequencyLevel":"high","image":"fruits/orange.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"挑选橙子","dialogue":[{"speaker":"A","english":"Are the oranges fresh?","chinese":"这些橙子新鲜吗？","phonetic":"/ɑr ði ˈɔrɪndʒɪz frɛʃ/","pronunciationHint":"阿尔 迪 奥润吉兹，弗瑞什","linking":[]},{"speaker":"B","english":"Yes, they came in this morning.","chinese":"是的，它们今天早上刚到。","phonetic":"/jɛs ðeɪ keɪm ɪn ðɪs ˈmɔrnɪŋ/","pronunciationHint":"耶斯，贼 凯姆 因 迪斯 莫宁","linking":[{"text":"came in","rule":"词尾辅音与后面的元音连读"}]}]},{"scene":"喝橙汁","dialogue":[{"speaker":"A","english":"Would you like some orange juice?","chinese":"你想喝点橙汁吗？","phonetic":"/wʊdʒə laɪk səm ˈɔrɪndʒ dʒuːs/","pronunciationHint":"乌居 莱克 瑟姆 奥润居 朱斯","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, please. I love it.","chinese":"好啊，谢谢。我很喜欢。","phonetic":"/jɛs pliːz aɪ lʌv ɪt/","pronunciationHint":"耶斯 普利兹，爱 拉夫 伊特","linking":[]}]},{"scene":"剥橙子","dialogue":[{"speaker":"A","english":"Can you peel this orange for me?","chinese":"你能帮我剥一下这个橙子吗？","phonetic":"/kən jə piːl ðɪs ˈɔrɪndʒ fər mi/","pronunciationHint":"肯耶 皮尔 迪斯 奥润居 佛 米","linking":[{"text":"can you","rule":"can 弱读，常听起来接近 /kən jə/"}]},{"speaker":"B","english":"Of course. Here you go.","chinese":"当然。给你。","phonetic":"/əv kɔrs hɪr jə ɡoʊ/","pronunciationHint":"呃夫 科尔斯，希尔耶 勾","linking":[]}]}]},{"word":"grape","phonetic":"/ɡreɪp/","meaning":"葡萄","partOfSpeech":"noun","pronunciationHint":"格瑞普","frequencyLevel":"high","image":"fruits/grape.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"分享葡萄","dialogue":[{"speaker":"A","english":"Do you want some grapes?","chinese":"你想吃点葡萄吗？","phonetic":"/də jə wɑnt səm ɡreɪps/","pronunciationHint":"德耶 旺特 瑟姆 格瑞普斯","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Sure. They look delicious.","chinese":"好啊。看起来很好吃。","phonetic":"/ʃʊr ðeɪ lʊk dɪˈlɪʃəs/","pronunciationHint":"舒尔，贼 鲁克 迪利舍斯","linking":[]}]},{"scene":"清洗葡萄","dialogue":[{"speaker":"A","english":"Have you washed the grapes?","chinese":"你洗过葡萄了吗？","phonetic":"/hæv jə wɑʃt ðə ɡreɪps/","pronunciationHint":"海夫耶 瓦什特 泽 格瑞普斯","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Not yet. I'll wash them now.","chinese":"还没有。我现在就洗。","phonetic":"/nɑt jɛt aɪl wɑʃ ðəm naʊ/","pronunciationHint":"纳特 耶特，爱尔 瓦什 泽姆 瑙","linking":[]}]},{"scene":"买葡萄","dialogue":[{"speaker":"A","english":"How much are these grapes?","chinese":"这些葡萄多少钱？","phonetic":"/haʊ mʌtʃ ɑr ðiz ɡreɪps/","pronunciationHint":"豪 马奇 阿尔 迪兹 格瑞普斯","linking":[]},{"speaker":"B","english":"They're three dollars a pound.","chinese":"每磅三美元。","phonetic":"/ðɛr θri ˈdɑlərz ə paʊnd/","pronunciationHint":"泽尔 思瑞 达勒兹 呃 庞德","linking":[]}]}]},{"word":"watermelon","phonetic":"/ˈwɔtərˌmɛlən/","meaning":"西瓜","partOfSpeech":"noun","pronunciationHint":"沃特儿-梅-冷","frequencyLevel":"high","image":"fruits/watermelon.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"夏天吃西瓜","dialogue":[{"speaker":"A","english":"Watermelon is perfect for summer.","chinese":"西瓜特别适合夏天吃。","phonetic":"/ˈwɔtərˌmɛlən ɪz ˈpɜrfɪkt fər ˈsʌmər/","pronunciationHint":"沃特儿梅冷 伊兹 泼菲克特 佛 萨默","linking":[{"text":"watermelon is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"I love eating it when it's hot.","chinese":"天气热的时候我最喜欢吃西瓜。","phonetic":"/aɪ lʌv ˈiːtɪŋ ɪt wɛn ɪts hɑt/","pronunciationHint":"爱 拉夫 伊廷 伊特，温 伊茨 哈特","linking":[]}]},{"scene":"切西瓜","dialogue":[{"speaker":"A","english":"Can you cut the watermelon?","chinese":"你能把西瓜切开吗？","phonetic":"/kən jə kʌt ðə ˈwɔtərˌmɛlən/","pronunciationHint":"肯耶 卡特 泽 沃特儿梅冷","linking":[{"text":"can you","rule":"can 弱读，常接近 /kən jə/"}]},{"speaker":"B","english":"Sure. Do you want a big slice?","chinese":"当然。你想要一大块吗？","phonetic":"/ʃʊr də jə wɑnt ə bɪɡ slaɪs/","pronunciationHint":"舒尔，德耶 旺特 呃 比格 斯莱斯","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]}]},{"scene":"挑选西瓜","dialogue":[{"speaker":"A","english":"This watermelon feels heavy.","chinese":"这个西瓜拿起来很沉。","phonetic":"/ðɪs ˈwɔtərˌmɛlən fiːlz ˈhɛvi/","pronunciationHint":"迪斯 沃特儿梅冷 菲尔兹 海维","linking":[]},{"speaker":"B","english":"That's usually a good sign.","chinese":"这通常是个好迹象。","phonetic":"/ðæts ˈjuːʒuəli ə ɡʊd saɪn/","pronunciationHint":"泽茨 优如厄利 呃 古德 赛恩","linking":[]}]}]},{"word":"strawberry","phonetic":"/ˈstrɔˌbɛri/","meaning":"草莓","partOfSpeech":"noun","pronunciationHint":"斯抓-贝瑞","frequencyLevel":"high","image":"fruits/strawberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"买草莓","dialogue":[{"speaker":"A","english":"These strawberries look so fresh.","chinese":"这些草莓看起来真新鲜。","phonetic":"/ðiz ˈstrɔˌbɛriz lʊk soʊ frɛʃ/","pronunciationHint":"迪兹 斯抓贝瑞兹 鲁克 搜 弗瑞什","linking":[]},{"speaker":"B","english":"Let's get a box.","chinese":"我们买一盒吧。","phonetic":"/lɛts ɡɛt ə bɑks/","pronunciationHint":"莱茨 盖特 呃 巴克斯","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"}]}]},{"scene":"做草莓蛋糕","dialogue":[{"speaker":"A","english":"Can we put strawberries on the cake?","chinese":"我们可以在蛋糕上放草莓吗？","phonetic":"/kən wi pʊt ˈstrɔˌbɛriz ɑn ðə keɪk/","pronunciationHint":"肯 威 普特 斯抓贝瑞兹 昂 泽 凯克","linking":[]},{"speaker":"B","english":"That's a great idea.","chinese":"这是个好主意。","phonetic":"/ðæts ə ɡreɪt aɪˈdiə/","pronunciationHint":"泽茨 呃 格瑞特 爱迪厄","linking":[{"text":"great idea","rule":"词尾 /t/ 与后面的元音自然衔接"}]}]},{"scene":"询问草莓口味","dialogue":[{"speaker":"A","english":"Do you like strawberry ice cream?","chinese":"你喜欢草莓冰淇淋吗？","phonetic":"/də jə laɪk ˈstrɔˌbɛri aɪs kriːm/","pronunciationHint":"德耶 莱克 斯抓贝瑞 艾斯 克里姆","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Yes, it's my favorite flavor.","chinese":"喜欢，这是我最爱的口味。","phonetic":"/jɛs ɪts maɪ ˈfeɪvərɪt ˈfleɪvər/","pronunciationHint":"耶斯，伊茨 麦 费沃瑞特 弗雷沃","linking":[]}]}]},{"word":"mango","phonetic":"/ˈmæŋɡoʊ/","meaning":"芒果","partOfSpeech":"noun","pronunciationHint":"曼-够","frequencyLevel":"high","image":"fruits/mango.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃芒果","dialogue":[{"speaker":"A","english":"This mango is really sweet.","chinese":"这个芒果真的很甜。","phonetic":"/ðɪs ˈmæŋɡoʊ ɪz ˈrɪli swiːt/","pronunciationHint":"迪斯 曼够 伊兹 瑞利 斯威特","linking":[{"text":"mango is","rule":"词尾元音与后面的 /ɪ/ 自然衔接"}]},{"speaker":"B","english":"I know. It's perfectly ripe.","chinese":"是啊，它熟得刚刚好。","phonetic":"/aɪ noʊ ɪts ˈpɜrfɪktli raɪp/","pronunciationHint":"爱 诺，伊茨 泼菲克特利 赖普","linking":[]}]},{"scene":"做芒果沙拉","dialogue":[{"speaker":"A","english":"Let's add some mango to the salad.","chinese":"我们往沙拉里加点芒果吧。","phonetic":"/lɛts æd səm ˈmæŋɡoʊ tə ðə ˈsæləd/","pronunciationHint":"莱茨 艾德 瑟姆 曼够 特 泽 萨勒德","linking":[{"text":"add some","rule":"/d/ 与 /s/ 连贯衔接"}]},{"speaker":"B","english":"That sounds delicious.","chinese":"听起来很好吃。","phonetic":"/ðæt saʊndz dɪˈlɪʃəs/","pronunciationHint":"泽特 桑兹 迪利舍斯","linking":[]}]},{"scene":"购买芒果","dialogue":[{"speaker":"A","english":"How many mangoes should we get?","chinese":"我们应该买多少个芒果？","phonetic":"/haʊ ˈmɛni ˈmæŋɡoʊz ʃʊd wi ɡɛt/","pronunciationHint":"豪 梅尼 曼够兹，舒德 威 盖特","linking":[]},{"speaker":"B","english":"Let's get three.","chinese":"买三个吧。","phonetic":"/lɛts ɡɛt θri/","pronunciationHint":"莱茨 盖特 思瑞","linking":[]}]}]},{"word":"peach","phonetic":"/piːtʃ/","meaning":"桃子","partOfSpeech":"noun","pronunciationHint":"屁-吃（连成一个音节）","frequencyLevel":"high","image":"fruits/peach.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"挑选桃子","dialogue":[{"speaker":"A","english":"Are these peaches ripe?","chinese":"这些桃子熟了吗？","phonetic":"/ɑr ðiz ˈpiːtʃɪz raɪp/","pronunciationHint":"阿尔 迪兹 皮奇兹 赖普","linking":[]},{"speaker":"B","english":"Yes, they're soft and sweet.","chinese":"熟了，它们又软又甜。","phonetic":"/jɛs ðɛr sɔft ən swiːt/","pronunciationHint":"耶斯，泽尔 索夫特 恩 斯威特","linking":[{"text":"soft and","rule":"and 弱读为 /ən/，与前后词连贯衔接"}]}]},{"scene":"吃桃子","dialogue":[{"speaker":"A","english":"Would you like a peach?","chinese":"你想吃个桃子吗？","phonetic":"/wʊdʒə laɪk ə piːtʃ/","pronunciationHint":"乌居 莱克 呃 皮奇","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, thank you.","chinese":"好啊，谢谢。","phonetic":"/jɛs θæŋk ju/","pronunciationHint":"耶斯，桑克 优","linking":[]}]},{"scene":"制作桃子甜点","dialogue":[{"speaker":"A","english":"We can use peaches for dessert.","chinese":"我们可以用桃子做甜点。","phonetic":"/wi kən juːz ˈpiːtʃɪz fər dɪˈzɜrt/","pronunciationHint":"威 肯 优兹 皮奇兹 佛 迪泽特","linking":[]},{"speaker":"B","english":"Great. Let's make peach pie.","chinese":"好主意。我们做桃子派吧。","phonetic":"/ɡreɪt lɛts meɪk piːtʃ paɪ/","pronunciationHint":"格瑞特，莱茨 梅克 皮奇 派","linking":[]}]}]},{"word":"pear","phonetic":"/pɛr/","meaning":"梨","partOfSpeech":"noun","pronunciationHint":"佩尔","frequencyLevel":"high","image":"fruits/pear.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"拿一个梨","dialogue":[{"speaker":"A","english":"Can I have a pear?","chinese":"我可以拿一个梨吗？","phonetic":"/kən aɪ hæv ə pɛr/","pronunciationHint":"肯 爱 海夫 呃 佩尔","linking":[{"text":"have a","rule":"词尾辅音与弱读 /ə/ 连读"}]},{"speaker":"B","english":"Of course. Take this one.","chinese":"当然可以。拿这个吧。","phonetic":"/əv kɔrs teɪk ðɪs wʌn/","pronunciationHint":"呃夫 科尔斯，忒克 迪斯 万","linking":[]}]},{"scene":"比较水果","dialogue":[{"speaker":"A","english":"Do you prefer pears or apples?","chinese":"你更喜欢梨还是苹果？","phonetic":"/də jə prɪˈfɜr pɛrz ɔr ˈæpəlz/","pronunciationHint":"德耶 普瑞佛 佩尔兹 奥尔 艾破尔兹","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"I like both, but pears are sweeter.","chinese":"我都喜欢，不过梨更甜。","phonetic":"/aɪ laɪk boʊθ bət pɛrz ɑr ˈswiːtər/","pronunciationHint":"爱 莱克 波思，波特 佩尔兹 阿尔 斯威特儿","linking":[]}]},{"scene":"削梨","dialogue":[{"speaker":"A","english":"Should I peel the pear?","chinese":"我需要把梨削皮吗？","phonetic":"/ʃʊd aɪ piːl ðə pɛr/","pronunciationHint":"舒德 爱 皮尔 泽 佩尔","linking":[]},{"speaker":"B","english":"No, you can eat the skin.","chinese":"不用，梨皮也可以吃。","phonetic":"/noʊ jə kən iːt ðə skɪn/","pronunciationHint":"诺，耶 肯 伊特 泽 斯金","linking":[{"text":"you can","rule":"you 与弱读 can 连贯衔接"}]}]}]},{"word":"pineapple","phonetic":"/ˈpaɪnˌæpəl/","meaning":"菠萝；凤梨","partOfSpeech":"noun","pronunciationHint":"派恩-艾破","frequencyLevel":"high","image":"fruits/pineapple.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"切菠萝","dialogue":[{"speaker":"A","english":"Can you cut the pineapple?","chinese":"你能把菠萝切开吗？","phonetic":"/kən jə kʌt ðə ˈpaɪnˌæpəl/","pronunciationHint":"肯耶 卡特 泽 派恩艾破","linking":[{"text":"can you","rule":"can 弱读，常接近 /kən jə/"}]},{"speaker":"B","english":"Sure. I'll get a knife.","chinese":"当然。我去拿刀。","phonetic":"/ʃʊr aɪl ɡɛt ə naɪf/","pronunciationHint":"舒尔，爱尔 盖特 呃 奈夫","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"}]}]},{"scene":"询问菠萝味道","dialogue":[{"speaker":"A","english":"Is this pineapple sour?","chinese":"这个菠萝酸吗？","phonetic":"/ɪz ðɪs ˈpaɪnˌæpəl ˈsaʊər/","pronunciationHint":"伊兹 迪斯 派恩艾破 萨沃","linking":[]},{"speaker":"B","english":"No, it's sweet and juicy.","chinese":"不酸，它又甜汁又多。","phonetic":"/noʊ ɪts swiːt ən ˈdʒuːsi/","pronunciationHint":"诺，伊茨 斯威特 恩 朱西","linking":[{"text":"sweet and","rule":"and 弱读为 /ən/"}]}]},{"scene":"做水果沙拉","dialogue":[{"speaker":"A","english":"Let's add some pineapple.","chinese":"我们加点菠萝吧。","phonetic":"/lɛts æd səm ˈpaɪnˌæpəl/","pronunciationHint":"莱茨 艾德 瑟姆 派恩艾破","linking":[{"text":"add some","rule":"/d/ 与 /s/ 自然衔接"}]},{"speaker":"B","english":"Good idea. It goes well with mango.","chinese":"好主意。它和芒果很搭。","phonetic":"/ɡʊd aɪˈdiə ɪt ɡoʊz wɛl wɪð ˈmæŋɡoʊ/","pronunciationHint":"古德 爱迪厄，伊特 够兹 威尔 威兹 曼够","linking":[]}]}]},{"word":"lemon","phonetic":"/ˈlɛmən/","meaning":"柠檬","partOfSpeech":"noun","pronunciationHint":"莱-门（轻读）","frequencyLevel":"high","image":"fruits/lemon.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"泡柠檬水","dialogue":[{"speaker":"A","english":"Can I have some lemon water?","chinese":"可以给我一些柠檬水吗？","phonetic":"/kən aɪ hæv səm ˈlɛmən ˈwɔtər/","pronunciationHint":"肯 爱 海夫 瑟姆 莱门 沃特儿","linking":[]},{"speaker":"B","english":"Sure. I'll make some for you.","chinese":"当然。我给你做一些。","phonetic":"/ʃʊr aɪl meɪk səm fər ju/","pronunciationHint":"舒尔，爱尔 梅克 瑟姆 佛 优","linking":[]}]},{"scene":"柠檬太酸了","dialogue":[{"speaker":"A","english":"This lemon is very sour.","chinese":"这个柠檬非常酸。","phonetic":"/ðɪs ˈlɛmən ɪz ˈvɛri ˈsaʊər/","pronunciationHint":"迪斯 莱门 伊兹 维瑞 萨沃","linking":[{"text":"lemon is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"Add a little sugar.","chinese":"加一点糖吧。","phonetic":"/æd ə ˈlɪtəl ˈʃʊɡər/","pronunciationHint":"艾德 呃 利特尔 舒格儿","linking":[{"text":"add a","rule":"/d/ 与弱读 /ə/ 连读"}]}]},{"scene":"做柠檬茶","dialogue":[{"speaker":"A","english":"Would you like lemon tea?","chinese":"你想喝柠檬茶吗？","phonetic":"/wʊdʒə laɪk ˈlɛmən tiː/","pronunciationHint":"乌居 莱克 莱门 提","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, that sounds nice.","chinese":"好啊，听起来不错。","phonetic":"/jɛs ðæt saʊndz naɪs/","pronunciationHint":"耶斯，泽特 桑兹 奈斯","linking":[]}]}]},{"word":"cherry","phonetic":"/ˈtʃɛri/","meaning":"樱桃","partOfSpeech":"noun","pronunciationHint":"切-瑞","frequencyLevel":"high","image":"fruits/cherry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃樱桃","dialogue":[{"speaker":"A","english":"Would you like some cherries?","chinese":"你想吃点樱桃吗？","phonetic":"/wʊdʒə laɪk səm ˈtʃɛriz/","pronunciationHint":"乌居 莱克 瑟姆 切瑞兹","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, they're my favorite.","chinese":"好啊，樱桃是我的最爱。","phonetic":"/jɛs ðɛr maɪ ˈfeɪvərɪt/","pronunciationHint":"耶斯，泽尔 麦 费沃瑞特","linking":[]}]},{"scene":"清洗樱桃","dialogue":[{"speaker":"A","english":"Don't forget to wash the cherries.","chinese":"别忘了洗樱桃。","phonetic":"/doʊnt fərˈɡɛt tə wɑʃ ðə ˈtʃɛriz/","pronunciationHint":"东特 佛盖特 特 沃什 泽 切瑞兹","linking":[{"text":"forget to","rule":"to 弱读为 /tə/，与前后词连贯衔接"}]},{"speaker":"B","english":"I already washed them.","chinese":"我已经洗过了。","phonetic":"/aɪ ɔlˈrɛdi wɑʃt ðəm/","pronunciationHint":"爱 奥尔瑞迪 沃什特 泽姆","linking":[]}]},{"scene":"樱桃做甜点","dialogue":[{"speaker":"A","english":"These cherries would look great on the cake.","chinese":"这些樱桃放在蛋糕上会很好看。","phonetic":"/ðiz ˈtʃɛriz wʊd lʊk ɡreɪt ɑn ðə keɪk/","pronunciationHint":"迪兹 切瑞兹，伍德 鲁克 格瑞特 昂 泽 凯克","linking":[]},{"speaker":"B","english":"Let's save a few for later.","chinese":"我们留几个等会儿吃吧。","phonetic":"/lɛts seɪv ə fju fər ˈleɪtər/","pronunciationHint":"莱茨 塞伊夫 呃 菲尤 佛 雷特儿","linking":[{"text":"save a","rule":"词尾 /v/ 与弱读 /ə/ 连读"}]}]}]},{"word":"blueberry","phonetic":"/ˈbluːˌbɛri/","meaning":"蓝莓","partOfSpeech":"noun","pronunciationHint":"布鲁-贝瑞","frequencyLevel":"medium","image":"fruits/blueberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃蓝莓","dialogue":[{"speaker":"A","english":"Would you like some blueberries?","chinese":"你想吃点蓝莓吗？","phonetic":"/wʊdʒə laɪk səm ˈbluːˌbɛriz/","pronunciationHint":"乌居 莱克 瑟姆 布鲁贝瑞兹","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure. They're really sweet.","chinese":"好啊。它们真的很甜。","phonetic":"/ʃʊr ðɛr ˈrɪli swiːt/","pronunciationHint":"舒尔，泽尔 瑞利 斯威特","linking":[]}]},{"scene":"做蓝莓酸奶","dialogue":[{"speaker":"A","english":"Can I add blueberries to my yogurt?","chinese":"我可以在酸奶里加点蓝莓吗？","phonetic":"/kən aɪ æd ˈbluːˌbɛriz tə maɪ ˈjoʊɡərt/","pronunciationHint":"肯 爱 艾德 布鲁贝瑞兹 特 麦 优格特","linking":[{"text":"add blueberries","rule":"/d/ 与后面的 /b/ 自然衔接"}]},{"speaker":"B","english":"Of course. That sounds delicious.","chinese":"当然。听起来很好吃。","phonetic":"/əv kɔrs ðæt saʊndz dɪˈlɪʃəs/","pronunciationHint":"呃夫 科尔斯，泽特 桑兹 迪利舍斯","linking":[]}]},{"scene":"购买蓝莓","dialogue":[{"speaker":"A","english":"How much is a box of blueberries?","chinese":"一盒蓝莓多少钱？","phonetic":"/haʊ mʌtʃ ɪz ə bɑks əv ˈbluːˌbɛriz/","pronunciationHint":"豪 马奇 伊兹 呃 巴克斯 呃夫 布鲁贝瑞兹","linking":[{"text":"box of","rule":"词尾 /s/ 与弱读 /əv/ 连贯衔接"}]},{"speaker":"B","english":"It's five dollars.","chinese":"五美元。","phonetic":"/ɪts faɪv ˈdɑlərz/","pronunciationHint":"伊茨 法伊夫 达勒兹","linking":[]}]}]},{"word":"raspberry","phonetic":"/ˈræzˌbɛri/","meaning":"覆盆子；树莓","partOfSpeech":"noun","pronunciationHint":"瑞兹-贝瑞","frequencyLevel":"medium","image":"fruits/raspberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"品尝覆盆子","dialogue":[{"speaker":"A","english":"Have you tried raspberries before?","chinese":"你以前吃过覆盆子吗？","phonetic":"/hæv jə traɪd ˈræzˌbɛriz bɪˈfɔr/","pronunciationHint":"海夫耶 赖德 瑞兹贝瑞兹 比佛","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Yes, they're a little sour.","chinese":"吃过，它们有一点酸。","phonetic":"/jɛs ðɛr ə ˈlɪtəl ˈsaʊər/","pronunciationHint":"耶斯，泽尔 呃 利特尔 萨沃","linking":[]}]},{"scene":"制作果酱","dialogue":[{"speaker":"A","english":"Let's make raspberry jam.","chinese":"我们做覆盆子果酱吧。","phonetic":"/lɛts meɪk ˈræzˌbɛri dʒæm/","pronunciationHint":"莱茨 梅克 瑞兹贝瑞 贾姆","linking":[]},{"speaker":"B","english":"Great. We need some sugar.","chinese":"好啊。我们需要一些糖。","phonetic":"/ɡreɪt wi niːd səm ˈʃʊɡər/","pronunciationHint":"格瑞特，威 尼德 瑟姆 舒格儿","linking":[]}]},{"scene":"选择酸奶口味","dialogue":[{"speaker":"A","english":"Do you want raspberry or strawberry yogurt?","chinese":"你想要覆盆子味还是草莓味酸奶？","phonetic":"/də jə wɑnt ˈræzˌbɛri ɔr ˈstrɔˌbɛri ˈjoʊɡərt/","pronunciationHint":"德耶 旺特 瑞兹贝瑞 奥尔 斯抓贝瑞 优格特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"I'll take raspberry.","chinese":"我要覆盆子味的。","phonetic":"/aɪl teɪk ˈræzˌbɛri/","pronunciationHint":"爱尔 忒克 瑞兹贝瑞","linking":[]}]}]},{"word":"kiwi","phonetic":"/ˈkiːwi/","meaning":"猕猴桃；奇异果","partOfSpeech":"noun","pronunciationHint":"ki-威","frequencyLevel":"medium","image":"fruits/kiwi.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃猕猴桃","dialogue":[{"speaker":"A","english":"Do you like kiwi?","chinese":"你喜欢吃猕猴桃吗？","phonetic":"/də jə laɪk ˈkiːwi/","pronunciationHint":"德耶 莱克 ki威","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Yes, it's sweet and a little sour.","chinese":"喜欢，它又甜又有一点酸。","phonetic":"/jɛs ɪts swiːt ən ə ˈlɪtəl ˈsaʊər/","pronunciationHint":"耶斯，伊茨 斯威特 恩 呃 利特尔 萨沃","linking":[{"text":"sweet and","rule":"and 弱读为 /ən/"}]}]},{"scene":"切猕猴桃","dialogue":[{"speaker":"A","english":"Should I peel the kiwi?","chinese":"我需要给猕猴桃削皮吗？","phonetic":"/ʃʊd aɪ piːl ðə ˈkiːwi/","pronunciationHint":"舒德 爱 皮尔 泽 ki威","linking":[]},{"speaker":"B","english":"Yes, then cut it in half.","chinese":"需要，然后把它切成两半。","phonetic":"/jɛs ðɛn kʌt ɪt ɪn hæf/","pronunciationHint":"耶斯，泽恩 卡特 伊特 因 海夫","linking":[{"text":"cut it","rule":"美式口语中 /t/ 在两个元音之间常发生闪音化，接近 /ɾ/"}]}]},{"scene":"购买猕猴桃","dialogue":[{"speaker":"A","english":"Are these kiwis ripe?","chinese":"这些猕猴桃熟了吗？","phonetic":"/ɑr ðiz ˈkiːwiz raɪp/","pronunciationHint":"阿尔 迪兹 ki威兹 赖普","linking":[]},{"speaker":"B","english":"They'll be ready tomorrow.","chinese":"它们明天就可以吃了。","phonetic":"/ðeɪl bi ˈrɛdi təˈmɑroʊ/","pronunciationHint":"贼尔 比 瑞迪 特马柔","linking":[]}]}]},{"word":"papaya","phonetic":"/pəˈpaɪə/","meaning":"木瓜","partOfSpeech":"noun","pronunciationHint":"坡-派-厄","frequencyLevel":"medium","image":"fruits/papaya.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"早餐吃木瓜","dialogue":[{"speaker":"A","english":"Would you like some papaya?","chinese":"你想吃点木瓜吗？","phonetic":"/wʊdʒə laɪk səm pəˈpaɪə/","pronunciationHint":"乌居 莱克 瑟姆 坡派厄","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, it's one of my favorites.","chinese":"好啊，这是我最喜欢的水果之一。","phonetic":"/jɛs ɪts wʌn əv maɪ ˈfeɪvərɪts/","pronunciationHint":"耶斯，伊茨 万 呃夫 麦 费沃瑞茨","linking":[]}]},{"scene":"切木瓜","dialogue":[{"speaker":"A","english":"Can you cut the papaya for me?","chinese":"你能帮我把木瓜切开吗？","phonetic":"/kən jə kʌt ðə pəˈpaɪə fər mi/","pronunciationHint":"肯耶 卡特 泽 坡派厄 佛 米","linking":[{"text":"can you","rule":"can 弱读，常接近 /kən jə/"}]},{"speaker":"B","english":"Sure. I'll remove the seeds.","chinese":"当然。我来把籽去掉。","phonetic":"/ʃʊr aɪl rɪˈmuːv ðə siːdz/","pronunciationHint":"舒尔，爱尔 瑞穆夫 泽 西兹","linking":[]}]},{"scene":"木瓜是否成熟","dialogue":[{"speaker":"A","english":"Is this papaya ripe yet?","chinese":"这个木瓜熟了吗？","phonetic":"/ɪz ðɪs pəˈpaɪə raɪp jɛt/","pronunciationHint":"伊兹 迪斯 坡派厄 赖普 耶特","linking":[]},{"speaker":"B","english":"Yes, it's soft and sweet.","chinese":"熟了，又软又甜。","phonetic":"/jɛs ɪts sɔft ən swiːt/","pronunciationHint":"耶斯，伊茨 索夫特 恩 斯威特","linking":[{"text":"soft and","rule":"and 弱读为 /ən/"}]}]}]},{"word":"coconut","phonetic":"/ˈkoʊkəˌnʌt/","meaning":"椰子","partOfSpeech":"noun","pronunciationHint":"扣-可-纳特","frequencyLevel":"medium","image":"fruits/coconut.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"喝椰子水","dialogue":[{"speaker":"A","english":"Would you like some coconut water?","chinese":"你想喝点椰子水吗？","phonetic":"/wʊdʒə laɪk səm ˈkoʊkəˌnʌt ˈwɔtər/","pronunciationHint":"乌居 莱克 瑟姆 扣可纳特 沃特儿","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure. It's very refreshing.","chinese":"好啊，喝起来很清爽。","phonetic":"/ʃʊr ɪts ˈvɛri rɪˈfrɛʃɪŋ/","pronunciationHint":"舒尔，伊茨 维瑞 瑞弗瑞兴","linking":[]}]},{"scene":"打开椰子","dialogue":[{"speaker":"A","english":"How do we open this coconut?","chinese":"我们怎么打开这个椰子？","phonetic":"/haʊ də wi ˈoʊpən ðɪs ˈkoʊkəˌnʌt/","pronunciationHint":"豪 德 威 欧盆 迪斯 扣可纳特","linking":[{"text":"do we","rule":"do 在非重读位置常弱读为 /də/"}]},{"speaker":"B","english":"Let's ask someone to help.","chinese":"我们找个人帮忙吧。","phonetic":"/lɛts æsk ˈsʌmwʌn tə hɛlp/","pronunciationHint":"莱茨 艾斯克 萨姆万 特 海尔普","linking":[]}]},{"scene":"制作椰子甜点","dialogue":[{"speaker":"A","english":"Can we use coconut milk?","chinese":"我们可以用椰奶吗？","phonetic":"/kən wi juːz ˈkoʊkəˌnʌt mɪlk/","pronunciationHint":"肯 威 优兹 扣可纳特 米尔克","linking":[]},{"speaker":"B","english":"Yes, it'll taste great.","chinese":"可以，味道会很棒。","phonetic":"/jɛs ˈɪtəl teɪst ɡreɪt/","pronunciationHint":"耶斯，伊特尔 忒斯特 格瑞特","linking":[]}]}]},{"word":"avocado","phonetic":"/ˌævəˈkɑdoʊ/","meaning":"牛油果；鳄梨","partOfSpeech":"noun","pronunciationHint":"艾-沃-卡-豆","frequencyLevel":"medium","image":"fruits/avocado.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"做牛油果吐司","dialogue":[{"speaker":"A","english":"I want avocado toast for breakfast.","chinese":"我早餐想吃牛油果吐司。","phonetic":"/aɪ wɑnt ˌævəˈkɑdoʊ toʊst fər ˈbrɛkfəst/","pronunciationHint":"爱 旺特 艾沃卡豆 托斯特 佛 布瑞克弗斯特","linking":[]},{"speaker":"B","english":"I'll make some for you.","chinese":"我给你做一些。","phonetic":"/aɪl meɪk səm fər ju/","pronunciationHint":"爱尔 梅克 瑟姆 佛 优","linking":[]}]},{"scene":"挑选牛油果","dialogue":[{"speaker":"A","english":"Is this avocado ripe?","chinese":"这个牛油果熟了吗？","phonetic":"/ɪz ðɪs ˌævəˈkɑdoʊ raɪp/","pronunciationHint":"伊兹 迪斯 艾沃卡豆 赖普","linking":[]},{"speaker":"B","english":"It should be ready tomorrow.","chinese":"它明天应该就熟了。","phonetic":"/ɪt ʃʊd bi ˈrɛdi təˈmɑroʊ/","pronunciationHint":"伊特 舒德 比 瑞迪 特马柔","linking":[]}]},{"scene":"制作牛油果沙拉","dialogue":[{"speaker":"A","english":"Let's add avocado to the salad.","chinese":"我们往沙拉里加点牛油果吧。","phonetic":"/lɛts æd ˌævəˈkɑdoʊ tə ðə ˈsæləd/","pronunciationHint":"莱茨 艾德 艾沃卡豆 特 泽 萨勒德","linking":[]},{"speaker":"B","english":"Good idea. It tastes great.","chinese":"好主意，味道很棒。","phonetic":"/ɡʊd aɪˈdiə ɪt teɪsts ɡreɪt/","pronunciationHint":"古德 爱迪厄，伊特 忒斯茨 格瑞特","linking":[]}]}]},{"word":"grapefruit","phonetic":"/ˈɡreɪpˌfruːt/","meaning":"葡萄柚；西柚","partOfSpeech":"noun","pronunciationHint":"格瑞普-弗鲁特","frequencyLevel":"medium","image":"fruits/grapefruit.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"早餐吃西柚","dialogue":[{"speaker":"A","english":"Do you want half a grapefruit?","chinese":"你想吃半个西柚吗？","phonetic":"/də jə wɑnt hæf ə ˈɡreɪpˌfruːt/","pronunciationHint":"德耶 旺特 海夫 呃 格瑞普弗鲁特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"No, it's a little too bitter for me.","chinese":"不了，对我来说有点太苦了。","phonetic":"/noʊ ɪts ə ˈlɪtəl tu ˈbɪtər fər mi/","pronunciationHint":"诺，伊茨 呃 利特尔 图 比特儿 佛 米","linking":[]}]},{"scene":"购买西柚","dialogue":[{"speaker":"A","english":"How many grapefruits do we need?","chinese":"我们需要几个西柚？","phonetic":"/haʊ ˈmɛni ˈɡreɪpˌfruːts də wi niːd/","pronunciationHint":"豪 梅尼 格瑞普弗鲁茨 德 威 尼德","linking":[{"text":"do we","rule":"do 在非重读位置常弱读为 /də/"}]},{"speaker":"B","english":"Just two, please.","chinese":"两个就好，谢谢。","phonetic":"/dʒʌst tu pliːz/","pronunciationHint":"贾斯特 图 普利兹","linking":[]}]},{"scene":"制作西柚果汁","dialogue":[{"speaker":"A","english":"Can we make grapefruit juice?","chinese":"我们可以榨西柚汁吗？","phonetic":"/kən wi meɪk ˈɡreɪpˌfruːt dʒuːs/","pronunciationHint":"肯 威 梅克 格瑞普弗鲁特 朱斯","linking":[]},{"speaker":"B","english":"Sure. Let's add some honey.","chinese":"当然。我们加点蜂蜜吧。","phonetic":"/ʃʊr lɛts æd səm ˈhʌni/","pronunciationHint":"舒尔，莱茨 艾德 瑟姆 哈尼","linking":[]}]}]},{"word":"plum","phonetic":"/plʌm/","meaning":"李子；梅子","partOfSpeech":"noun","pronunciationHint":"普拉姆","frequencyLevel":"medium","image":"fruits/plum.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"分享李子","dialogue":[{"speaker":"A","english":"Would you like a plum?","chinese":"你想吃一个李子吗？","phonetic":"/wʊdʒə laɪk ə plʌm/","pronunciationHint":"乌居 莱克 呃 普拉姆","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, thank you.","chinese":"好啊，谢谢。","phonetic":"/jɛs θæŋk ju/","pronunciationHint":"耶斯，桑克 优","linking":[]}]},{"scene":"李子太酸","dialogue":[{"speaker":"A","english":"This plum tastes a little sour.","chinese":"这个李子吃起来有点酸。","phonetic":"/ðɪs plʌm teɪsts ə ˈlɪtəl ˈsaʊər/","pronunciationHint":"迪斯 普拉姆 忒斯茨 呃 利特尔 萨沃","linking":[]},{"speaker":"B","english":"Maybe it's not ripe yet.","chinese":"也许它还没熟。","phonetic":"/ˈmeɪbi ɪts nɑt raɪp jɛt/","pronunciationHint":"梅比，伊茨 纳特 赖普 耶特","linking":[]}]},{"scene":"做李子甜点","dialogue":[{"speaker":"A","english":"Can we bake a plum cake?","chinese":"我们可以烤一个李子蛋糕吗？","phonetic":"/kən wi beɪk ə plʌm keɪk/","pronunciationHint":"肯 威 贝克 呃 普拉姆 凯克","linking":[]},{"speaker":"B","english":"That sounds wonderful.","chinese":"听起来太棒了。","phonetic":"/ðæt saʊndz ˈwʌndərfəl/","pronunciationHint":"泽特 桑兹 旺德佛","linking":[]}]}]},{"word":"pomegranate","phonetic":"/ˈpɑmˌɡrænɪt/","meaning":"石榴","partOfSpeech":"noun","pronunciationHint":"帕姆-格瑞-尼特","frequencyLevel":"medium","image":"fruits/pomegranate.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"剥石榴","dialogue":[{"speaker":"A","english":"Do you know how to open a pomegranate?","chinese":"你知道怎么剥石榴吗？","phonetic":"/də jə noʊ haʊ tə ˈoʊpən ə ˈpɑmˌɡrænɪt/","pronunciationHint":"德耶 诺 豪 特 欧盆 呃 帕姆格瑞尼特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"how to","rule":"to 常弱读为 /tə/"}]},{"speaker":"B","english":"It's easier than you think.","chinese":"其实比你想象的简单。","phonetic":"/ɪts ˈiziər ðæn jə θɪŋk/","pronunciationHint":"伊茨 伊兹尔 泽恩耶 思英克","linking":[{"text":"than you","rule":"you 弱读，常接近 /jə/"}]}]},{"scene":"吃石榴籽","dialogue":[{"speaker":"A","english":"Can I put pomegranate seeds in the salad?","chinese":"我可以在沙拉里放石榴籽吗？","phonetic":"/kən aɪ pʊt ˈpɑmˌɡrænɪt siːdz ɪn ðə ˈsæləd/","pronunciationHint":"肯 爱 普特 帕姆格瑞尼特 西兹 因 泽 萨勒德","linking":[]},{"speaker":"B","english":"Absolutely. They'll add a nice crunch.","chinese":"当然可以。这样吃起来会更爽脆。","phonetic":"/ˌæbsəˈluːtli ðeɪl æd ə naɪs krʌntʃ/","pronunciationHint":"艾布瑟卢特利，贼尔 艾德 呃 奈斯 克朗奇","linking":[{"text":"add a","rule":"/d/ 与弱读 /ə/ 连读"}]}]},{"scene":"购买石榴","dialogue":[{"speaker":"A","english":"Are pomegranates in season now?","chinese":"现在是石榴的季节吗？","phonetic":"/ɑr ˈpɑmˌɡrænɪts ɪn ˈsiːzən naʊ/","pronunciationHint":"阿尔 帕姆格瑞尼茨 因 西怎 瑙","linking":[]},{"speaker":"B","english":"Yes, they're easy to find.","chinese":"是的，现在很容易买到。","phonetic":"/jɛs ðɛr ˈizi tə faɪnd/","pronunciationHint":"耶斯，泽尔 伊兹 特 法因德","linking":[{"text":"easy to","rule":"to 弱读为 /tə/"}]}]}]},{"word":"cantaloupe","phonetic":"/ˈkæntəˌloʊp/","meaning":"哈密瓜；网纹甜瓜","partOfSpeech":"noun","pronunciationHint":"肯-特-漏普","frequencyLevel":"medium","image":"fruits/cantaloupe.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃哈密瓜","dialogue":[{"speaker":"A","english":"This cantaloupe is so sweet.","chinese":"这个哈密瓜真甜。","phonetic":"/ðɪs ˈkæntəˌloʊp ɪz soʊ swiːt/","pronunciationHint":"迪斯 肯特漏普 伊兹 搜 斯威特","linking":[{"text":"cantaloupe is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"Yes, it's perfectly ripe.","chinese":"是啊，熟得刚刚好。","phonetic":"/jɛs ɪts ˈpɜrfɪktli raɪp/","pronunciationHint":"耶斯，伊茨 泼菲克特利 赖普","linking":[]}]},{"scene":"准备水果拼盘","dialogue":[{"speaker":"A","english":"Let's cut the cantaloupe into cubes.","chinese":"我们把哈密瓜切成小方块吧。","phonetic":"/lɛts kʌt ðə ˈkæntəˌloʊp ˈɪntu kuːbz/","pronunciationHint":"莱茨 卡特 泽 肯特漏普 因图 库布兹","linking":[]},{"speaker":"B","english":"Good idea. I'll get a plate.","chinese":"好主意。我去拿个盘子。","phonetic":"/ɡʊd aɪˈdiə aɪl ɡɛt ə pleɪt/","pronunciationHint":"古德 爱迪厄，爱尔 盖特 呃 普雷特","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"}]}]},{"scene":"购买哈密瓜","dialogue":[{"speaker":"A","english":"How can I tell if a cantaloupe is ripe?","chinese":"我怎么判断哈密瓜熟没熟？","phonetic":"/haʊ kən aɪ tɛl ɪf ə ˈkæntəˌloʊp ɪz raɪp/","pronunciationHint":"豪 肯 爱 特尔 伊夫 呃 肯特漏普 伊兹 赖普","linking":[{"text":"tell if","rule":"词尾 /l/ 与后面的元音自然衔接"}]},{"speaker":"B","english":"It should smell sweet.","chinese":"它闻起来应该有甜香味。","phonetic":"/ɪt ʃʊd smɛl swiːt/","pronunciationHint":"伊特 舒德 斯梅尔 斯威特","linking":[]}]}]},{"word":"dragon fruit","phonetic":"/ˈdræɡən ˌfruːt/","meaning":"火龙果","partOfSpeech":"noun","pronunciationHint":"抓-根 弗鲁特","frequencyLevel":"low","image":"fruits/dragon fruit.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"购买火龙果","dialogue":[{"speaker":"A","english":"Have you tried dragon fruit?","chinese":"你吃过火龙果吗？","phonetic":"/hæv jə traɪd ˈdræɡən ˌfruːt/","pronunciationHint":"海夫耶 赖德 抓根 弗鲁特","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Yes, it's mild and refreshing.","chinese":"吃过，味道清淡又清爽。","phonetic":"/jɛs ɪts maɪld ən rɪˈfrɛʃɪŋ/","pronunciationHint":"耶斯，伊茨 麦尔德 恩 瑞弗瑞兴","linking":[{"text":"mild and","rule":"and 弱读为 /ən/"}]}]},{"scene":"切火龙果","dialogue":[{"speaker":"A","english":"How do you cut a dragon fruit?","chinese":"火龙果应该怎么切？","phonetic":"/haʊ də jə kʌt ə ˈdræɡən ˌfruːt/","pronunciationHint":"豪 德耶 卡特 呃 抓根 弗鲁特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"cut a","rule":"词尾 /t/ 与弱读 /ə/ 连贯衔接"}]},{"speaker":"B","english":"Just cut it in half.","chinese":"直接把它切成两半就行。","phonetic":"/dʒʌst kʌt ɪt ɪn hæf/","pronunciationHint":"贾斯特 卡特 伊特 因 海夫","linking":[{"text":"cut it","rule":"美式口语中 /t/ 在两个元音之间常发生闪音化，接近 /ɾ/"}]}]},{"scene":"分享火龙果","dialogue":[{"speaker":"A","english":"Would you like a piece?","chinese":"你想尝一块吗？","phonetic":"/wʊdʒə laɪk ə piːs/","pronunciationHint":"乌居 莱克 呃 皮斯","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure, thank you.","chinese":"好啊，谢谢。","phonetic":"/ʃʊr θæŋk ju/","pronunciationHint":"舒尔，桑克 优","linking":[]}]}]},{"word":"passion fruit","phonetic":"/ˈpæʃən ˌfruːt/","meaning":"百香果；西番莲果","partOfSpeech":"noun","pronunciationHint":"派-神 弗鲁特","frequencyLevel":"low","image":"fruits/passion fruit.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"品尝百香果","dialogue":[{"speaker":"A","english":"This passion fruit smells amazing.","chinese":"这个百香果闻起来特别香。","phonetic":"/ðɪs ˈpæʃən ˌfruːt smɛlz əˈmeɪzɪŋ/","pronunciationHint":"迪斯 派神 弗鲁特 斯梅尔兹 呃梅兹英","linking":[]},{"speaker":"B","english":"Yes, but it's quite sour.","chinese":"是啊，不过它相当酸。","phonetic":"/jɛs bət ɪts kwaɪt ˈsaʊər/","pronunciationHint":"耶斯，波特 伊茨 快特 萨沃","linking":[]}]},{"scene":"制作百香果饮料","dialogue":[{"speaker":"A","english":"Can we make passion fruit juice?","chinese":"我们可以做百香果汁吗？","phonetic":"/kən wi meɪk ˈpæʃən ˌfruːt dʒuːs/","pronunciationHint":"肯 威 梅克 派神 弗鲁特 朱斯","linking":[]},{"speaker":"B","english":"Sure. Let's add some honey.","chinese":"当然。我们加点蜂蜜吧。","phonetic":"/ʃʊr lɛts æd səm ˈhʌni/","pronunciationHint":"舒尔，莱茨 艾德 瑟姆 哈尼","linking":[]}]},{"scene":"购买百香果","dialogue":[{"speaker":"A","english":"How many passion fruits do we need?","chinese":"我们需要多少个百香果？","phonetic":"/haʊ ˈmɛni ˈpæʃən ˌfruːts də wi niːd/","pronunciationHint":"豪 梅尼 派神 弗鲁茨 德 威 尼德","linking":[{"text":"do we","rule":"do 在非重读位置常弱读为 /də/"}]},{"speaker":"B","english":"Just three should be enough.","chinese":"三个应该就够了。","phonetic":"/dʒʌst θri ʃʊd bi ɪˈnʌf/","pronunciationHint":"贾斯特 思瑞 舒德 比 伊纳夫","linking":[]}]}]},{"word":"lychee","phonetic":"/ˈliːtʃi/","meaning":"荔枝","partOfSpeech":"noun","pronunciationHint":"利-奇","frequencyLevel":"low","image":"fruits/lychee.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"分享荔枝","dialogue":[{"speaker":"A","english":"Would you like some lychees?","chinese":"你想吃点荔枝吗？","phonetic":"/wʊdʒə laɪk səm ˈliːtʃiz/","pronunciationHint":"乌居 莱克 瑟姆 利奇兹","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, they're so juicy.","chinese":"好啊，荔枝汁水真多。","phonetic":"/jɛs ðɛr soʊ ˈdʒuːsi/","pronunciationHint":"耶斯，泽尔 搜 朱西","linking":[]}]},{"scene":"剥荔枝","dialogue":[{"speaker":"A","english":"Do you know how to peel a lychee?","chinese":"你知道怎么剥荔枝吗？","phonetic":"/də jə noʊ haʊ tə piːl ə ˈliːtʃi/","pronunciationHint":"德耶 诺 豪 特 皮尔 呃 利奇","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"how to","rule":"to 常弱读为 /tə/"}]},{"speaker":"B","english":"It's easy. Just remove the skin.","chinese":"很简单，把外皮剥掉就行。","phonetic":"/ɪts ˈizi dʒʌst rɪˈmuːv ðə skɪn/","pronunciationHint":"伊茨 伊兹，贾斯特 瑞穆夫 泽 斯金","linking":[]}]},{"scene":"询问荔枝季节","dialogue":[{"speaker":"A","english":"Are lychees in season now?","chinese":"现在是荔枝的季节吗？","phonetic":"/ɑr ˈliːtʃiz ɪn ˈsiːzən naʊ/","pronunciationHint":"阿尔 利奇兹 因 西怎 瑙","linking":[]},{"speaker":"B","english":"Yes, they're available at the market.","chinese":"是的，市场里可以买到。","phonetic":"/jɛs ðɛr əˈveɪləbəl æt ðə ˈmɑrkɪt/","pronunciationHint":"耶斯，泽尔 呃维勒伯尔 艾特 泽 马尔基特","linking":[]}]}]},{"word":"longan","phonetic":"/ˈlɔŋɡən/","meaning":"龙眼；桂圆","partOfSpeech":"noun","pronunciationHint":"朗-根","frequencyLevel":"low","image":"fruits/longan.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"介绍龙眼","dialogue":[{"speaker":"A","english":"Have you ever eaten longan?","chinese":"你吃过龙眼吗？","phonetic":"/hæv jə ˈɛvər ˈiːtən ˈlɔŋɡən/","pronunciationHint":"海夫耶 艾沃 伊腾 朗根","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"No, what does it taste like?","chinese":"没有，它是什么味道？","phonetic":"/noʊ wʌt dəz ɪt teɪst laɪk/","pronunciationHint":"诺，沃特 德兹 伊特 忒斯特 莱克","linking":[]}]},{"scene":"吃龙眼","dialogue":[{"speaker":"A","english":"Longan is sweet and juicy.","chinese":"龙眼又甜又多汁。","phonetic":"/ˈlɔŋɡən ɪz swiːt ən ˈdʒuːsi/","pronunciationHint":"朗根 伊兹 斯威特 恩 朱西","linking":[{"text":"sweet and","rule":"and 弱读为 /ən/"}]},{"speaker":"B","english":"That sounds really good.","chinese":"听起来真的很好吃。","phonetic":"/ðæt saʊndz ˈrɪli ɡʊd/","pronunciationHint":"泽特 桑兹 瑞利 古德","linking":[]}]},{"scene":"购买龙眼","dialogue":[{"speaker":"A","english":"Let's get a bag of longan.","chinese":"我们买一袋龙眼吧。","phonetic":"/lɛts ɡɛt ə bæɡ əv ˈlɔŋɡən/","pronunciationHint":"莱茨 盖特 呃 贝格 呃夫 朗根","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"},{"text":"bag of","rule":"词尾 /ɡ/ 与弱读 /əv/ 连贯衔接"}]},{"speaker":"B","english":"Good idea. They're in season.","chinese":"好主意。现在正当季。","phonetic":"/ɡʊd aɪˈdiə ðɛr ɪn ˈsiːzən/","pronunciationHint":"古德 爱迪厄，泽尔 因 西怎","linking":[]}]}]},{"word":"guava","phonetic":"/ˈɡwɑvə/","meaning":"番石榴；芭乐","partOfSpeech":"noun","pronunciationHint":"瓜-沃","frequencyLevel":"low","image":"fruits/guava.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"第一次吃番石榴","dialogue":[{"speaker":"A","english":"Have you tried guava before?","chinese":"你以前吃过番石榴吗？","phonetic":"/hæv jə traɪd ˈɡwɑvə bɪˈfɔr/","pronunciationHint":"海夫耶 赖德 瓜沃 比佛","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Yes, it has a unique flavor.","chinese":"吃过，它有一种独特的味道。","phonetic":"/jɛs ɪt hæz ə juˈniːk ˈfleɪvər/","pronunciationHint":"耶斯，伊特 海兹 呃 优尼克 弗雷沃","linking":[{"text":"has a","rule":"词尾 /z/ 与弱读 /ə/ 连读"}]}]},{"scene":"制作番石榴果汁","dialogue":[{"speaker":"A","english":"Can we make guava juice?","chinese":"我们可以做番石榴汁吗？","phonetic":"/kən wi meɪk ˈɡwɑvə dʒuːs/","pronunciationHint":"肯 威 梅克 瓜沃 朱斯","linking":[]},{"speaker":"B","english":"Sure. Let's add some ice.","chinese":"当然。我们加点冰吧。","phonetic":"/ʃʊr lɛts æd səm aɪs/","pronunciationHint":"舒尔，莱茨 艾德 瑟姆 艾斯","linking":[{"text":"some ice","rule":"词尾 /m/ 与后面的元音连贯衔接"}]}]},{"scene":"购买番石榴","dialogue":[{"speaker":"A","english":"Are these guavas ripe?","chinese":"这些番石榴熟了吗？","phonetic":"/ɑr ðiz ˈɡwɑvəz raɪp/","pronunciationHint":"阿尔 迪兹 瓜沃兹 赖普","linking":[]},{"speaker":"B","english":"Yes, you can eat them now.","chinese":"熟了，现在就可以吃。","phonetic":"/jɛs jə kən iːt ðəm naʊ/","pronunciationHint":"耶斯，耶 肯 伊特 泽姆 瑙","linking":[{"text":"you can","rule":"you 与弱读 can 连贯衔接"}]}]}]},{"word":"fig","phonetic":"/fɪɡ/","meaning":"无花果","partOfSpeech":"noun","pronunciationHint":"费格","frequencyLevel":"low","image":"fruits/fig.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"尝试无花果","dialogue":[{"speaker":"A","english":"Have you ever tried a fresh fig?","chinese":"你吃过新鲜的无花果吗？","phonetic":"/hæv jə ˈɛvər traɪd ə frɛʃ fɪɡ/","pronunciationHint":"海夫耶 艾沃 赖德 呃 弗瑞什 费格","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"},{"text":"tried a","rule":"词尾 /d/ 与弱读 /ə/ 连贯衔接"}]},{"speaker":"B","english":"No, what does it taste like?","chinese":"没有，它是什么味道？","phonetic":"/noʊ wʌt dəz ɪt teɪst laɪk/","pronunciationHint":"诺，沃特 德兹 伊特 忒斯特 莱克","linking":[]}]},{"scene":"吃无花果","dialogue":[{"speaker":"A","english":"Figs are naturally very sweet.","chinese":"无花果天然就很甜。","phonetic":"/fɪɡz ɑr ˈnætʃərəli ˈvɛri swiːt/","pronunciationHint":"费格兹 阿尔 奈彻若利 维瑞 斯威特","linking":[]},{"speaker":"B","english":"I think I'll try one.","chinese":"我想尝一个。","phonetic":"/aɪ θɪŋk aɪl traɪ wʌn/","pronunciationHint":"爱 思英克 爱尔 赖 万","linking":[]}]},{"scene":"购买无花果","dialogue":[{"speaker":"A","english":"Do you sell dried figs here?","chinese":"你们这里卖无花果干吗？","phonetic":"/də jə sɛl draɪd fɪɡz hɪr/","pronunciationHint":"德耶 塞尔 德赖德 费格兹 希尔","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Yes, they're right over there.","chinese":"有，就在那边。","phonetic":"/jɛs ðɛr raɪt ˈoʊvər ðɛr/","pronunciationHint":"耶斯，泽尔 赖特 欧沃 泽尔","linking":[]}]}]},{"word":"apricot","phonetic":"/ˈæprɪˌkɑt/","meaning":"杏子；杏","partOfSpeech":"noun","pronunciationHint":"艾普-瑞-卡特","frequencyLevel":"low","image":"fruits/apricot.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"购买杏子","dialogue":[{"speaker":"A","english":"Are these apricots fresh?","chinese":"这些杏子新鲜吗？","phonetic":"/ɑr ðiz ˈæprɪˌkɑts frɛʃ/","pronunciationHint":"阿尔 迪兹 艾普瑞卡茨 弗瑞什","linking":[]},{"speaker":"B","english":"Yes, they were picked yesterday.","chinese":"是的，它们是昨天采摘的。","phonetic":"/jɛs ðeɪ wər pɪkt ˈjɛstərdeɪ/","pronunciationHint":"耶斯，贼 沃尔 皮克特 耶斯特戴","linking":[]}]},{"scene":"品尝杏子","dialogue":[{"speaker":"A","english":"This apricot is a little tart.","chinese":"这个杏子有一点酸。","phonetic":"/ðɪs ˈæprɪˌkɑt ɪz ə ˈlɪtəl tɑrt/","pronunciationHint":"迪斯 艾普瑞卡特 伊兹 呃 利特尔 塔特","linking":[{"text":"apricot is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"Try a sweeter one.","chinese":"试试一个更甜的。","phonetic":"/traɪ ə ˈswiːtər wʌn/","pronunciationHint":"赖 呃 斯威特儿 万","linking":[{"text":"try a","rule":"词尾元音与弱读 /ə/ 自然衔接"}]}]},{"scene":"制作杏子果酱","dialogue":[{"speaker":"A","english":"Can we make apricot jam?","chinese":"我们可以做杏子果酱吗？","phonetic":"/kən wi meɪk ˈæprɪˌkɑt dʒæm/","pronunciationHint":"肯 威 梅克 艾普瑞卡特 贾姆","linking":[]},{"speaker":"B","english":"Yes, we just need some sugar.","chinese":"可以，我们只需要一些糖。","phonetic":"/jɛs wi dʒʌst niːd səm ˈʃʊɡər/","pronunciationHint":"耶斯，威 贾斯特 尼德 瑟姆 舒格儿","linking":[]}]}]},{"word":"cranberry","phonetic":"/ˈkrænˌbɛri/","meaning":"蔓越莓","partOfSpeech":"noun","pronunciationHint":"克瑞恩-贝瑞","frequencyLevel":"low","image":"fruits/cranberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"喝蔓越莓汁","dialogue":[{"speaker":"A","english":"Would you like some cranberry juice?","chinese":"你想喝点蔓越莓汁吗？","phonetic":"/wʊdʒə laɪk səm ˈkrænˌbɛri dʒuːs/","pronunciationHint":"乌居 莱克 瑟姆 克瑞恩贝瑞 朱斯","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure, but please add some water.","chinese":"好啊，不过请加点水。","phonetic":"/ʃʊr bət pliːz æd səm ˈwɔtər/","pronunciationHint":"舒尔，波特 普利兹 艾德 瑟姆 沃特儿","linking":[]}]},{"scene":"制作蔓越莓酱","dialogue":[{"speaker":"A","english":"Can we use cranberries for the sauce?","chinese":"我们可以用蔓越莓做酱汁吗？","phonetic":"/kən wi juːz ˈkrænˌbɛriz fər ðə sɔs/","pronunciationHint":"肯 威 优兹 克瑞恩贝瑞兹 佛 泽 索斯","linking":[]},{"speaker":"B","english":"Yes, they'll give it a nice flavor.","chinese":"可以，它们会让酱汁味道更好。","phonetic":"/jɛs ðeɪl ɡɪv ɪt ə naɪs ˈfleɪvər/","pronunciationHint":"耶斯，贼尔 吉夫 伊特 呃 奈斯 弗雷沃","linking":[{"text":"give it","rule":"词尾 /v/ 与后面的元音连贯衔接"}]}]},{"scene":"购买蔓越莓","dialogue":[{"speaker":"A","english":"Are cranberries very sour?","chinese":"蔓越莓很酸吗？","phonetic":"/ɑr ˈkrænˌbɛriz ˈvɛri ˈsaʊər/","pronunciationHint":"阿尔 克瑞恩贝瑞兹 维瑞 萨沃","linking":[]},{"speaker":"B","english":"Yes, they're often used in juice.","chinese":"是的，它们经常被用来制作果汁。","phonetic":"/jɛs ðɛr ˈɔfən juːzd ɪn dʒuːs/","pronunciationHint":"耶斯，泽尔 奥芬 优兹德 因 朱斯","linking":[]}]}]}]`),Bm=JSON.parse(`[{"word":"potato","phonetic":"/pəˈteɪtoʊ/","meaning":"土豆；马铃薯","partOfSpeech":"noun","pronunciationHint":"破-TAY-偷","frequencyLevel":"high","image":"vegetables/potato.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"在餐厅点餐","dialogue":[{"speaker":"A","english":"Would you like some potatoes?","chinese":"你想吃一些土豆吗？","phonetic":"/wʊdʒə laɪk səm pəˈteɪtoʊz/","pronunciationHint":"乌居 莱克 瑟姆 破-TAY-偷兹","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，听起来接近 /dʒ/"}]},{"speaker":"B","english":"Sure, I'd love some.","chinese":"当然，我很想吃一些。","phonetic":"/ʃʊr aɪd lʌv səm/","pronunciationHint":"舒尔，爱德 拉夫 瑟姆","linking":[]}]},{"scene":"在家做饭","dialogue":[{"speaker":"A","english":"Can you peel the potatoes?","chinese":"你能把土豆削皮吗？","phonetic":"/kən jə piːl ðə pəˈteɪtoʊz/","pronunciationHint":"肯耶 皮尔 泽 破-TAY-偷兹","linking":[{"text":"Can you","rule":"can 弱读为 /kən/，与 you 自然衔接"}]},{"speaker":"B","english":"Sure, I'll do it now.","chinese":"当然，我现在就做。","phonetic":"/ʃʊr aɪl du ɪt naʊ/","pronunciationHint":"舒尔，艾尔 杜 伊特 闹","linking":[]}]},{"scene":"去超市购物","dialogue":[{"speaker":"A","english":"We need more potatoes.","chinese":"我们需要再买些土豆。","phonetic":"/wi niːd mɔr pəˈteɪtoʊz/","pronunciationHint":"威 尼德 莫尔 破-TAY-偷兹","linking":[]},{"speaker":"B","english":"I'll get a bag.","chinese":"我去拿一袋。","phonetic":"/aɪl ɡɛt ə bæɡ/","pronunciationHint":"艾尔 盖特呃 拜格","linking":[{"text":"get a","rule":"末尾 /t/ 与弱读的 a 自然衔接"}]}]}]},{"word":"tomato","phonetic":"/təˈmeɪtoʊ/","meaning":"西红柿；番茄","partOfSpeech":"noun","pronunciationHint":"特-MAY-偷","frequencyLevel":"high","image":"vegetables/tomato.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备沙拉","dialogue":[{"speaker":"A","english":"Can you cut the tomatoes?","chinese":"你能把西红柿切一下吗？","phonetic":"/kən jə kʌt ðə təˈmeɪtoʊz/","pronunciationHint":"肯耶 卡特 泽 特-MAY-偷兹","linking":[{"text":"Can you","rule":"can 弱读为 /kən/，与 you 连贯衔接"}]},{"speaker":"B","english":"Sure, I'll cut them.","chinese":"当然，我来切。","phonetic":"/ʃʊr aɪl kʌt ðəm/","pronunciationHint":"舒尔，艾尔 卡特 泽姆","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Are these tomatoes fresh?","chinese":"这些西红柿新鲜吗？","phonetic":"/ər ðiz təˈmeɪtoʊz frɛʃ/","pronunciationHint":"儿 迪兹 特-MAY-偷兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they look great.","chinese":"是的，它们看起来很好。","phonetic":"/jɛs ðeɪ lʊk ɡreɪt/","pronunciationHint":"耶斯，贼 鲁克 格瑞特","linking":[]}]},{"scene":"做三明治","dialogue":[{"speaker":"A","english":"I'd like a tomato sandwich.","chinese":"我想要一个番茄三明治。","phonetic":"/aɪd laɪk ə təˈmeɪtoʊ ˈsænwɪtʃ/","pronunciationHint":"爱德 莱克 呃 特-MAY-偷 三明威奇","linking":[{"text":"like a","rule":"/k/ 与弱读的 a 自然衔接"}]},{"speaker":"B","english":"I'll make one for you.","chinese":"我给你做一个。","phonetic":"/aɪl meɪk wʌn fər ju/","pronunciationHint":"艾尔 梅克 万 佛儿 优","linking":[]}]}]},{"word":"carrot","phonetic":"/ˈkærət/","meaning":"胡萝卜","partOfSpeech":"noun","pronunciationHint":"开-热特","frequencyLevel":"high","image":"vegetables/carrot.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Please wash the carrots.","chinese":"请把胡萝卜洗一下。","phonetic":"/pliːz wɑʃ ðə ˈkærəts/","pronunciationHint":"普利兹 瓦什 泽 开-热茨","linking":[]},{"speaker":"B","english":"Okay, I'll do that.","chinese":"好的，我来洗。","phonetic":"/oʊˈkeɪ aɪl du ðæt/","pronunciationHint":"欧-KAY，艾尔 杜 贼特","linking":[]}]},{"scene":"给孩子准备零食","dialogue":[{"speaker":"A","english":"Do you want a carrot?","chinese":"你想吃一根胡萝卜吗？","phonetic":"/də jə wɑnt ə ˈkærət/","pronunciationHint":"德耶 旺特 呃 开-热特","linking":[{"text":"Do you","rule":"快速口语中 do you 常自然连读"}]},{"speaker":"B","english":"Yes, I like carrots.","chinese":"想，我喜欢胡萝卜。","phonetic":"/jɛs aɪ laɪk ˈkærəts/","pronunciationHint":"耶斯，爱 莱克 开-热茨","linking":[]}]},{"scene":"做蔬菜汤","dialogue":[{"speaker":"A","english":"Add some carrots to the soup.","chinese":"往汤里加一些胡萝卜。","phonetic":"/æd səm ˈkærəts tə ðə suːp/","pronunciationHint":"艾德 瑟姆 开-热茨 特 泽 苏普","linking":[]},{"speaker":"B","english":"That sounds delicious.","chinese":"听起来很好吃。","phonetic":"/ðæt saʊndz dɪˈlɪʃəs/","pronunciationHint":"贼特 骚恩兹 迪-LISH-厄斯","linking":[]}]}]},{"word":"onion","phonetic":"/ˈʌnjən/","meaning":"洋葱","partOfSpeech":"noun","pronunciationHint":"安-年","frequencyLevel":"high","image":"vegetables/onion.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"切洋葱","dialogue":[{"speaker":"A","english":"Can you chop the onion?","chinese":"你能把洋葱切碎吗？","phonetic":"/kən jə tʃɑp ði ˈʌnjən/","pronunciationHint":"肯耶 恰普 迪 安-年","linking":[{"text":"Can you","rule":"can 弱读后与 you 自然衔接"}]},{"speaker":"B","english":"Sure, but it makes me cry.","chinese":"当然，不过它会让我流眼泪。","phonetic":"/ʃʊr bət ɪt meɪks mi kraɪ/","pronunciationHint":"舒尔，巴特 伊特 梅克斯 米 克赖","linking":[]}]},{"scene":"做汉堡","dialogue":[{"speaker":"A","english":"Would you like onions on your burger?","chinese":"你的汉堡要加洋葱吗？","phonetic":"/wʊdʒə laɪk ˈʌnjənz ɑn jər ˈbɜrɡər/","pronunciationHint":"乌居 莱克 安-年兹 昂 耶儿 伯格儿","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"No onions, please.","chinese":"请不要加洋葱。","phonetic":"/noʊ ˈʌnjənz pliːz/","pronunciationHint":"诺 安-年兹 普利兹","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"We need two onions.","chinese":"我们需要两个洋葱。","phonetic":"/wi niːd tu ˈʌnjənz/","pronunciationHint":"威 尼德 图 安-年兹","linking":[]},{"speaker":"B","english":"I'll put them on the list.","chinese":"我把它们写进清单。","phonetic":"/aɪl pʊt ðəm ɑn ðə lɪst/","pronunciationHint":"艾尔 普特 泽姆 昂 泽 利斯特","linking":[]}]}]},{"word":"cucumber","phonetic":"/ˈkjuːkʌmbər/","meaning":"黄瓜","partOfSpeech":"noun","pronunciationHint":"Q-康-伯","frequencyLevel":"high","image":"vegetables/cucumber.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做沙拉","dialogue":[{"speaker":"A","english":"Do we have a cucumber?","chinese":"我们有黄瓜吗？","phonetic":"/də wi hæv ə ˈkjuːkʌmbər/","pronunciationHint":"德威 哈夫 呃 Q-康-伯","linking":[]},{"speaker":"B","english":"Yes, it's in the fridge.","chinese":"有，在冰箱里。","phonetic":"/jɛs ɪts ɪn ðə frɪdʒ/","pronunciationHint":"耶斯，伊茨 因 泽 弗瑞吉","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Can I have cucumber salad?","chinese":"我可以要一份黄瓜沙拉吗？","phonetic":"/kən aɪ hæv ˈkjuːkʌmbər ˈsæləd/","pronunciationHint":"肯 爱 哈夫 Q-康-伯 萨-勒德","linking":[]},{"speaker":"B","english":"Of course.","chinese":"当然可以。","phonetic":"/əv kɔrs/","pronunciationHint":"呃夫 科尔斯","linking":[]}]},{"scene":"准备午餐","dialogue":[{"speaker":"A","english":"Slice the cucumber thinly.","chinese":"把黄瓜切成薄片。","phonetic":"/slaɪs ðə ˈkjuːkʌmbər ˈθɪnli/","pronunciationHint":"斯莱斯 泽 Q-康-伯 思因-利","linking":[]},{"speaker":"B","english":"Okay, just a minute.","chinese":"好的，等一下。","phonetic":"/oʊˈkeɪ dʒʌst ə ˈmɪnɪt/","pronunciationHint":"欧-KAY，贾斯特 呃 米-尼特","linking":[{"text":"just a","rule":"词尾 /t/ 与弱读的 a 连贯衔接"}]}]}]},{"word":"cabbage","phonetic":"/ˈkæbɪdʒ/","meaning":"卷心菜；甘蓝","partOfSpeech":"noun","pronunciationHint":"开-比吉","frequencyLevel":"high","image":"vegetables/cabbage.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"We need some cabbage.","chinese":"我们需要一些卷心菜。","phonetic":"/wi niːd səm ˈkæbɪdʒ/","pronunciationHint":"威 尼德 瑟姆 开-比吉","linking":[]},{"speaker":"B","english":"I'll buy it today.","chinese":"我今天去买。","phonetic":"/aɪl baɪ ɪt təˈdeɪ/","pronunciationHint":"艾尔 拜 伊特 特-DAY","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"How long should I cook the cabbage?","chinese":"卷心菜应该炒多久？","phonetic":"/haʊ lɔŋ ʃəd aɪ kʊk ðə ˈkæbɪdʒ/","pronunciationHint":"豪 隆 许德 爱 库克 泽 开-比吉","linking":[]},{"speaker":"B","english":"Just a few minutes.","chinese":"几分钟就可以。","phonetic":"/dʒʌst ə fju ˈmɪnɪts/","pronunciationHint":"贾斯特 呃 菲尤 米-尼茨","linking":[{"text":"just a","rule":"词尾 /t/ 与弱读的 a 自然衔接"}]}]},{"scene":"讨论饮食","dialogue":[{"speaker":"A","english":"Do you eat cabbage often?","chinese":"你经常吃卷心菜吗？","phonetic":"/də jə iːt ˈkæbɪdʒ ˈɔfən/","pronunciationHint":"德耶 伊特 开-比吉 奥-芬","linking":[{"text":"Do you","rule":"快速口语中 do you 自然连读"}]},{"speaker":"B","english":"Yes, especially in soup.","chinese":"是的，尤其喜欢放在汤里。","phonetic":"/jɛs ɪˈspɛʃəli ɪn suːp/","pronunciationHint":"耶斯，伊-SPE-舍利 因 苏普","linking":[]}]}]},{"word":"lettuce","phonetic":"/ˈlɛtɪs/","meaning":"生菜；莴苣","partOfSpeech":"noun","pronunciationHint":"莱-特斯","frequencyLevel":"high","image":"vegetables/lettuce.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做沙拉","dialogue":[{"speaker":"A","english":"Please add some lettuce.","chinese":"请加一些生菜。","phonetic":"/pliːz æd səm ˈlɛtɪs/","pronunciationHint":"普利兹 艾德 瑟姆 莱-特斯","linking":[]},{"speaker":"B","english":"How much do you need?","chinese":"你需要多少？","phonetic":"/haʊ mʌtʃ də jə niːd/","pronunciationHint":"豪 马奇 德耶 尼德","linking":[{"text":"do you","rule":"快速语流中自然连读"}]}]},{"scene":"点汉堡","dialogue":[{"speaker":"A","english":"Does this burger have lettuce?","chinese":"这个汉堡里有生菜吗？","phonetic":"/dəz ðɪs ˈbɜrɡər hæv ˈlɛtɪs/","pronunciationHint":"德兹 迪斯 伯格儿 哈夫 莱-特斯","linking":[]},{"speaker":"B","english":"Yes, it does.","chinese":"有的。","phonetic":"/jɛs ɪt dʌz/","pronunciationHint":"耶斯，伊特 达兹","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"This lettuce looks fresh.","chinese":"这生菜看起来很新鲜。","phonetic":"/ðɪs ˈlɛtɪs lʊks frɛʃ/","pronunciationHint":"迪斯 莱-特斯 鲁克斯 弗瑞许","linking":[]},{"speaker":"B","english":"Let's get it.","chinese":"我们买下来吧。","phonetic":"/lɛts ɡɛt ɪt/","pronunciationHint":"莱茨 盖特 伊特","linking":[]}]}]},{"word":"spinach","phonetic":"/ˈspɪnɪtʃ/","meaning":"菠菜","partOfSpeech":"noun","pronunciationHint":"斯皮-尼奇","frequencyLevel":"high","image":"vegetables/spinach.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做早餐","dialogue":[{"speaker":"A","english":"Would you like some spinach?","chinese":"你想吃点菠菜吗？","phonetic":"/wʊdʒə laɪk səm ˈspɪnɪtʃ/","pronunciationHint":"乌居 莱克 瑟姆 斯皮-尼奇","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, please.","chinese":"好的，请给我一些。","phonetic":"/jɛs pliːz/","pronunciationHint":"耶斯 普利兹","linking":[]}]},{"scene":"做汤","dialogue":[{"speaker":"A","english":"Add the spinach at the end.","chinese":"最后再加入菠菜。","phonetic":"/æd ðə ˈspɪnɪtʃ æt ði ɛnd/","pronunciationHint":"艾德 泽 斯皮-尼奇 艾特 迪 恩德","linking":[]},{"speaker":"B","english":"Got it.","chinese":"明白了。","phonetic":"/ɡɑt ɪt/","pronunciationHint":"嘎特 伊特","linking":[]}]},{"scene":"谈论健康饮食","dialogue":[{"speaker":"A","english":"Spinach is good for you.","chinese":"菠菜对你有好处。","phonetic":"/ˈspɪnɪtʃ ɪz ɡʊd fər ju/","pronunciationHint":"斯皮-尼奇 伊兹 古德 佛儿 优","linking":[]},{"speaker":"B","english":"I know. I eat it every week.","chinese":"我知道，我每周都吃。","phonetic":"/aɪ noʊ aɪ iːt ɪt ˈɛvri wiːk/","pronunciationHint":"爱 诺，爱 伊特 伊特 艾弗里 威克","linking":[]}]}]},{"word":"broccoli","phonetic":"/ˈbrɑkəli/","meaning":"西兰花；绿花椰菜","partOfSpeech":"noun","pronunciationHint":"布拉-克利","frequencyLevel":"high","image":"vegetables/broccoli.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Do you like broccoli?","chinese":"你喜欢西兰花吗？","phonetic":"/də jə laɪk ˈbrɑkəli/","pronunciationHint":"德耶 莱克 布拉-克利","linking":[{"text":"Do you","rule":"快速语流中自然连读"}]},{"speaker":"B","english":"Yes, especially steamed broccoli.","chinese":"喜欢，尤其是蒸西兰花。","phonetic":"/jɛs ɪˈspɛʃəli stiːmd ˈbrɑkəli/","pronunciationHint":"耶斯，伊-SPE-舍利 斯蒂姆德 布拉-克利","linking":[]}]},{"scene":"点餐","dialogue":[{"speaker":"A","english":"Can I get broccoli instead?","chinese":"我可以换成西兰花吗？","phonetic":"/kən aɪ ɡɛt ˈbrɑkəli ɪnˈstɛd/","pronunciationHint":"肯 爱 盖特 布拉-克利 因-斯泰德","linking":[]},{"speaker":"B","english":"Of course.","chinese":"当然可以。","phonetic":"/əv kɔrs/","pronunciationHint":"呃夫 科尔斯","linking":[]}]},{"scene":"做饭","dialogue":[{"speaker":"A","english":"The broccoli is ready.","chinese":"西兰花做好了。","phonetic":"/ðə ˈbrɑkəli ɪz ˈrɛdi/","pronunciationHint":"泽 布拉-克利 伊兹 瑞-迪","linking":[]},{"speaker":"B","english":"It smells great.","chinese":"闻起来真香。","phonetic":"/ɪt smɛlz ɡreɪt/","pronunciationHint":"伊特 斯梅尔兹 格瑞特","linking":[]}]}]},{"word":"corn","phonetic":"/kɔrn/","meaning":"玉米","partOfSpeech":"noun","pronunciationHint":"科恩","frequencyLevel":"high","image":"vegetables/corn.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"烧烤","dialogue":[{"speaker":"A","english":"Do you want some corn?","chinese":"你想吃点玉米吗？","phonetic":"/də jə wɑnt səm kɔrn/","pronunciationHint":"德耶 旺特 瑟姆 科恩","linking":[{"text":"Do you","rule":"快速口语中自然连读"}]},{"speaker":"B","english":"Yes, I love corn.","chinese":"想，我很喜欢玉米。","phonetic":"/jɛs aɪ lʌv kɔrn/","pronunciationHint":"耶斯，爱 拉夫 科恩","linking":[]}]},{"scene":"做汤","dialogue":[{"speaker":"A","english":"Put the corn in the soup.","chinese":"把玉米放进汤里。","phonetic":"/pʊt ðə kɔrn ɪn ðə suːp/","pronunciationHint":"普特 泽 科恩 因 泽 苏普","linking":[]},{"speaker":"B","english":"Okay, I'm doing it.","chinese":"好的，我正在放。","phonetic":"/oʊˈkeɪ aɪm ˈduɪŋ ɪt/","pronunciationHint":"欧-KAY，艾姆 杜-英 伊特","linking":[]}]},{"scene":"买玉米","dialogue":[{"speaker":"A","english":"How much is this corn?","chinese":"这个玉米多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðɪs kɔrn/","pronunciationHint":"豪 马奇 伊兹 迪斯 科恩","linking":[]},{"speaker":"B","english":"It's two dollars.","chinese":"两美元。","phonetic":"/ɪts tu ˈdɑlərz/","pronunciationHint":"伊茨 图 达-勒兹","linking":[]}]}]},{"word":"mushroom","phonetic":"/ˈmʌʃruːm/","meaning":"蘑菇；菌菇","partOfSpeech":"noun","pronunciationHint":"马什-鲁姆","frequencyLevel":"high","image":"vegetables/mushroom.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"点披萨","dialogue":[{"speaker":"A","english":"Can I add mushrooms to my pizza?","chinese":"我的披萨可以加蘑菇吗？","phonetic":"/kən aɪ æd ˈmʌʃruːmz tə maɪ ˈpiːtsə/","pronunciationHint":"肯 爱 艾德 马什-鲁姆兹 特 麦 披-策","linking":[]},{"speaker":"B","english":"Sure, no problem.","chinese":"当然，没问题。","phonetic":"/ʃʊr noʊ ˈprɑbləm/","pronunciationHint":"舒尔，诺 普拉-布勒姆","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Wash the mushrooms first.","chinese":"先把蘑菇洗干净。","phonetic":"/wɑʃ ðə ˈmʌʃruːmz fɜrst/","pronunciationHint":"瓦什 泽 马什-鲁姆兹 弗尔斯特","linking":[]},{"speaker":"B","english":"Then I'll slice them.","chinese":"然后我来切片。","phonetic":"/ðɛn aɪl slaɪs ðəm/","pronunciationHint":"泽恩，艾尔 斯莱斯 泽姆","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Are the mushrooms fresh?","chinese":"这些蘑菇新鲜吗？","phonetic":"/ər ðə ˈmʌʃruːmz frɛʃ/","pronunciationHint":"儿 泽 马什-鲁姆兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they're fresh today.","chinese":"是的，今天很新鲜。","phonetic":"/jɛs ðer frɛʃ təˈdeɪ/","pronunciationHint":"耶斯，泽儿 弗瑞许 特-DAY","linking":[]}]}]},{"word":"garlic","phonetic":"/ˈɡɑrlɪk/","meaning":"大蒜；蒜","partOfSpeech":"noun","pronunciationHint":"嘎儿-利克","frequencyLevel":"high","image":"vegetables/garlic.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做饭调味","dialogue":[{"speaker":"A","english":"Add some garlic to the pan.","chinese":"往锅里加一些大蒜。","phonetic":"/æd səm ˈɡɑrlɪk tə ðə pæn/","pronunciationHint":"艾德 瑟姆 嘎儿-利克 特 泽 潘","linking":[]},{"speaker":"B","english":"How much should I add?","chinese":"我应该加多少？","phonetic":"/haʊ mʌtʃ ʃəd aɪ æd/","pronunciationHint":"豪 马奇 许德 爱 艾德","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"We need a head of garlic.","chinese":"我们需要一整头大蒜。","phonetic":"/wi niːd ə hɛd əv ˈɡɑrlɪk/","pronunciationHint":"威 尼德 呃 黑德 呃夫 嘎儿-利克","linking":[]},{"speaker":"B","english":"I'll get one.","chinese":"我去拿一头。","phonetic":"/aɪl ɡɛt wʌn/","pronunciationHint":"艾尔 盖特 万","linking":[]}]},{"scene":"讨论口味","dialogue":[{"speaker":"A","english":"This sauce has too much garlic.","chinese":"这个酱里的大蒜放太多了。","phonetic":"/ðɪs sɔs hæz tu mʌtʃ ˈɡɑrlɪk/","pronunciationHint":"迪斯 索斯 哈兹 图 马奇 嘎儿-利克","linking":[]},{"speaker":"B","english":"I think it's just right.","chinese":"我觉得刚刚好。","phonetic":"/aɪ θɪŋk ɪts dʒʌst raɪt/","pronunciationHint":"爱 思因克 伊茨 贾斯特 莱特","linking":[]}]}]},{"word":"pumpkin","phonetic":"/ˈpʌmpkɪn/","meaning":"南瓜","partOfSpeech":"noun","pronunciationHint":"庞普-肯","frequencyLevel":"medium","image":"vegetables/pumpkin.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备秋季晚餐","dialogue":[{"speaker":"A","english":"Let's make pumpkin soup.","chinese":"我们来做南瓜汤吧。","phonetic":"/lɛts meɪk ˈpʌmpkɪn suːp/","pronunciationHint":"莱茨 梅克 庞普-肯 苏普","linking":[]},{"speaker":"B","english":"That sounds wonderful.","chinese":"听起来很棒。","phonetic":"/ðæt saʊndz ˈwʌndərfəl/","pronunciationHint":"贼特 骚恩兹 万-德儿-佛","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"We need a small pumpkin.","chinese":"我们需要一个小南瓜。","phonetic":"/wi niːd ə smɔl ˈpʌmpkɪn/","pronunciationHint":"威 尼德 呃 斯莫尔 庞普-肯","linking":[]},{"speaker":"B","english":"I'll look for one.","chinese":"我去找一个。","phonetic":"/aɪl lʊk fər wʌn/","pronunciationHint":"艾尔 鲁克 佛儿 万","linking":[]}]},{"scene":"万圣节装饰","dialogue":[{"speaker":"A","english":"Can we carve this pumpkin?","chinese":"我们可以把这个南瓜雕刻一下吗？","phonetic":"/kən wi kɑrv ðɪs ˈpʌmpkɪn/","pronunciationHint":"肯 威 卡尔夫 迪斯 庞普-肯","linking":[]},{"speaker":"B","english":"Yes, let's make a face.","chinese":"可以，我们刻一张脸吧。","phonetic":"/jɛs lɛts meɪk ə feɪs/","pronunciationHint":"耶斯，莱茨 梅克 呃 费斯","linking":[]}]}]},{"word":"cauliflower","phonetic":"/ˈkɑlɪˌflaʊər/","meaning":"花椰菜；菜花","partOfSpeech":"noun","pronunciationHint":"卡-利-弗劳-儿","frequencyLevel":"medium","image":"vegetables/cauliflower.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"How should we cook the cauliflower?","chinese":"我们应该怎么做花椰菜？","phonetic":"/haʊ ʃəd wi kʊk ðə ˈkɑlɪˌflaʊər/","pronunciationHint":"豪 许德 威 库克 泽 卡-利-弗劳-儿","linking":[]},{"speaker":"B","english":"Let's roast it.","chinese":"我们烤着吃吧。","phonetic":"/lɛts roʊst ɪt/","pronunciationHint":"莱茨 柔斯特 伊特","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Is the cauliflower on sale?","chinese":"花椰菜在打折吗？","phonetic":"/ɪz ðə ˈkɑlɪˌflaʊər ɑn seɪl/","pronunciationHint":"伊兹 泽 卡-利-弗劳-儿 昂 塞尔","linking":[]},{"speaker":"B","english":"Yes, it's cheaper today.","chinese":"是的，今天便宜一些。","phonetic":"/jɛs ɪts ˈtʃiːpər təˈdeɪ/","pronunciationHint":"耶斯，伊茨 奇-珀儿 特-DAY","linking":[]}]},{"scene":"健康饮食","dialogue":[{"speaker":"A","english":"Cauliflower is low in calories.","chinese":"花椰菜的热量很低。","phonetic":"/ˈkɑlɪˌflaʊər ɪz loʊ ɪn ˈkæləriz/","pronunciationHint":"卡-利-弗劳-儿 伊兹 楼 因 卡-勒-瑞兹","linking":[]},{"speaker":"B","english":"That's good to know.","chinese":"知道这一点真好。","phonetic":"/ðæts ɡʊd tə noʊ/","pronunciationHint":"贼茨 古德 特 诺","linking":[]}]}]},{"word":"eggplant","phonetic":"/ˈɛɡˌplænt/","meaning":"茄子","partOfSpeech":"noun","pronunciationHint":"艾格-普兰特","frequencyLevel":"medium","image":"vegetables/eggplant.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"做晚餐","dialogue":[{"speaker":"A","english":"Do you want grilled eggplant?","chinese":"你想吃烤茄子吗？","phonetic":"/də jə wɑnt ɡrɪld ˈɛɡˌplænt/","pronunciationHint":"德耶 旺特 格瑞尔德 艾格-普兰特","linking":[{"text":"Do you","rule":"快速口语中自然连读"}]},{"speaker":"B","english":"Yes, that sounds good.","chinese":"想，听起来不错。","phonetic":"/jɛs ðæt saʊndz ɡʊd/","pronunciationHint":"耶斯，贼特 骚恩兹 古德","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"We need two eggplants.","chinese":"我们需要两个茄子。","phonetic":"/wi niːd tu ˈɛɡˌplænts/","pronunciationHint":"威 尼德 图 艾格-普兰茨","linking":[]},{"speaker":"B","english":"I'll put them in the cart.","chinese":"我把它们放进购物车。","phonetic":"/aɪl pʊt ðəm ɪn ðə kɑrt/","pronunciationHint":"艾尔 普特 泽姆 因 泽 卡尔特","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Is the eggplant dish spicy?","chinese":"这道茄子菜辣吗？","phonetic":"/ɪz ði ˈɛɡˌplænt dɪʃ ˈspaɪsi/","pronunciationHint":"伊兹 迪 艾格-普兰特 迪什 斯派-西","linking":[]},{"speaker":"B","english":"No, it's mild.","chinese":"不辣，味道比较温和。","phonetic":"/noʊ ɪts maɪld/","pronunciationHint":"诺，伊茨 麦尔德","linking":[]}]}]},{"word":"bell pepper","phonetic":"/ˈbɛl ˌpɛpər/","meaning":"甜椒；灯笼椒","partOfSpeech":"noun","pronunciationHint":"贝尔-佩-珀儿","frequencyLevel":"medium","image":"vegetables/bell pepper.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备沙拉","dialogue":[{"speaker":"A","english":"Can you slice the bell pepper?","chinese":"你能把甜椒切片吗？","phonetic":"/kən jə slaɪs ðə ˈbɛl ˌpɛpər/","pronunciationHint":"肯耶 斯莱斯 泽 贝尔-佩-珀儿","linking":[{"text":"Can you","rule":"can 弱读为 /kən/，与 you 自然衔接"}]},{"speaker":"B","english":"Sure, which color?","chinese":"当然，要哪种颜色？","phonetic":"/ʃʊr wɪtʃ ˈkʌlər/","pronunciationHint":"舒尔，威奇 卡-勒儿","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Let's get a red bell pepper.","chinese":"我们买一个红甜椒吧。","phonetic":"/lɛts ɡɛt ə rɛd ˈbɛl ˌpɛpər/","pronunciationHint":"莱茨 盖特呃 瑞德 贝尔-佩-珀儿","linking":[{"text":"get a","rule":"词尾 /t/ 与弱读的 a 自然衔接"}]},{"speaker":"B","english":"And a green one, too.","chinese":"再买一个绿色的。","phonetic":"/ænd ə ɡriːn wʌn tu/","pronunciationHint":"安德 呃 格林 万 图","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"The bell pepper adds color to the dish.","chinese":"甜椒能让这道菜颜色更丰富。","phonetic":"/ðə ˈbɛl ˌpɛpər ædz ˈkʌlər tə ðə dɪʃ/","pronunciationHint":"泽 贝尔-佩-珀儿 艾兹 卡-勒儿 特 泽 迪什","linking":[]},{"speaker":"B","english":"It also tastes sweet.","chinese":"而且吃起来很甜。","phonetic":"/ɪt ˈɔlsoʊ teɪsts swiːt/","pronunciationHint":"伊特 奥尔-搜 泰斯茨 斯威特","linking":[]}]}]},{"word":"sweet potato","phonetic":"/ˌswiːt pəˈteɪtoʊ/","meaning":"红薯；甘薯","partOfSpeech":"noun","pronunciationHint":"斯威特 破-TAY-偷","frequencyLevel":"medium","image":"vegetables/sweet potato.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备早餐","dialogue":[{"speaker":"A","english":"Would you like a baked sweet potato?","chinese":"你想吃一个烤红薯吗？","phonetic":"/wʊdʒə laɪk ə beɪkt ˌswiːt pəˈteɪtoʊ/","pronunciationHint":"乌居 莱克 呃 贝克特 斯威特 破-TAY-偷","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, please.","chinese":"好的，请给我一个。","phonetic":"/jɛs pliːz/","pronunciationHint":"耶斯 普利兹","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"Are sweet potatoes on sale?","chinese":"红薯在打折吗？","phonetic":"/ər ˌswiːt pəˈteɪtoʊz ɑn seɪl/","pronunciationHint":"儿 斯威特 破-TAY-偷兹 昂 塞尔","linking":[]},{"speaker":"B","english":"Yes, they're on sale today.","chinese":"是的，今天打折。","phonetic":"/jɛs ðer ɑn seɪl təˈdeɪ/","pronunciationHint":"耶斯，泽儿 昂 塞尔 特-DAY","linking":[]}]},{"scene":"讨论做法","dialogue":[{"speaker":"A","english":"Can we make sweet potato fries?","chinese":"我们可以做红薯薯条吗？","phonetic":"/kən wi meɪk ˌswiːt pəˈteɪtoʊ fraɪz/","pronunciationHint":"肯 威 梅克 斯威特 破-TAY-偷 弗赖兹","linking":[]},{"speaker":"B","english":"Great idea!","chinese":"好主意！","phonetic":"/ɡreɪt aɪˈdiːə/","pronunciationHint":"格瑞特 爱-DI-呃","linking":[]}]}]},{"word":"green bean","phonetic":"/ˈɡriːn ˌbiːn/","meaning":"四季豆；青豆角","partOfSpeech":"noun","pronunciationHint":"格林-宾","frequencyLevel":"medium","image":"vegetables/green bean.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Please wash the green beans.","chinese":"请把四季豆洗一下。","phonetic":"/pliːz wɑʃ ðə ˈɡriːn ˌbiːnz/","pronunciationHint":"普利兹 瓦什 泽 格林-宾兹","linking":[]},{"speaker":"B","english":"Okay, I'll wash them.","chinese":"好的，我来洗。","phonetic":"/oʊˈkeɪ aɪl wɑʃ ðəm/","pronunciationHint":"欧-KAY，艾尔 瓦什 泽姆","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Are the green beans cooked?","chinese":"四季豆煮熟了吗？","phonetic":"/ər ðə ˈɡriːn ˌbiːnz kʊkt/","pronunciationHint":"儿 泽 格林-宾兹 库克特","linking":[]},{"speaker":"B","english":"Almost. Give them one more minute.","chinese":"快好了，再煮一分钟。","phonetic":"/ˈɔlmoʊst ɡɪv ðəm wʌn mɔr ˈmɪnɪt/","pronunciationHint":"奥尔-莫斯特 给夫 泽姆 万 莫尔 米-尼特","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Can I have green beans instead of fries?","chinese":"我可以用四季豆代替薯条吗？","phonetic":"/kən aɪ hæv ˈɡriːn ˌbiːnz ɪnˈstɛd əv fraɪz/","pronunciationHint":"肯 爱 哈夫 格林-宾兹 因-斯泰德 呃夫 弗赖兹","linking":[]},{"speaker":"B","english":"Absolutely.","chinese":"当然可以。","phonetic":"/ˌæbsəˈluːtli/","pronunciationHint":"艾布-瑟-卢特-利","linking":[]}]}]},{"word":"pea","phonetic":"/piː/","meaning":"豌豆","partOfSpeech":"noun","pronunciationHint":"皮","frequencyLevel":"medium","image":"vegetables/pea.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"做汤","dialogue":[{"speaker":"A","english":"Can you add some peas?","chinese":"你能加一些豌豆吗？","phonetic":"/kən jə æd səm piːz/","pronunciationHint":"肯耶 艾德 瑟姆 皮兹","linking":[{"text":"Can you","rule":"can 弱读后与 you 自然衔接"}]},{"speaker":"B","english":"Sure, how many?","chinese":"当然，要加多少？","phonetic":"/ʃʊr haʊ ˈmɛni/","pronunciationHint":"舒尔，豪 梅-尼","linking":[]}]},{"scene":"吃晚餐","dialogue":[{"speaker":"A","english":"Do you want peas with your rice?","chinese":"你想在米饭里加豌豆吗？","phonetic":"/də jə wɑnt piːz wɪð jər raɪs/","pronunciationHint":"德耶 旺特 皮兹 威兹 耶儿 莱斯","linking":[]},{"speaker":"B","english":"Yes, that would be nice.","chinese":"想，那样不错。","phonetic":"/jɛs ðæt wʊd bi naɪs/","pronunciationHint":"耶斯，贼特 乌德 比 奈斯","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Let's buy a bag of peas.","chinese":"我们买一袋豌豆吧。","phonetic":"/lɛts baɪ ə bæɡ əv piːz/","pronunciationHint":"莱茨 拜 呃 拜格 呃夫 皮兹","linking":[]},{"speaker":"B","english":"Good idea.","chinese":"好主意。","phonetic":"/ɡʊd aɪˈdiːə/","pronunciationHint":"古德 爱-DI-呃","linking":[]}]}]},{"word":"celery","phonetic":"/ˈsɛləri/","meaning":"芹菜","partOfSpeech":"noun","pronunciationHint":"塞-勒-瑞","frequencyLevel":"medium","image":"vegetables/celery.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备蔬菜汁","dialogue":[{"speaker":"A","english":"Do we have any celery?","chinese":"我们还有芹菜吗？","phonetic":"/də wi hæv ˈɛni ˈsɛləri/","pronunciationHint":"德威 哈夫 艾-尼 塞-勒-瑞","linking":[]},{"speaker":"B","english":"Yes, it's in the fridge.","chinese":"有，在冰箱里。","phonetic":"/jɛs ɪts ɪn ðə frɪdʒ/","pronunciationHint":"耶斯，伊茨 因 泽 弗瑞吉","linking":[]}]},{"scene":"做汤","dialogue":[{"speaker":"A","english":"Chop the celery into small pieces.","chinese":"把芹菜切成小段。","phonetic":"/tʃɑp ðə ˈsɛləri ˈɪntu smɔl ˈpiːsɪz/","pronunciationHint":"恰普 泽 塞-勒-瑞 因图 斯莫尔 皮-西兹","linking":[]},{"speaker":"B","english":"Okay, I'll chop it now.","chinese":"好的，我现在就切。","phonetic":"/oʊˈkeɪ aɪl tʃɑp ɪt naʊ/","pronunciationHint":"欧-KAY，艾尔 恰普 伊特 闹","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"This celery looks fresh.","chinese":"这芹菜看起来很新鲜。","phonetic":"/ðɪs ˈsɛləri lʊks frɛʃ/","pronunciationHint":"迪斯 塞-勒-瑞 鲁克斯 弗瑞许","linking":[]},{"speaker":"B","english":"Let's get a bunch.","chinese":"我们买一把吧。","phonetic":"/lɛts ɡɛt ə bʌntʃ/","pronunciationHint":"莱茨 盖特呃 班奇","linking":[{"text":"get a","rule":"词尾 /t/ 与弱读的 a 自然衔接"}]}]}]},{"word":"radish","phonetic":"/ˈrædɪʃ/","meaning":"萝卜；小红萝卜","partOfSpeech":"noun","pronunciationHint":"瑞-迪什","frequencyLevel":"medium","image":"vegetables/radish.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备沙拉","dialogue":[{"speaker":"A","english":"Can you slice the radishes?","chinese":"你能把小萝卜切片吗？","phonetic":"/kən jə slaɪs ðə ˈrædɪʃɪz/","pronunciationHint":"肯耶 斯莱斯 泽 瑞-迪-希兹","linking":[]},{"speaker":"B","english":"Sure, I'll do it.","chinese":"当然，我来切。","phonetic":"/ʃʊr aɪl du ɪt/","pronunciationHint":"舒尔，艾尔 杜 伊特","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Are these radishes fresh?","chinese":"这些小萝卜新鲜吗？","phonetic":"/ər ðiz ˈrædɪʃɪz frɛʃ/","pronunciationHint":"儿 迪兹 瑞-迪-希兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they were picked today.","chinese":"是的，它们是今天采摘的。","phonetic":"/jɛs ðeɪ wər pɪkt təˈdeɪ/","pronunciationHint":"耶斯，贼 沃儿 皮克特 特-DAY","linking":[]}]},{"scene":"做三明治","dialogue":[{"speaker":"A","english":"Add a few radishes to the sandwich.","chinese":"在三明治里加几片小萝卜。","phonetic":"/æd ə fju ˈrædɪʃɪz tə ðə ˈsænwɪtʃ/","pronunciationHint":"艾德 呃 菲尤 瑞-迪-希兹 特 泽 三明威奇","linking":[]},{"speaker":"B","english":"That sounds interesting.","chinese":"听起来挺特别的。","phonetic":"/ðæt saʊndz ˈɪntrəstɪŋ/","pronunciationHint":"贼特 骚恩兹 因-特瑞斯-听","linking":[]}]}]},{"word":"zucchini","phonetic":"/zuˈkiːni/","meaning":"西葫芦","partOfSpeech":"noun","pronunciationHint":"祖-KI-尼","frequencyLevel":"medium","image":"vegetables/zucchini.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Let's cook some zucchini.","chinese":"我们做点西葫芦吧。","phonetic":"/lɛts kʊk səm zuˈkiːni/","pronunciationHint":"莱茨 库克 瑟姆 祖-KI-尼","linking":[]},{"speaker":"B","english":"Should I cut it into slices?","chinese":"我应该把它切成片吗？","phonetic":"/ʃəd aɪ kʌt ɪt ˈɪntu ˈslaɪsɪz/","pronunciationHint":"许德 爱 卡特 伊特 因图 斯莱-西兹","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"How much is the zucchini?","chinese":"西葫芦多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðə zuˈkiːni/","pronunciationHint":"豪 马奇 伊兹 泽 祖-KI-尼","linking":[]},{"speaker":"B","english":"It's three dollars a pound.","chinese":"每磅三美元。","phonetic":"/ɪts θri ˈdɑlərz ə paʊnd/","pronunciationHint":"伊茨 思瑞 达-勒兹 呃 庞德","linking":[]}]},{"scene":"做烤蔬菜","dialogue":[{"speaker":"A","english":"The zucchini is ready to roast.","chinese":"西葫芦可以拿去烤了。","phonetic":"/ðə zuˈkiːni ɪz ˈrɛdi tə roʊst/","pronunciationHint":"泽 祖-KI-尼 伊兹 瑞-迪 特 柔斯特","linking":[]},{"speaker":"B","english":"Put it in the oven.","chinese":"把它放进烤箱。","phonetic":"/pʊt ɪt ɪn ði ˈʌvən/","pronunciationHint":"普特 伊特 因 迪 阿-文","linking":[]}]}]},{"word":"ginger","phonetic":"/ˈdʒɪndʒər/","meaning":"生姜；姜","partOfSpeech":"noun","pronunciationHint":"金-杰儿","frequencyLevel":"low","image":"vegetables/ginger.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"煮姜茶","dialogue":[{"speaker":"A","english":"Do we have fresh ginger?","chinese":"我们有新鲜生姜吗？","phonetic":"/də wi hæv frɛʃ ˈdʒɪndʒər/","pronunciationHint":"德威 哈夫 弗瑞许 金-杰儿","linking":[]},{"speaker":"B","english":"Yes, it's on the counter.","chinese":"有，在厨房台面上。","phonetic":"/jɛs ɪts ɑn ðə ˈkaʊntər/","pronunciationHint":"耶斯，伊茨 昂 泽 康-特儿","linking":[]}]},{"scene":"做饭调味","dialogue":[{"speaker":"A","english":"Add a little ginger to the soup.","chinese":"往汤里加一点生姜。","phonetic":"/æd ə ˈlɪtəl ˈdʒɪndʒər tə ðə suːp/","pronunciationHint":"艾德 呃 利-特尔 金-杰儿 特 泽 苏普","linking":[]},{"speaker":"B","english":"It will add a nice flavor.","chinese":"这样会增加不错的风味。","phonetic":"/ɪt wɪl æd ə naɪs ˈfleɪvər/","pronunciationHint":"伊特 威尔 艾德 呃 奈斯 弗雷-沃儿","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"We need a piece of ginger.","chinese":"我们需要一块生姜。","phonetic":"/wi niːd ə piːs əv ˈdʒɪndʒər/","pronunciationHint":"威 尼德 呃 皮斯 呃夫 金-杰儿","linking":[]},{"speaker":"B","english":"I'll pick one out.","chinese":"我挑一块。","phonetic":"/aɪl pɪk wʌn aʊt/","pronunciationHint":"艾尔 皮克 万 奥特","linking":[]}]}]},{"word":"leek","phonetic":"/liːk/","meaning":"韭葱；大葱类蔬菜","partOfSpeech":"noun","pronunciationHint":"利克","frequencyLevel":"low","image":"vegetables/leek.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"做蔬菜汤","dialogue":[{"speaker":"A","english":"Have you ever cooked with leeks?","chinese":"你做饭用过韭葱吗？","phonetic":"/hæv jə ˈɛvər kʊkt wɪð liːks/","pronunciationHint":"哈夫耶 艾-沃儿 库克特 威兹 利克斯","linking":[]},{"speaker":"B","english":"Yes, they're great in soup.","chinese":"用过，放在汤里很好吃。","phonetic":"/jɛs ðer ɡreɪt ɪn suːp/","pronunciationHint":"耶斯，泽儿 格瑞特 因 苏普","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Where can I find leeks?","chinese":"我在哪里能找到韭葱？","phonetic":"/wɛr kən aɪ faɪnd liːks/","pronunciationHint":"威尔 肯 爱 发现 利克斯","linking":[]},{"speaker":"B","english":"They're next to the onions.","chinese":"它们在洋葱旁边。","phonetic":"/ðer nɛkst tə ði ˈʌnjənz/","pronunciationHint":"泽儿 内克斯特 特 迪 安-年兹","linking":[]}]},{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Please wash the leeks carefully.","chinese":"请仔细清洗韭葱。","phonetic":"/pliːz wɑʃ ðə liːks ˈkɛrfəli/","pronunciationHint":"普利兹 瓦什 泽 利克斯 凯尔-佛-利","linking":[]},{"speaker":"B","english":"There's dirt between the layers.","chinese":"叶层之间有泥土。","phonetic":"/ðerz dɜrt bɪˈtwiːn ðə ˈleɪərz/","pronunciationHint":"泽尔兹 德尔特 比-TWEEN 泽 雷-儿兹","linking":[]}]}]},{"word":"asparagus","phonetic":"/əˈspærəɡəs/","meaning":"芦笋","partOfSpeech":"noun","pronunciationHint":"呃-斯佩-瑞-格斯","frequencyLevel":"low","image":"vegetables/asparagus.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Let's roast some asparagus.","chinese":"我们烤一些芦笋吧。","phonetic":"/lɛts roʊst səm əˈspærəɡəs/","pronunciationHint":"莱茨 柔斯特 瑟姆 呃-斯佩-瑞-格斯","linking":[]},{"speaker":"B","english":"How long should it cook?","chinese":"应该烤多久？","phonetic":"/haʊ lɔŋ ʃəd ɪt kʊk/","pronunciationHint":"豪 隆 许德 伊特 库克","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Does this dish come with asparagus?","chinese":"这道菜配芦笋吗？","phonetic":"/dəz ðɪs dɪʃ kʌm wɪð əˈspærəɡəs/","pronunciationHint":"德兹 迪斯 迪什 卡姆 威兹 呃-斯佩-瑞-格斯","linking":[]},{"speaker":"B","english":"Yes, it comes with a side of asparagus.","chinese":"是的，会配一份芦笋。","phonetic":"/jɛs ɪt kʌmz wɪð ə saɪd əv əˈspærəɡəs/","pronunciationHint":"耶斯，伊特 卡姆兹 威兹 呃 赛德 呃夫 呃-斯佩-瑞-格斯","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"This asparagus looks good.","chinese":"这芦笋看起来不错。","phonetic":"/ðɪs əˈspærəɡəs lʊks ɡʊd/","pronunciationHint":"迪斯 呃-斯佩-瑞-格斯 鲁克斯 古德","linking":[]},{"speaker":"B","english":"Let's buy a bunch.","chinese":"我们买一把吧。","phonetic":"/lɛts baɪ ə bʌntʃ/","pronunciationHint":"莱茨 拜 呃 班奇","linking":[]}]}]},{"word":"yam","phonetic":"/jæm/","meaning":"山药；薯蓣","partOfSpeech":"noun","pronunciationHint":"耶姆","frequencyLevel":"low","image":"vegetables/yam.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Have you tried yam soup?","chinese":"你喝过山药汤吗？","phonetic":"/hæv jə traɪd jæm suːp/","pronunciationHint":"哈夫耶 特赖德 耶姆 苏普","linking":[]},{"speaker":"B","english":"Yes, it's very comforting.","chinese":"喝过，感觉很暖胃。","phonetic":"/jɛs ɪts ˈvɛri ˈkʌmfərtɪŋ/","pronunciationHint":"耶斯，伊茨 维-瑞 康-佛儿-听","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"Are these yams fresh?","chinese":"这些山药新鲜吗？","phonetic":"/ər ðiz jæmz frɛʃ/","pronunciationHint":"儿 迪兹 耶姆兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they came in this morning.","chinese":"是的，今天早上刚到。","phonetic":"/jɛs ðeɪ keɪm ɪn ðɪs ˈmɔrnɪŋ/","pronunciationHint":"耶斯，贼 凯姆 因 迪斯 莫尔-宁","linking":[]}]},{"scene":"做饭","dialogue":[{"speaker":"A","english":"Peel the yam before cooking.","chinese":"烹饪前先把山药削皮。","phonetic":"/piːl ðə jæm bɪˈfɔr ˈkʊkɪŋ/","pronunciationHint":"皮尔 泽 耶姆 比-FOR 库-肯","linking":[]},{"speaker":"B","english":"Okay, I'll peel it now.","chinese":"好的，我现在就削皮。","phonetic":"/oʊˈkeɪ aɪl piːl ɪt naʊ/","pronunciationHint":"欧-KAY，艾尔 皮尔 伊特 闹","linking":[]}]}]},{"word":"bitter melon","phonetic":"/ˌbɪtər ˈmɛlən/","meaning":"苦瓜","partOfSpeech":"noun","pronunciationHint":"比-特儿 梅-伦","frequencyLevel":"low","image":"vegetables/bitter melon.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Do you like bitter melon?","chinese":"你喜欢苦瓜吗？","phonetic":"/də jə laɪk ˌbɪtər ˈmɛlən/","pronunciationHint":"德耶 莱克 比-特儿 梅-伦","linking":[]},{"speaker":"B","english":"It's a little bitter for me.","chinese":"对我来说有点苦。","phonetic":"/ɪts ə ˈlɪtəl ˈbɪtər fər mi/","pronunciationHint":"伊茨 呃 利-特尔 比-特儿 佛儿 米","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Should we remove the seeds?","chinese":"我们要把籽去掉吗？","phonetic":"/ʃəd wi rɪˈmuːv ðə siːdz/","pronunciationHint":"许德 威 瑞-MOOV 泽 西兹","linking":[]},{"speaker":"B","english":"Yes, cut it in half first.","chinese":"要，先把它切成两半。","phonetic":"/jɛs kʌt ɪt ɪn hæf fɜrst/","pronunciationHint":"耶斯，卡特 伊特 因 哈夫 弗尔斯特","linking":[]}]},{"scene":"介绍家常菜","dialogue":[{"speaker":"A","english":"My family cooks bitter melon with eggs.","chinese":"我家会用苦瓜炒鸡蛋。","phonetic":"/maɪ ˈfæməli kʊks ˌbɪtər ˈmɛlən wɪð ɛɡz/","pronunciationHint":"麦 法-么-利 库克斯 比-特儿 梅-伦 威兹 艾格兹","linking":[]},{"speaker":"B","english":"I'd like to try that.","chinese":"我想尝尝那道菜。","phonetic":"/aɪd laɪk tə traɪ ðæt/","pronunciationHint":"爱德 莱克 特 特赖 贼特","linking":[]}]}]},{"word":"okra","phonetic":"/ˈoʊkrə/","meaning":"秋葵","partOfSpeech":"noun","pronunciationHint":"欧-克若","frequencyLevel":"low","image":"vegetables/okra.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Have you ever tried okra?","chinese":"你吃过秋葵吗？","phonetic":"/hæv jə ˈɛvər traɪd ˈoʊkrə/","pronunciationHint":"哈夫耶 艾-沃儿 特赖德 欧-克若","linking":[]},{"speaker":"B","english":"Yes, I like it grilled.","chinese":"吃过，我喜欢烤着吃。","phonetic":"/jɛs aɪ laɪk ɪt ɡrɪld/","pronunciationHint":"耶斯，爱 莱克 伊特 格瑞尔德","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Where is the okra?","chinese":"秋葵在哪里？","phonetic":"/wɛr ɪz ði ˈoʊkrə/","pronunciationHint":"威尔 伊兹 迪 欧-克若","linking":[]},{"speaker":"B","english":"It's in the vegetable section.","chinese":"在蔬菜区。","phonetic":"/ɪts ɪn ðə ˈvɛdʒtəbəl ˈsɛkʃən/","pronunciationHint":"伊茨 因 泽 VEJ-特-伯尔 塞克-申","linking":[]}]},{"scene":"做饭","dialogue":[{"speaker":"A","english":"How should I cook the okra?","chinese":"我应该怎么做秋葵？","phonetic":"/haʊ ʃəd aɪ kʊk ði ˈoʊkrə/","pronunciationHint":"豪 许德 爱 库克 迪 欧-克若","linking":[]},{"speaker":"B","english":"You can steam it or fry it.","chinese":"你可以蒸，也可以炒。","phonetic":"/ju kən stiːm ɪt ɔr fraɪ ɪt/","pronunciationHint":"优 肯 斯蒂姆 伊特 奥儿 弗赖 伊特","linking":[]}]}]},{"word":"lotus root","phonetic":"/ˈloʊtəs ˌruːt/","meaning":"莲藕","partOfSpeech":"noun","pronunciationHint":"楼-特斯 鲁特","frequencyLevel":"low","image":"vegetables/lotus root.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备汤品","dialogue":[{"speaker":"A","english":"Let's add lotus root to the soup.","chinese":"我们在汤里加些莲藕吧。","phonetic":"/lɛts æd ˈloʊtəs ˌruːt tə ðə suːp/","pronunciationHint":"莱茨 艾德 楼-特斯 鲁特 特 泽 苏普","linking":[]},{"speaker":"B","english":"Good idea. It adds a nice crunch.","chinese":"好主意，吃起来很爽脆。","phonetic":"/ɡʊd aɪˈdiːə ɪt ædz ə naɪs krʌntʃ/","pronunciationHint":"古德 爱-DI-呃，伊特 艾兹 呃 奈斯 克朗奇","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Do you know where to find lotus root?","chinese":"你知道在哪里能找到莲藕吗？","phonetic":"/də jə noʊ wɛr tə faɪnd ˈloʊtəs ˌruːt/","pronunciationHint":"德耶 诺 威尔 特 发现 楼-特斯 鲁特","linking":[]},{"speaker":"B","english":"Try the Asian food section.","chinese":"去亚洲食品区找找看。","phonetic":"/traɪ ði ˈeɪʒən fuːd ˈsɛkʃən/","pronunciationHint":"特赖 迪 AY-任 富德 塞克-申","linking":[]}]},{"scene":"准备炒菜","dialogue":[{"speaker":"A","english":"Should I peel the lotus root?","chinese":"我需要给莲藕削皮吗？","phonetic":"/ʃəd aɪ piːl ðə ˈloʊtəs ˌruːt/","pronunciationHint":"许德 爱 皮尔 泽 楼-特斯 鲁特","linking":[]},{"speaker":"B","english":"Yes, then slice it thinly.","chinese":"需要，然后切成薄片。","phonetic":"/jɛs ðɛn slaɪs ɪt ˈθɪnli/","pronunciationHint":"耶斯，泽恩 斯莱斯 伊特 思因-利","linking":[]}]}]},{"word":"bamboo shoot","phonetic":"/ˌbæmˈbuː ˌʃuːt/","meaning":"竹笋","partOfSpeech":"noun","pronunciationHint":"班-布 休特","frequencyLevel":"low","image":"vegetables/bamboo shoot.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Can we add bamboo shoots to this dish?","chinese":"这道菜可以加竹笋吗？","phonetic":"/kən wi æd ˌbæmˈbuː ʃuːts tə ðɪs dɪʃ/","pronunciationHint":"肯 威 艾德 班-布 休茨 特 迪斯 迪什","linking":[]},{"speaker":"B","english":"Yes, they'll taste great.","chinese":"可以，味道会很好。","phonetic":"/jɛs ðeɪl teɪst ɡreɪt/","pronunciationHint":"耶斯，贼尔 泰斯特 格瑞特","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Are these bamboo shoots fresh?","chinese":"这些竹笋新鲜吗？","phonetic":"/ər ðiz ˌbæmˈbuː ʃuːts frɛʃ/","pronunciationHint":"儿 迪兹 班-布 休茨 弗瑞许","linking":[]},{"speaker":"B","english":"They're already peeled.","chinese":"它们已经削好皮了。","phonetic":"/ðer ɔlˈrɛdi piːld/","pronunciationHint":"泽儿 奥尔-瑞-迪 皮尔德","linking":[]}]},{"scene":"点餐","dialogue":[{"speaker":"A","english":"Does this soup have bamboo shoots?","chinese":"这汤里有竹笋吗？","phonetic":"/dəz ðɪs suːp hæv ˌbæmˈbuː ʃuːts/","pronunciationHint":"德兹 迪斯 苏普 哈夫 班-布 休茨","linking":[]},{"speaker":"B","english":"Yes, they're one of the main ingredients.","chinese":"有，它们是主要食材之一。","phonetic":"/jɛs ðer wʌn əv ðə meɪn ɪnˈɡriːdiənts/","pronunciationHint":"耶斯，泽儿 万 呃夫 泽 梅恩 因-GREE-迪-恩茨","linking":[]}]}]}]`),Wm=Object.assign({"./数字-基数词.json":Rm,"./水果-Fruits.json":Mm,"./蔬菜-Vegetables.json":Bm});function Qp(){return Object.entries(Wm).map(([i,s])=>{const a=i.replace(/^\.\/+/,"").replace(/\\/g,"/");return{fileName:a.split("/").pop()??"",relativePath:a,data:s}}).sort((i,s)=>i.relativePath.localeCompare(s.relativePath))}function ki(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function vn(i){return typeof i=="string"}function Pm(i){return i.linking===void 0?(i.linking=[],!0):Array.isArray(i.linking)?i.linking.every(s=>ki(s)&&vn(s.text)&&vn(s.rule)):!1}function Om(i){return!(!ki(i)||!vn(i.word)||!vn(i.phonetic)||!vn(i.meaning)||!vn(i.partOfSpeech)||!vn(i.pronunciationHint)||!["high","medium","low"].includes(String(i.frequencyLevel))||!Array.isArray(i.categories)||!i.categories.every(c=>ki(c)?vn(c.name)&&["common","uncommon","rare"].includes(String(c.level)):!1)||!Array.isArray(i.conversations)||!i.conversations.every(c=>!ki(c)||!vn(c.scene)||!Array.isArray(c.dialogue)?!1:c.dialogue.every(d=>!ki(d)||!vn(d.speaker)||!vn(d.english)||!vn(d.chinese)||!vn(d.phonetic)||!vn(d.pronunciationHint)?!1:Pm(d)))||i.image!==void 0&&!vn(i.image))}function Fm(i){return i.replace(/\\/g,"/").replace(/^\.\/+/,"")}function $m(i){return`builtin:${i.replace(/\.json$/i,"")}`}function qm(i){return i.replace(/\.json$/i,"")}function Jp(i){if(!Array.isArray(i.data))throw new Error(`内置词库 ${i.relativePath} 格式错误：顶层必须是数组`);const s=i.data.findIndex(c=>!Om(c));if(s!==-1)throw new Error(`内置词库 ${i.relativePath} 格式错误：第 ${s+1} 个单词的数据不完整`);const a=i.data;return{id:$m(i.relativePath),name:qm(i.fileName),fileName:i.fileName,description:"APP 内置 JSON 词库",wordCount:a.length,words:a}}function Gp(){return Qp().map(Jp)}function Um(i){return Gp().find(s=>s.id===i)}function Vm(i){const s=Fm(i),a=Qp().find(c=>c.relativePath===s);return a?Jp(a):void 0}function yt(i){return i.trim().toLowerCase()}function Al(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`word_${Date.now()}_${Math.random().toString(36).slice(2)}`}function El(i,s){return i==="unfiled"?Hn:i==="builtin"?s.startsWith("builtin:")?s:`builtin:${s}`:`topic:${s}`}function Dl(i,s){return`${i}:${s}`}function Ll(i,s,a){return JSON.stringify([i,s,a])}function Ym(i,s){const{categories:a,...c}=i;return{...c,word:i.word.trim(),wordId:Al(),dictionaryId:Dr,normalizedWord:yt(i.word),createdAt:s,updatedAt:s}}function Xp(i,s){const{wordId:a,dictionaryId:c,normalizedWord:d,createdAt:p,updatedAt:f,...h}=i;return{...h,word:i.word.trim(),wordId:Al(),dictionaryId:Dr,normalizedWord:yt(i.word),createdAt:s,updatedAt:s}}function Km(i,s){const{wordId:a,dictionaryId:c,normalizedWord:d,createdAt:p,updatedAt:f,...h}=i;return{...h,word:i.word.trim(),wordId:Al(),dictionaryId:Hn,normalizedWord:yt(i.word),createdAt:i.createdAt||s,updatedAt:s}}async function Tl(){let i=0;return await Be([W.words,W.learningDictionaries,W.learningDictionaryWords],"readwrite",s=>{const a=s.objectStore(W.words),c=s.objectStore(W.learningDictionaries),d=s.objectStore(W.learningDictionaryWords),p=a.index("dictionaryId").getAll(Dr),f=a.index("dictionaryId").getAll(Hn),h=d.getAll(),m=c.get(Hn);let y,x,j,S;function w(){if(y===void 0||x===void 0||j===void 0||S===void 0)return;const N=new Set(j.map(O=>O.wordId)),C=new Map;for(const O of x)C.set(yt(O.word),O);const E=new Set(j.map(O=>O.id)),q=Date.now();let P=0;for(const O of y){if(N.has(O.wordId))continue;const Y=yt(O.word);if(!Y)continue;if(!C.has(Y)){const U=Km(O,q);a.add(U),C.set(Y,U)}const M=Ll("unfiled",Hn,O.wordId);E.has(M)||(d.add({id:M,dictionaryId:Hn,dictionaryType:"unfiled",wordId:O.wordId,addedAt:q}),E.add(M)),P+=1}P>0&&c.put({id:Hn,dictionaryId:Hn,dictionaryType:"unfiled",addedAt:(S==null?void 0:S.addedAt)||q}),i=P}p.onsuccess=()=>{y=p.result,w()},f.onsuccess=()=>{x=f.result,w()},h.onsuccess=()=>{j=h.result,w()},m.onsuccess=()=>{S=m.result,S??(S=null),w()}},()=>i),i}async function Rl(i,s,a){const c=El(i,s),d=Dl(i,s);let p={addedCount:0,skippedCount:0,alreadyAdded:!1};return await Be([W.words,W.learningDictionaries,W.learningDictionaryWords],"readwrite",f=>{const h=f.objectStore(W.words),m=f.objectStore(W.learningDictionaries),y=f.objectStore(W.learningDictionaryWords),x=h.index("dictionaryId").getAll(Dr),j=m.get(c),S=d===c?null:m.get(d),w=y.getAll();let N,C,E,q,P=!1;function O(){if(N===void 0||C===void 0||!P||q===void 0)return;const Y=new Map;for(const oe of N)Y.set(yt(oe.word),oe);const M=new Set(q.map(oe=>oe.id)),U=new Map;for(const oe of q){const ie=U.get(oe.wordId)??[];ie.push(oe),U.set(oe.wordId,ie)}let ee=0,F=0;const $=new Set;for(const oe of a){const ie=yt(oe.word);if(!ie){F+=1;continue}if($.has(ie)){F+=1;continue}$.add(ie);let ge=Y.get(ie);if(ge)F+=1;else{const J=Date.now();ge=i==="builtin"?Ym(oe,J):Xp(oe,J),h.add(ge),Y.set(ie,ge),ee+=1}const Ce=Ll(i,s,ge.wordId);if(M.has(Ce))continue;const de={id:Ce,dictionaryId:s,dictionaryType:i,wordId:ge.wordId,addedAt:Date.now()};y.add(de),M.add(Ce);const Se=U.get(ge.wordId)??[];Se.push(de),U.set(ge.wordId,Se)}const K=Date.now();!C&&E?m.put({id:c,dictionaryId:s,dictionaryType:i,addedAt:E.addedAt||K}):C||m.add({id:c,dictionaryId:s,dictionaryType:i,addedAt:K}),E&&d!==c&&m.delete(d),p={addedCount:ee,skippedCount:F,alreadyAdded:!!(C||E)}}x.onsuccess=()=>{N=x.result,O()},j.onsuccess=()=>{C=j.result,C??(C=null),O()},w.onsuccess=()=>{q=w.result,O()},S?S.onsuccess=()=>{E=S.result,E??(E=null),P=!0,O()}:P=!0},()=>p),p}async function Qm(i,s,a){if(i!=="unfiled"&&i!=="topic")throw new Error("该来源词库类型不支持单词级同步");const c=El(i,s),d=Dl(i,s);await Be([W.words,W.learningDictionaries,W.learningDictionaryWords],"readwrite",p=>{const f=p.objectStore(W.words),h=p.objectStore(W.learningDictionaries),m=p.objectStore(W.learningDictionaryWords),y=f.index("dictionaryId").getAll(Dr),x=h.get(c),j=d===c?null:h.get(d);let S,w,N,C=!1,E=!1,q=j===null;function P(){if(!C||!E||!q||!w&&!N)return;const O=yt(a.word);if(!O)return;let Y=S.find(ee=>yt(ee.word)===O);Y||(Y=Xp(a,Date.now()),f.add(Y));const M=Ll(i,s,Y.wordId),U=m.get(M);U.onsuccess=()=>{if(U.result)return;const ee={id:M,dictionaryId:s,dictionaryType:i,wordId:Y.wordId,addedAt:Date.now()};m.add(ee)}}y.onsuccess=()=>{S=y.result,C=!0,P()},x.onsuccess=()=>{w=x.result,E=!0,P()},j&&(j.onsuccess=()=>{N=j.result,q=!0,P()})})}async function Jm(){const i=await $n(Hn);if(!i)throw new Error("未命名词库不存在");if(i.type!=="unfiled"||i.status!=="active")throw new Error("未命名词库当前不可用");await Tl();const s=await Ar(Hn),a=await Rl("unfiled",Hn,s);return{dictionaryId:Hn,dictionaryType:"unfiled",...a}}async function Gm(i){const s=i.trim();if(!s)throw new Error("词库 ID 不能为空");await Tl();const a=await $n(s);if(!a)throw new Error("自建词库不存在");if(a.type!=="topic"||a.isSystem)throw new Error("只能加入自建词库");if(a.status!=="active")throw new Error("该词库当前不可用");const c=await Ar(s),d=await Rl("topic",s,c);return{dictionaryId:s,dictionaryType:"topic",...d}}async function Xm(i){const s=i.trim();if(!s)throw new Error("词库 ID 不能为空");await Tl();const a=Um(s);if(!a)throw new Error("系统词库不存在");const c=a.words.map(p=>({...p,wordId:"",dictionaryId:"",normalizedWord:"",createdAt:0,updatedAt:0})),d=await Rl("builtin",s,c);return{dictionaryId:s,dictionaryType:"builtin",...d}}async function Zm(i,s){const a=s.trim();if(!a)throw new Error("词库 ID 不能为空");const c=El(i,a),d=Dl(i,a);await Be([W.learningDictionaries,W.learningDictionaryWords,W.words,W.wordCategories],"readwrite",p=>{const f=p.objectStore(W.learningDictionaries),h=p.objectStore(W.learningDictionaryWords),m=p.objectStore(W.words),y=p.objectStore(W.wordCategories),x=h.getAll(),j=m.index("dictionaryId").getAll(Dr),S=y.getAll();let w,N,C;function E(){if(w===void 0||N===void 0||C===void 0)return;const q=w.filter(U=>U.dictionaryType===i&&U.dictionaryId===a),P=new Set(q.map(U=>U.id));for(const U of q)h.delete(U.id);const O=new Map;for(const U of w){if(P.has(U.id))continue;const ee=O.get(U.wordId)??[];ee.push(U),O.set(U.wordId,ee)}const Y=new Set(N.map(U=>U.wordId)),M=new Set;for(const U of q){const ee=U.wordId;!Y.has(ee)||(O.get(ee)??[]).length>0||M.add(ee)}for(const U of M)m.delete(U);for(const U of C)M.has(U.wordId)&&y.delete(U.id);f.delete(c),d!==c&&f.delete(d)}x.onsuccess=()=>{w=x.result,E()},j.onsuccess=()=>{N=j.result,E()},S.onsuccess=()=>{C=S.result,E()}})}function ey(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`category_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function ny(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`dictionary_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function Ku(i){return i.trim().toLowerCase()}async function Zp(i){var m,y;const s=i.name.trim(),a=Ku(s);if(!a)throw new Error("分类名称不能为空");const c=Date.now(),d=ny(),p={categoryId:ey(),dictionaryId:d,name:s,normalizedName:a,description:((m=i.description)==null?void 0:m.trim())??"",createdAt:c,updatedAt:c},f={id:d,name:s,type:"topic",status:"active",description:((y=i.description)==null?void 0:y.trim())??"",isSystem:!1,createdAt:c,updatedAt:c};let h;return Be([W.categories,W.dictionaries],"readwrite",x=>{const j=x.objectStore(W.categories),S=x.objectStore(W.dictionaries),w=j.getAll();w.onsuccess=()=>{if(w.result.some(E=>Ku(E.name)===a)){h="该分类名称已经存在";try{x.abort()}catch{}return}j.add(p),S.add(f)}},()=>{if(h)throw new Error(h);return p}).catch(x=>{throw h?new Error(h):x})}async function Wt(){let i=[];return Be(W.categories,"readonly",s=>{const a=s.objectStore(W.categories).getAll();a.onsuccess=()=>{i=a.result}},()=>i.sort((s,a)=>s.createdAt-a.createdAt))}async function eh(i){let s;return Be(W.categories,"readonly",a=>{const c=a.objectStore(W.categories).get(i);c.onsuccess=()=>{s=c.result}},()=>s)}async function ty(){let i=[];return Be(W.learningDictionaries,"readonly",s=>{const a=s.objectStore(W.learningDictionaries).getAll();a.onsuccess=()=>{i=a.result}},()=>i.sort((s,a)=>s.addedAt-a.addedAt))}async function ry(i,s){let a=Hn;if(s){const h=await eh(s);if(!h)throw new Error("指定的分类不存在");a=h.dictionaryId}const c=await $n(a);if(!c)throw new Error("目标词库不存在");if(c.status!=="active")throw new Error("目标词库当前不可用");if(c.type!=="unfiled"&&c.type!=="topic")throw new Error("该词库不允许直接导入单词");if(s&&c.type!=="topic")throw new Error("指定分类不属于可导入的主题词库");const d=await Il({data:i,dictionaryId:a}),p=await Hr(a,i.word);if(!p)throw new Error("单词添加后未能找到对应记录");let f=!1;return s&&((await Hi(p.wordId)).some(y=>y.categoryId===s)||(await Hl(p.wordId,s),f=!0)),await Qm(c.type,a,p),d==="added"?"added":f?"linked":"exists"}function iy(i,s){return i.get(s)}function oy(i){return i.getAll()}function sy(i,s){return i.put(s)}async function cs(){const i=await Tn();try{return await new Promise((s,a)=>{const c=i.transaction(W.reviewRecords,"readonly"),d=c.objectStore(W.reviewRecords),p=oy(d);p.onsuccess=()=>{s(p.result)},p.onerror=()=>{a(p.error??new Error("查询全部复习记录失败"))},c.onerror=()=>{a(c.error??new Error("查询复习记录事务失败"))},c.onabort=()=>{a(c.error??new Error("查询复习记录事务已中止"))}})}finally{i.close()}}function ay(i){const s=Date.now();return{id:crypto.randomUUID(),wordIds:[...new Set(i.wordIds)],currentIndex:0,answers:{},reviewSnapshots:{},mode:i.mode,source:i.source,categoryIds:[...i.categoryIds??[]],order:i.order,targetCount:i.targetCount,wordTypes:i.wordTypes??{},status:"active",startedAt:s,updatedAt:s}}function Ml(i,s){return i.get(s)}function ly(i){return i.getAll()}function cy(i,s){return i.add(s)}function dy(i,s,a,c){return Tn().then(d=>new Promise((p,f)=>{let h;try{h=d.transaction(i,s)}catch(m){d.close(),f(m);return}h.oncomplete=()=>{try{p(c?c():void 0)}catch(m){f(m)}finally{d.close()}},h.onerror=()=>{f(h.error??new Error("学习任务事务执行失败"))},h.onabort=()=>{f(h.error??new Error("学习任务事务已中止")),d.close()};try{a(h)}catch(m){try{h.abort()}catch{d.close()}f(m)}}))}async function uy(i){const s=ay(i);return await dy([W.learningSessions],"readwrite",a=>{const c=a.objectStore(W.learningSessions);cy(c,s)}),s}async function nh(){const i=await Tn();try{return await new Promise((s,a)=>{const c=i.transaction(W.learningSessions,"readonly"),d=c.objectStore(W.learningSessions),p=ly(d);p.onsuccess=()=>{const h=p.result.filter(m=>m.status==="active").sort((m,y)=>y.updatedAt-m.updatedAt);s(h[0])},p.onerror=()=>{a(p.error??new Error("查询当前学习任务失败"))},c.onerror=()=>{a(c.error??new Error("查询学习任务事务失败"))},c.onabort=()=>{a(c.error??new Error("查询学习任务事务已中止"))}})}finally{i.close()}}function Bl(){const i=new Date,s=i.getFullYear(),a=String(i.getMonth()+1).padStart(2,"0"),c=String(i.getDate()).padStart(2,"0");return`${s}-${a}-${c}`}function py(i,s,a,c){const d=i.get(s);return d.onsuccess=()=>{const p=d.result,f=Date.now(),h=p?{...p,[a]:p[a]+1,updatedAt:f}:{date:s,newWords:a==="newWords"?1:0,reviewCount:a==="reviewCount"?1:0,updatedAt:f},m=i.put(h);m.onsuccess=()=>{}},d}function hy(i,s,a){const c=Bl(),d=i.get(c);return d.onsuccess=()=>{const p=d.result;if((p==null?void 0:p.completedAt)!==void 0)return;const f=Date.now(),h={...p??{date:c,newWords:0,reviewCount:0},date:c,completed:!0,targetCount:s.targetCount,completedCount:s.completedCount,wordIds:[...s.wordIds],completedAt:s.completedAt??f,updatedAt:f},m=i.put(h);m.onsuccess=()=>{}},d}async function fy(i){const s=await Tn();try{return await new Promise((a,c)=>{const d=s.transaction(W.dailyRecords,"readonly"),f=d.objectStore(W.dailyRecords).get(i);let h;f.onsuccess=()=>{h=f.result},d.oncomplete=()=>{a(h)},d.onerror=()=>{c(d.error??new Error("查询每日学习记录失败"))},d.onabort=()=>{c(d.error??new Error("查询每日学习记录事务已中止"))}})}finally{s.close()}}async function ds(){return fy(Bl())}function gy(i,s){return i.add(s)}const Qu=[1,3,7,15,30],Ju=1440*60*1e3;function th(i,s){return Object.prototype.hasOwnProperty.call(i,s)}function my(i){const s=[...i];for(let a=s.length-1;a>0;a--){const c=Math.floor(Math.random()*(a+1));[s[a],s[c]]=[s[c],s[a]]}return s}function Gu(i,s=!1){if(!i)return null;const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i);if(!a)return null;const c=Number(a[1]),d=Number(a[2]),p=Number(a[3]),f=s?new Date(c,d-1,p,23,59,59,999):new Date(c,d-1,p,0,0,0,0);return f.getFullYear()!==c||f.getMonth()!==d-1||f.getDate()!==p?null:f.getTime()}function Xu(i){if(!i.config.useDailyTarget)return Math.max(1,i.config.customCount||20);try{const s=localStorage.getItem("qingxue-daily-target"),a=Number(s);if(Number.isFinite(a)&&a>0)return a}catch{}return 20}async function yy(i){const[s,a]=await Promise.all([rr(),cs()]),c=new Map(a.map(j=>[j.wordId,j]));let d=[...s];if(i.config.source==="categories"){const j=i.config.categoryIds??[];if(j.length===0)return{words:[],wordTypes:{},targetCount:Xu(i)};const S=await Promise.all(j.map(N=>Kp(N))),w=new Set(S.flatMap(N=>N.map(C=>C.wordId)));d=d.filter(N=>w.has(N.wordId))}if(i.config.source==="recent"){d=d.filter(N=>N.dictionaryId==="personal");const j=Gu(i.config.recentStartDate),S=Gu(i.config.recentEndDate,!0);d=d.filter(N=>!(j!==null&&N.createdAt<j||S!==null&&N.createdAt>S)),d.sort((N,C)=>C.createdAt-N.createdAt);const w=i.config.recentFilter==="custom"?Math.max(1,i.config.recentCount||20):Number(i.config.recentFilter);d=d.slice(0,Number.isFinite(w)&&w>0?w:20)}const p=Date.now(),f=[],h={};for(const j of d){const S=c.get(j.wordId);if(!S){f.push(j),h[j.wordId]="new";continue}S.masteryStatus!=="familiar"&&(S.nextReviewAt===null||S.nextReviewAt>p||(f.push(j),h[j.wordId]="review"))}if(i.config.order==="random"){const j=my(f);f.length=0,f.push(...j)}else i.config.source!=="recent"&&f.sort((j,S)=>j.createdAt-S.createdAt);const m=Xu(i),y=f.slice(0,m),x={};for(const j of y)x[j.wordId]=h[j.wordId];return{words:y,wordTypes:x,targetCount:m}}async function xy(){const i=await ds();return(i==null?void 0:i.completedAt)!==void 0?null:await nh()??null}async function wy(i){const s=await ds();if((s==null?void 0:s.completedAt)!==void 0)throw new Error("今天已经完成正式学习，请使用自由记忆模式");const a=await nh();if(a)return a;const c=await yy(i);if(c.words.length===0)throw new Error("当前没有符合条件的学习单词");return uy({wordIds:c.words.map(d=>d.wordId),mode:i.config.mode,source:i.config.source,categoryIds:i.config.categoryIds,order:i.config.order,targetCount:c.targetCount,wordTypes:c.wordTypes})}async function rh(i,s){await Be(W.learningSessions,"readwrite",a=>{const c=a.objectStore(W.learningSessions),d=Ml(c,i);d.onsuccess=()=>{const p=d.result;if(!p||p.status!=="active"){a.abort();return}p.currentIndex=Math.max(0,Math.min(Math.floor(s),p.wordIds.length)),p.updatedAt=Date.now(),c.put(p)}})}async function vy(i,s,a){let c;return await Be([W.learningSessions,W.words,W.reviewRecords,W.dailyRecords],"readwrite",d=>{const p=d.objectStore(W.learningSessions),f=d.objectStore(W.words),h=d.objectStore(W.reviewRecords),m=d.objectStore(W.dailyRecords),y=Ml(p,i);y.onsuccess=()=>{const x=y.result;if(!x||x.status!=="active"){d.abort();return}const j=x.wordIds.indexOf(s);if(j===-1||j>x.currentIndex){d.abort();return}const S=f.get(s),w=iy(h,s);let N=!1,C=!1,E,q;const P=()=>{var ie;if(!N||!C)return;if(!E){d.abort();return}const O=Date.now(),Y=!th(x.answers,s);Y&&(x.reviewSnapshots||(x.reviewSnapshots={}),x.reviewSnapshots[s]=q?{...q}:null);const M=((ie=x.reviewSnapshots)==null?void 0:ie[s])??null,U=(M==null?void 0:M.reviewCount)||0;let ee,F=(M==null?void 0:M.intervalIndex)||0,$;a==="familiar"?(ee="familiar",$=null):a==="known"?(ee="review",F=Math.min(((M==null?void 0:M.intervalIndex)||0)+1,Qu.length-1),$=O+Qu[F]*Ju):(ee="learning",F=0,$=O+Ju);const K=U+(M?1:0),oe={wordId:s,firstLearnedAt:(M==null?void 0:M.firstLearnedAt)||O,lastLearnedAt:O,reviewCount:K,intervalIndex:F,nextReviewAt:$,masteryStatus:ee};sy(h,oe),Y&&py(m,Bl(),M?"reviewCount":"newWords"),x.answers[s]=a,j===x.currentIndex&&(x.currentIndex=Math.min(x.currentIndex+1,x.wordIds.length)),x.updatedAt=O,p.put(x),c=x};S.onsuccess=()=>{E=S.result,N=!0,P()},w.onsuccess=()=>{q=w.result,C=!0,P()},S.onerror=()=>{d.abort()},w.onerror=()=>{d.abort()}},y.onerror=()=>{d.abort()}},()=>{if(!c)throw new Error("学习反馈保存失败");return c}),c}async function Zu(i){let s;return await Be([W.learningSessions,W.learningHistory,W.dailyRecords],"readwrite",a=>{const c=a.objectStore(W.learningSessions),d=a.objectStore(W.learningHistory),p=a.objectStore(W.dailyRecords),f=Ml(c,i);f.onsuccess=()=>{const h=f.result;if(!h||h.status!=="active"){a.abort();return}const m=h.wordIds.every(w=>th(h.answers,w));if(h.currentIndex<h.wordIds.length||!m){a.abort();return}const y=h.wordIds.map(w=>h.answers[w]),x=Date.now(),j=h.wordIds.filter(w=>h.wordTypes[w]==="new").length,S=h.wordIds.filter(w=>h.wordTypes[w]==="review").length;s={id:h.id,totalWords:h.wordIds.length,newWords:j,reviewWords:S,familiarCount:y.filter(w=>w==="familiar").length,knownCount:y.filter(w=>w==="known").length,forgottenCount:y.filter(w=>w==="forgotten").length,startedAt:h.startedAt,completedAt:x,durationMs:x-h.startedAt},h.status="completed",h.updatedAt=x,h.completedAt=x,c.put(h),gy(d,s),hy(p,{targetCount:h.targetCount,completedCount:h.wordIds.length,wordIds:[...h.wordIds],completedAt:x})},f.onerror=()=>{a.abort()}},()=>{if(!s)throw new Error("学习结果保存失败");return s}),s}async function ky(i,s){await rh(i,s)}async function by(){const i=await ds();if((i==null?void 0:i.completedAt)===void 0||!i.wordIds||i.wordIds.length===0)return[];const s=await rr(),a=new Map(s.map(c=>[c.wordId,c]));return i.wordIds.map(c=>a.get(c)).filter(c=>c!==void 0)}async function Wl(){const[i,s,a]=await Promise.all([rr(),cs(),ds()]),c=new Set(i.map(p=>p.wordId)),d=s.filter(p=>c.has(p.wordId)).length;return{totalWords:i.length,learnedWords:d,todayNewWords:(a==null?void 0:a.newWords)??0,todayReviewCount:(a==null?void 0:a.reviewCount)??0,todayTargetCount:(a==null?void 0:a.targetCount)??0,todayCompletedCount:(a==null?void 0:a.completedCount)??0,todayCompleted:(a==null?void 0:a.completedAt)!==void 0}}const ih="qingxue-memory-modes";function jy(){const i=localStorage.getItem(ih);if(!i)return[];try{const s=JSON.parse(i);if(!Array.isArray(s))throw new Error("记忆模式数据格式不正确");return s}catch(s){throw s instanceof SyntaxError?new Error("记忆模式数据解析失败，请检查本地存储"):s}}function Pt(i){if(!Array.isArray(i))throw new Error("记忆模式数据必须是数组");localStorage.setItem(ih,JSON.stringify(i))}const Fn=5,oh={mode:"image",source:"all",categoryIds:[],order:"random",useDailyTarget:!0,customCount:20,recentFilter:"20",recentCount:20,recentStartDate:"",recentEndDate:""},Sy="默认记忆模式";function sh(){const i=Date.now();return{id:crypto.randomUUID(),name:Sy,isDefault:!0,config:{...oh,categoryIds:[]},createdAt:i,updatedAt:i}}function us(i){if(i.length===0)return[];const s=i.findIndex(a=>a.isDefault);return i.map((a,c)=>({...a,isDefault:s===-1?c===0:c===s,config:{...a.config,categoryIds:[...a.config.categoryIds]}}))}function ir(){const i=jy();if(i.length===0){const c=sh();return Pt([c]),[c]}const s=us(i);return s.some((c,d)=>c.isDefault!==i[d].isDefault)&&Pt(s),s}function Cy(){const i=ir();return i.find(s=>s.isDefault)??i[0]}function zy(i,s=oh){const a=i.trim();if(!a)throw new Error("记忆模式名称不能为空");const c=ir();if(c.length>=Fn)throw new Error(`最多只能创建 ${Fn} 个记忆模式`);if(c.some(h=>h.name===a))throw new Error("记忆模式名称已存在");const d=Date.now(),p={id:crypto.randomUUID(),name:a,isDefault:c.length===0,config:{...s,categoryIds:[...s.categoryIds]},createdAt:d,updatedAt:d},f=us([...c,p]);return Pt(f),f.find(h=>h.id===p.id)}function _y(i,s){const a=ir(),c=a.findIndex(m=>m.id===i);if(c===-1)throw new Error("记忆模式不存在");const d=a[c],p=s.name===void 0?d.name:s.name.trim();if(!p)throw new Error("记忆模式名称不能为空");if(a.some(m=>m.id!==i&&m.name===p))throw new Error("记忆模式名称已存在");const f={...d,name:p,config:s.config?{...d.config,...s.config,categoryIds:s.config.categoryIds?[...s.config.categoryIds]:[...d.config.categoryIds]}:{...d.config,categoryIds:[...d.config.categoryIds]},updatedAt:Date.now()},h=[...a];return h[c]=f,Pt(us(h)),f}function Ny(i){const s=ir(),a=s.find(y=>y.id===i);if(!a)throw new Error("要复制的记忆模式不存在");if(s.length>=Fn)throw new Error(`最多只能创建 ${Fn} 个记忆模式`);const c=`${a.name}（副本）`;let d=c,p=2;for(;s.some(y=>y.name===d);)d=`${c}${p}`,p+=1;const f=Date.now(),h={...a,id:crypto.randomUUID(),name:d,isDefault:!1,config:{...a.config,categoryIds:[...a.config.categoryIds]},createdAt:f,updatedAt:f},m=[...s,h];return Pt(m),h}function Iy(i){const s=ir();if(!s.find(p=>p.id===i))throw new Error("记忆模式不存在");const c=Date.now(),d=s.map(p=>({...p,isDefault:p.id===i,updatedAt:p.id===i?c:p.updatedAt}));return Pt(d),d.find(p=>p.id===i)}function Hy(i){const s=ir(),a=s.find(d=>d.id===i);if(!a)throw new Error("记忆模式不存在");const c=s.filter(d=>d.id!==i);if(c.length>0){a.isDefault&&(c[0]={...c[0],isDefault:!0}),Pt(us(c));return}Pt([sh()])}function Ay({onNavigate:i}){const[s,a]=v.useState({totalWords:0,learnedWords:0,todayNewWords:0,todayReviewCount:0,todayTargetCount:0,todayCompletedCount:0,todayCompleted:!1}),[c,d]=v.useState(()=>{const y=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(y)&&y>=1&&y<=1e3?y:10});v.useEffect(()=>{let y=!1;const x=async()=>{try{const j=await Wl();y||a(j)}catch(j){console.error("首页统计读取失败：",j)}};return x(),window.addEventListener("focus",x),window.addEventListener("qingxue:words-change",x),window.addEventListener("qingxue:learning-change",x),()=>{y=!0,window.removeEventListener("focus",x),window.removeEventListener("qingxue:words-change",x),window.removeEventListener("qingxue:learning-change",x)}},[]),v.useEffect(()=>{const y=()=>{const x=Number(localStorage.getItem("qingxue-daily-target"));Number.isInteger(x)&&x>=1&&x<=1e3&&d(x)};return window.addEventListener("focus",y),window.addEventListener("qingxue:daily-target-change",y),()=>{window.removeEventListener("focus",y),window.removeEventListener("qingxue:daily-target-change",y)}},[]);const p=s.todayCompleted?s.todayCompletedCount:0,f=s.todayCompleted&&s.todayTargetCount>0?s.todayTargetCount:c,h=Math.min(p/Math.max(f,1)*100,100),m=s.todayCompleted;return t.jsxs("div",{className:"home-page",children:[t.jsxs("section",{className:"home-stats",children:[t.jsxs("div",{className:"home-stat",children:[t.jsx("div",{className:"stat-icon purple",children:t.jsx(bn,{size:17})}),t.jsxs("div",{children:[t.jsx("strong",{children:s.totalWords}),t.jsx("span",{children:"词库单词"})]})]}),t.jsx("div",{className:"stat-divider"}),t.jsxs("div",{className:"home-stat",children:[t.jsx("div",{className:"stat-icon green",children:t.jsx(ts,{size:17})}),t.jsxs("div",{children:[t.jsx("strong",{children:s.learnedWords}),t.jsx("span",{children:"已学习单词"})]})]})]}),t.jsxs("section",{className:"daily-card",children:[t.jsxs("div",{className:"daily-top",children:[t.jsxs("div",{children:[t.jsxs("div",{className:"daily-kicker",children:[t.jsx(am,{size:14}),"DAILY GOAL"]}),t.jsx("h2",{children:"今日学习计划"})]}),t.jsx("div",{className:"daily-date-icon",children:t.jsx(Xg,{size:19})})]}),t.jsxs("div",{className:"daily-number-row",children:[t.jsxs("div",{className:"daily-number",children:[t.jsx("strong",{children:p}),t.jsxs("span",{children:["/ ",f," 个"]})]}),t.jsxs("span",{className:"daily-percent",children:[Math.round(h),"%"]})]}),t.jsx("div",{className:"daily-progress",children:t.jsx("div",{className:"daily-progress-inner",style:{width:`${h}%`}})}),t.jsxs("div",{className:"daily-bottom",children:[t.jsx("span",{children:m?"太棒了，今天的计划已经完成！":`今天还需要学习 ${Math.max(f-p,0)} 个单词`}),m&&t.jsx(ts,{size:16})]})]}),t.jsxs("button",{className:"home-start-button",onClick:()=>i("learning"),children:[t.jsx("span",{className:"start-icon",children:t.jsx(bn,{size:21})}),t.jsxs("span",{className:"start-text",children:[t.jsx("strong",{children:"开始背单词"}),t.jsx("small",{children:"Let's start learning"})]}),t.jsx(Pu,{size:21,className:"start-arrow"})]}),t.jsxs("button",{className:"home-import",onClick:()=>i("import"),children:[t.jsx(Pp,{size:14}),t.jsx("span",{children:"导入单词"}),t.jsx(Pu,{size:13})]}),t.jsxs("div",{className:"home-footer",children:["轻学单词 ",t.jsx("span",{children:"·"})," 不求快，只求记得住。"]}),t.jsx("style",{children:`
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
      `})]})}const ah=[{id:"builtin:numbers",name:"数字",order:1,children:[{id:"builtin:numbers:cardinal",name:"基数词",order:1,file:"数字-基数词.json"},{id:"builtin:numbers:ordinal",name:"序数词",order:2},{id:"builtin:numbers:round",name:"整十数字",order:3},{id:"builtin:numbers:hundreds-thousands",name:"百位与千位",order:4},{id:"builtin:numbers:large-units",name:"大数单位",order:5},{id:"builtin:numbers:fractions",name:"分数",order:6},{id:"builtin:numbers:decimals",name:"小数",order:7},{id:"builtin:numbers:percentages",name:"百分数",order:8},{id:"builtin:numbers:math",name:"数学运算",order:9},{id:"builtin:numbers:quantities",name:"数量表达",order:10},{id:"builtin:numbers:approximations",name:"约数表达",order:11}]},{id:"builtin:vegetables",name:"蔬菜",order:2,file:"蔬菜-Vegetables.json",children:[{id:"builtin:vegetables:leafy",name:"叶菜类",order:1},{id:"builtin:vegetables:roots",name:"根茎类",order:2}]}],Ey={categories:ah},Dy=Object.freeze(Object.defineProperty({__proto__:null,categories:ah,default:Ey},Symbol.toStringTag,{value:"Module"})),lh=[],Ly={categories:lh},Ty=Object.freeze(Object.defineProperty({__proto__:null,categories:lh,default:Ly},Symbol.toStringTag,{value:"Module"})),Ry=Object.assign({"../configs/fixed/12-23.json":Dy,"../configs/pending/12-23.json":Ty});function Pl(i){return i.replace(/\\/g,"/").replace(/^\.\/+/,"")}function My(i){const s=Pl(i).split("/"),a=s.lastIndexOf("configs");if(a<0)return;const c=s[a+1];if(c==="fixed")return"fixed";if(c==="pending")return"pending"}function By(i){if(!i||typeof i!="object")return!1;const s=i;return typeof s.id=="string"&&s.id.trim().length>0&&typeof s.name=="string"&&s.name.trim().length>0}function Wy(i,s){if(!Array.isArray(i))throw new Error(`分类配置错误：${s} 的 categories 必须是数组。`);const a=(c,d,p)=>c.map((f,h)=>{if(!By(f))throw new Error(`分类配置错误：${s} 中 ${d}第 ${h+1} 项数据不完整。`);const m=f.children;if(m!==void 0&&!Array.isArray(m))throw new Error(`分类配置错误：${s} 中分类「${f.name}」的 children 必须是数组。`);if(f.order!==void 0&&(typeof f.order!="number"||!Number.isFinite(f.order)))throw new Error(`分类配置错误：${s} 中分类「${f.name}」的 order 必须是有效数字。`);if(f.file!==void 0&&typeof f.file!="string")throw new Error(`分类配置错误：${s} 中分类「${f.name}」的 file 必须是字符串。`);if(p>=2&&Array.isArray(m)&&m.length>0)throw new Error(`分类配置错误：${s} 中分类「${f.name}」超过两级，不允许继续添加子分类。`);return{...f,children:m?a(m,`${d}${f.name} / `,p+1):[]}});return a(i,"",1)}function os(i){const s=[],a=c=>{var d;for(const p of c)s.push(p),(d=p.children)!=null&&d.length&&a(p.children)};return a(i),s}function Py(i,s){const a=new Set;for(const c of os(i)){if(a.has(c.id))throw new Error(`${s}分类配置错误：分类 ID「${c.id}」重复。`);a.add(c.id)}}function ep(i){const s=Object.entries(Ry).filter(([c])=>My(c)===i).sort(([c],[d])=>c.localeCompare(d)),a=[];for(const[c,d]of s){const p=Pl(c).split("/").pop()??c,f=d.default;if(!f||typeof f!="object"||!Array.isArray(f.categories))throw new Error(`分类配置错误：${p} 必须使用 { "categories": [...] } 结构。`);const h=Wy(f.categories,p);a.push(...h)}return Py(a,i==="fixed"?"系统":"待确认"),a}function np(i,s){const a=new Set(os(i).map(c=>c.id));for(const c of os(s))if(a.has(c.id))throw new Error(`分类配置错误：分类 ID「${c.id}」同时存在于 fixed 和 pending 中，请保证全局唯一。`)}function Ol(i){const s=ep(i),c=ep(i==="fixed"?"pending":"fixed");return i==="fixed"?np(s,c):np(c,s),s}function Oy(){return Ol("fixed")}function Fy(){return Ol("pending")}function ch(i){return os(Ol(i))}function $y(){return ch("fixed")}function qy(i){return $y().find(s=>s.id===i)}function Uy(i){return ch("pending").find(s=>s.id===i)}async function dh(i){if(typeof i!="string"||!i.trim())throw new Error("内置分类单词文件路径不能为空。");const s=Pl(i.trim());if(s.startsWith("/")||s.split("/").some(c=>c===".."||c===""))throw new Error(`内置分类单词文件路径无效：${i}`);if(s==="categories.json"||s.endsWith("/categories.json"))throw new Error("分类配置文件不能作为单词词库加载。");const a=Vm(s);if(!a)throw new Error(`找不到内置分类单词文件：${s}`);return a.words}async function Vy(i){const s=qy(i);if(!s)throw new Error(`找不到正式系统分类：${i}`);return s.file?dh(s.file):[]}async function Yy(i){const s=Uy(i);if(!s)throw new Error(`找不到待确认分类：${i}`);return s.file?dh(s.file):[]}function Ky(i){return i==="fixed"?"builtin":"pending"}function Qy(i,s,a=null){return{id:i.id,name:i.name,parentId:a,source:Ky(s),order:i.order??0}}function uh(i,s){const a=[],c=(d,p)=>{var f;for(const h of d)a.push(Qy(h,s,p)),(f=h.children)!=null&&f.length&&c(h.children,h.id)};return c(i,null),a}function Jy(i){return uh(i,"fixed")}function Fl(i){return{id:i.id,name:i.name,parentId:i.parentId??null,source:"user",order:i.order??0,createdAt:i.createdAt,updatedAt:i.updatedAt}}function $l(i){try{i.abort()}catch{}}async function Gy(){const i=await Tn();return new Promise((s,a)=>{const c=i.transaction(W.userCategories,"readonly"),p=c.objectStore(W.userCategories).getAll();let f=[];p.onsuccess=()=>{f=p.result.map(Fl).sort((h,m)=>h.parentId!==m.parentId?(h.parentId??"").localeCompare(m.parentId??""):h.order-m.order)},p.onerror=()=>{a(p.error??new Error("读取自建分类失败"))},c.oncomplete=()=>{s(f)},c.onerror=()=>{a(c.error??new Error("读取自建分类失败"))},c.onabort=()=>{a(c.error??new Error("读取自建分类失败"))}})}async function Xy(i){const s=await Tn();return new Promise((a,c)=>{const d=s.transaction(W.userCategories,"readonly"),f=d.objectStore(W.userCategories).get(i);let h;f.onsuccess=()=>{const m=f.result;h=m?Fl(m):void 0},f.onerror=()=>{c(f.error??new Error("读取分类失败"))},d.oncomplete=()=>{a(h)},d.onerror=()=>{c(d.error??new Error("读取分类失败"))},d.onabort=()=>{c(d.error??new Error("读取分类失败"))}})}async function Zy(i){const s=i.name.trim();if(!s)throw new Error("分类名称不能为空");const a=await Tn();return new Promise((c,d)=>{const p=a.transaction(W.userCategories,"readwrite"),f=p.objectStore(W.userCategories),h=Date.now(),m={id:crypto.randomUUID(),name:s,parentId:i.parentId??null,source:"user",order:i.order??0,createdAt:h,updatedAt:h};let y;const x=S=>{y=new Error(S),$l(p)},j=()=>{const S=f.add(m);S.onerror=()=>{x("创建分类失败")}};if(m.parentId){const S=f.get(m.parentId);S.onsuccess=()=>{const w=S.result;if(!w){x("父分类不存在");return}if(w.source!=="user"){x("只能在自建分类下创建子分类");return}if(w.parentId!==null){x("子分类下面不能继续创建分类");return}j()},S.onerror=()=>{x("检查父分类失败")}}else j();p.oncomplete=()=>{c(m)},p.onerror=()=>{},p.onabort=()=>{d(y??p.error??new Error("创建分类失败"))}})}async function ex(i){const s=await Tn();return new Promise((a,c)=>{const d=s.transaction(W.userCategories,"readwrite"),p=d.objectStore(W.userCategories);let f,h;const m=x=>{h=new Error(x),$l(d)},y=p.get(i.id);y.onsuccess=()=>{var w;const x=y.result;if(!x){m("分类不存在");return}if(x.source!=="user"){m("不能修改系统内置分类");return}const j=(w=i.name)==null?void 0:w.trim();if(i.name!==void 0&&!j){m("分类名称不能为空");return}f={...x,name:j??x.name,order:i.order??x.order,updatedAt:Date.now()};const S=p.put(f);S.onerror=()=>{m("更新分类失败")}},y.onerror=()=>{m("读取分类失败")},d.oncomplete=()=>{if(!f){c(new Error("分类更新失败"));return}a(Fl(f))},d.onerror=()=>{},d.onabort=()=>{c(h??d.error??new Error("更新分类失败"))}})}async function nx(i){const s=await Tn();return new Promise((a,c)=>{const d=s.transaction([W.userCategories,W.categoryWords],"readwrite"),p=d.objectStore(W.userCategories),f=d.objectStore(W.categoryWords);let h;const m=x=>{h=new Error(x),$l(d)},y=p.get(i);y.onsuccess=()=>{const x=y.result;if(!x){m("分类不存在");return}if(x.source!=="user"){m("不能删除系统内置分类");return}const j=p.index("parentId").getAll(i);j.onsuccess=()=>{if(j.result.length>0){m("该分类还有子分类，请先处理子分类");return}const S=f.index("categoryId").openCursor(i);S.onsuccess=()=>{const w=S.result;if(w){w.delete(),w.continue();return}p.delete(i)},S.onerror=()=>{m("删除分类单词关联失败")}},j.onerror=()=>{m("检查子分类失败")}},y.onerror=()=>{m("读取分类失败")},d.oncomplete=()=>{a()},d.onerror=()=>{},d.onabort=()=>{c(h??d.error??new Error("删除分类失败"))}})}const tx={getAll:Gy,getById:Xy,create:Zy,update:ex,delete:nx};function ph(i){return new Promise((s,a)=>{i.onsuccess=()=>{s(i.result)},i.onerror=()=>{a(i.error??new Error("读取分类单词关联失败"))}})}function rx(i){return new Promise((s,a)=>{i.oncomplete=()=>{s()},i.onerror=()=>{a(i.error??new Error("分类单词关联事务执行失败"))},i.onabort=()=>{a(i.error??new Error("分类单词关联事务已回滚"))}})}async function ix(i){const d=(await Tn()).transaction(W.categoryWords,"readonly").objectStore(W.categoryWords).index("categoryId").getAll(i);return(await ph(d)).sort((f,h)=>(f.order??0)-(h.order??0))}async function ox(i){const d=(await Tn()).transaction(W.categoryWords,"readonly").objectStore(W.categoryWords).index("wordId").getAll(i);return ph(d)}async function sx(i){await hh([i])}async function hh(i){await ql(i,[])}async function ax(i,s){await fh([{wordId:i,categoryId:s}])}async function fh(i){await ql([],i)}async function ql(i,s){if(i.length===0&&s.length===0)return;const c=(await Tn()).transaction(W.categoryWords,"readwrite"),d=rx(c),p=c.objectStore(W.categoryWords);try{const f=new Map;for(const m of s){const y=JSON.stringify([m.categoryId,m.wordId]);f.set(y,m)}const h=new Map;for(const m of i){const y=JSON.stringify([m.categoryId,m.wordId]);h.set(y,m)}for(const m of f.values())p.delete([m.categoryId,m.wordId]);for(const m of h.values()){const y=p.get([m.categoryId,m.wordId]);y.onsuccess=()=>{if(y.result===void 0)try{p.put(m)}catch{try{c.abort()}catch{}}}}}catch(f){try{c.abort()}catch{}throw f}await d}const gh={getWordsByCategoryId:ix,getCategoriesByWordId:ox,addRelation:sx,removeRelation:ax,addRelations:hh,removeRelations:fh,moveRelations:ql};function lx(i){const{userCategoryRepository:s,categoryWordRepository:a}=i;async function c(){const N=Oy();return Jy(N)}async function d(){const N=Fy();return uh(N,"pending")}async function p(){return s.getAll()}async function f(){const[N,C,E]=await Promise.all([c(),d(),p()]);return[...N,...C,...E]}async function h(N){const[C,E]=await Promise.all([c(),d()]),q=C.find(O=>O.id===N);if(q)return q;const P=E.find(O=>O.id===N);return P||s.getById(N)}async function m(N){return(await f()).filter(E=>E.parentId===N)}async function y(N){const C=N.name.trim();if(!C)throw new Error("分类名称不能为空。");if(N.parentId){const E=await h(N.parentId);if(!E)throw new Error("父分类不存在。");if(E.parentId!==null)throw new Error("子分类下面不能继续创建分类。");if((await m(E.id)).length===0&&(await a.getWordsByCategoryId(E.id)).length>0)throw new Error("该大分类已有单词，请使用 createFirstChild() 并选择单词处理方式。")}return s.create({...N,name:C})}async function x(N){const C=N.name.trim();if(!C)throw new Error("分类名称不能为空。");const E=await h(N.parentId);if(!E)throw new Error("父分类不存在。");if(E.parentId!==null)throw new Error("只能在大分类下面创建子分类。");if((await m(E.id)).length>0)throw new Error("该大分类已经有子分类，不能使用首次创建流程。");const P=await a.getWordsByCategoryId(E.id);let O=[];switch(N.strategy){case"move-all":{O=P;break}case"keep-all":{O=[];break}case"select":{const M=[...new Set(N.selectedWordIds??[])];if(M.length===0)throw new Error("请至少选择一个需要移入子分类的单词。");const U=new Map(P.map(F=>[F.wordId,F]));if(M.filter(F=>!U.has(F)).length>0)throw new Error("部分所选单词不属于当前大分类，请刷新后重试。");O=M.map(F=>U.get(F));break}default:throw new Error("无效的单词处理策略。")}const Y=await s.create({name:C,parentId:E.id});try{if(O.length>0){const M=O.map(ee=>({...ee,categoryId:Y.id})),U=O.map(ee=>({wordId:ee.wordId,categoryId:E.id}));await a.moveRelations(M,U)}return Y}catch(M){try{await s.delete(Y.id)}catch{throw new Error("单词迁移失败，且新建的子分类未能自动清理，请检查分类数据。")}throw M}}async function j(N){var E;const C=await h(N.id);if(!C)throw new Error("分类不存在。");if(C.source!=="user")throw new Error("系统分类和待确认分类不允许修改。");if(N.name!==void 0&&!N.name.trim())throw new Error("分类名称不能为空。");return s.update({...N,name:(E=N.name)==null?void 0:E.trim()})}async function S(N){const C=await h(N);if(!C)throw new Error("分类不存在。");if(C.source!=="user")throw new Error("系统分类和待确认分类不允许删除。");if((await m(N)).length>0)throw new Error("该分类仍有子分类，请先处理子分类。");await s.delete(N)}async function w(N){const C=await h(N);return!C||C.source!=="user"?!1:(await m(N)).length===0}return{getBuiltinCategories:c,getPendingCategories:d,getUserCategories:p,getAllCategories:f,getCategoryById:h,getChildCategories:m,createCategory:y,createFirstChild:x,updateCategory:j,deleteCategory:S,canDeleteCategory:w}}function cx(i){const{repository:s,getCategories:a,getCategoryTree:c}=i;async function d(S){return s.getWordsByCategoryId(S)}async function p(S){return s.getCategoriesByWordId(S)}async function f(S,w,N){if(!S.trim())throw new Error("单词 ID 不能为空");if(!(await a()).some(Y=>Y.id===w))throw new Error("目标分类不存在");if((await s.getCategoriesByWordId(S)).some(Y=>Y.categoryId===w))return;const O={wordId:S,categoryId:w,level:N==null?void 0:N.level,order:N==null?void 0:N.order,createdAt:Date.now()};await s.addRelation(O)}async function h(S,w){await s.removeRelation(S,w)}async function m(S){const{wordIds:w,targetCategoryId:N,sourceCategoryIds:C=[],keepOriginal:E=!1}=S,q=[...new Set(w.filter(F=>F.trim()))],P=[...new Set(C)];if(q.length===0)return;if(!N)throw new Error("目标分类不能为空");if(P.includes(N))throw new Error("目标分类不能同时作为来源分类");const O=await a(),Y=new Map(O.map(F=>[F.id,F]));if(!Y.has(N))throw new Error("目标分类不存在");for(const F of P)if(!Y.has(F))throw new Error(`来源分类不存在：${F}`);const M=await Promise.all(q.map(async F=>({wordId:F,relations:await s.getCategoriesByWordId(F)}))),U=[],ee=[];for(const F of M){const{wordId:$,relations:K}=F;if(K.some(ie=>ie.categoryId===N)||U.push({wordId:$,categoryId:N,createdAt:Date.now()}),!E)for(const ie of K)P.includes(ie.categoryId)&&ee.push({wordId:$,categoryId:ie.categoryId})}await s.moveRelations(U,ee)}function y(S,w){for(const N of S){if(N.category.id===w)return N;const C=y(N.children,w);if(C)return C}}function x(S){const w=[S.category.id];for(const N of S.children)w.push(...x(N));return w}async function j(S){const w=await c(),N=y(w,S);if(!N)throw new Error("分类不存在");const C=x(N),E=await Promise.all(C.map(P=>s.getWordsByCategoryId(P))),q=new Map;for(const P of E)for(const O of P)q.has(O.wordId)||q.set(O.wordId,O);return Array.from(q.values())}return{getWordsByCategory:d,getCategoriesByWord:p,addWordToCategory:f,removeWordFromCategory:h,moveWords:m,getWordsByCategoryTree:j}}function dx(i){return i.trim().toLowerCase()}function ux(i,s){return{wordId:i.wordId,word:i.word,phonetic:i.phonetic,meaning:i.meaning,partOfSpeech:i.partOfSpeech,example:i.example,exampleTranslation:i.exampleTranslation,audioUrl:i.audioUrl,pronunciationHint:i.pronunciationHint,visualHint:i.visualHint,notes:i.notes,image:i.image,conversations:i.conversations,frequencyLevel:i.frequencyLevel,level:s.level,order:s.order}}function tp(i,s,a,c){var f;const d=dx(i.word),p=(f=i.categories)==null?void 0:f.find(h=>h.name===a);return{wordId:`${s}:${d}`,word:i.word,phonetic:i.phonetic,meaning:i.meaning,partOfSpeech:i.partOfSpeech,pronunciationHint:i.pronunciationHint,image:i.image,conversations:i.conversations,frequencyLevel:i.frequencyLevel,level:p==null?void 0:p.level,order:c}}function px(i){const{getCategories:s,categoryWordService:a}=i;async function c(x){const S=(await s()).find(w=>w.id===x);if(!S)throw new Error("分类不存在");return S}async function d(x){const j=await a.getWordsByCategory(x);return(await Promise.all(j.map(async w=>{const N=await is(w.wordId);if(N)return ux(N,w)}))).filter(w=>w!==void 0)}async function p(x){return(await Vy(x.id)).map((S,w)=>tp(S,"builtin",x.name,w))}async function f(x){return(await Yy(x.id)).map((S,w)=>tp(S,"pending",x.name,w))}async function h(x){const j=await c(x);switch(j.source){case"user":return d(x);case"builtin":return p(j);case"pending":return f(j);default:throw new Error("不支持的分类来源")}}async function m(x){const j=await s(),S=j.find(E=>E.id===x);if(!S)throw new Error("分类不存在");const w=S.source,N=[S.id];function C(E){const q=j.filter(P=>P.parentId===E&&P.source===w);for(const P of q)N.push(P.id),C(P.id)}return C(S.id),N}async function y(x){const j=await m(x),S=await Promise.all(j.map(N=>h(N))),w=new Map;for(const N of S)for(const C of N)w.has(C.wordId)||w.set(C.wordId,C);return Array.from(w.values())}return{getWordsByCategory:h,getWordsByCategoryTree:y}}function hx(i){const s=new Map;for(const d of i){if(s.has(d.id))throw new Error(`分类 ID 重复：${d.id}`);s.set(d.id,{category:d,children:[],ownWordCount:0,totalWordCount:0})}const a=[];for(const d of i){const p=s.get(d.id);if(d.parentId===null){a.push(p);continue}const f=s.get(d.parentId);if(!f)throw new Error(`分类「${d.name}」的父分类不存在：${d.parentId}`);f.children.push(p)}const c=d=>{d.sort((p,f)=>p.category.order-f.category.order);for(const p of d)c(p.children)};return c(a),a}const gt=lx({userCategoryRepository:tx,categoryWordRepository:gh}),ss=cx({repository:gh,getCategories:()=>gt.getAllCategories(),getCategoryTree:async()=>{const i=await gt.getAllCategories();return hx(i)}}),fx=px({getCategories:()=>gt.getAllCategories(),categoryWordService:ss});function gx(i,s){const a=new Map;for(const h of i){if(a.has(h.id))throw new Error(`发现重复的分类 ID：${h.id}`);a.set(h.id,{category:h,children:[],ownWordCount:0,totalWordCount:0,ownWordIds:[],wordIds:[]})}const c=new Map;for(const h of s){if(!a.has(h.categoryId)||!h.wordId)continue;let m=c.get(h.categoryId);m||(m=new Set,c.set(h.categoryId,m)),m.add(h.wordId)}for(const[h,m]of c){const y=a.get(h);y&&(y.ownWordIds=Array.from(m),y.ownWordCount=y.ownWordIds.length)}const d=[];for(const h of a.values()){const{parentId:m}=h.category;if(m===null){d.push(h);continue}const y=a.get(m);y&&y.children.push(h)}const p=h=>{h.sort((m,y)=>{const x=(m.category.order??0)-(y.category.order??0);return x!==0?x:m.category.name.localeCompare(y.category.name,"zh-CN")});for(const m of h)p(m.children)};p(d);const f=h=>{const m=new Set(h.ownWordIds);for(const y of h.children){const x=f(y);for(const j of x)m.add(j)}return h.wordIds=Array.from(m),h.totalWordCount=h.wordIds.length,m};for(const h of d)f(h);return d}function mx(i,s){const a=s.trim().toLocaleLowerCase();if(!a)return i;const c=d=>{const p=[];for(const f of d){if(f.category.name.toLocaleLowerCase().includes(a)){p.push(f);continue}const m=c(f.children);m.length>0&&p.push({...f,children:m})}return p};return c(i)}function yx({categories:i,onPreviewCategory:s,onOpenCategory:a,onStudyCategory:c,onAddChild:d,onDeleteCategory:p}){const[f,h]=v.useState(null),[m,y]=v.useState(null),x=f??new Set,j=w=>{h(N=>{const C=new Set(N??[]);return C.has(w)?C.delete(w):C.add(w),C})};v.useEffect(()=>{if(!m)return;const w=C=>{const E=C.target;E instanceof Element&&!E.closest(".category-menu-wrapper")&&y(null)},N=C=>{C.key==="Escape"&&y(null)};return document.addEventListener("pointerdown",w),document.addEventListener("keydown",N),()=>{document.removeEventListener("pointerdown",w),document.removeEventListener("keydown",N)}},[m]);const S=(w,N=0)=>{const C=N===0,E=w.category.source==="user",q=x.has(w.category.id),P=w.children.length>0,O=m===w.category.id;return t.jsxs("div",{className:`category-tree-node ${C?"is-parent":"is-child"}`,children:[t.jsxs("div",{className:"category-row",children:[t.jsx("div",{className:"category-row-main",children:C?t.jsxs("div",{className:"category-row-title",children:[t.jsx("span",{className:"category-folder-icon",children:t.jsx(Rp,{size:19})}),t.jsx("span",{className:"category-name",children:w.category.name})]}):t.jsx("div",{className:"category-child-info",children:t.jsx("div",{className:"category-child-text",children:t.jsx("span",{className:"category-name",children:w.category.name})})})}),t.jsxs("div",{className:"category-row-actions",children:[t.jsx("button",{type:"button",className:"category-action-button",title:"预览单词","aria-label":`预览${w.category.name}的单词`,onClick:()=>s(w.category),children:t.jsx(Qg,{size:16})}),t.jsx("button",{type:"button",className:"category-action-button",title:"查看详情","aria-label":`查看${w.category.name}详情`,onClick:()=>a(w.category.id),children:t.jsx(Kg,{size:15})}),t.jsx("button",{type:"button",className:"category-action-button study",title:"开始学习","aria-label":`学习${w.category.name}`,onClick:()=>c(w.category.id),children:t.jsx(Zg,{size:17})}),C&&P&&t.jsx("button",{type:"button",className:"category-expand-button",onClick:()=>j(w.category.id),"aria-label":q?"收起子分类":"展开子分类",title:q?"收起子分类":"展开子分类",children:q?t.jsx(Ir,{size:17}):t.jsx(Si,{size:17})}),E&&C&&t.jsxs("div",{className:"category-menu-wrapper",children:[t.jsx("button",{type:"button",className:`category-more-button ${O?"active":""}`,"aria-label":"更多操作","aria-expanded":O,title:"更多操作",onClick:()=>{y(Y=>Y===w.category.id?null:w.category.id)},children:t.jsx(Yg,{size:19})}),O&&t.jsx(xx,{node:w,hasChildren:P,onAddChild:()=>{y(null),d(w.category)},onDelete:()=>{y(null),p(w)}})]}),E&&!C&&t.jsx("button",{type:"button",className:"category-delete-button",title:"删除子分类","aria-label":`删除分类 ${w.category.name}`,onClick:()=>p(w),children:t.jsx(Xn,{size:16})})]})]}),C&&q&&P&&t.jsx("div",{className:"category-children",children:w.children.map(Y=>S(Y,N+1))})]},w.category.id)};return i.length===0?null:t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"category-tree",children:i.map(w=>S(w))}),t.jsx("style",{children:`
        .category-tree,
        .category-tree * {
          box-sizing: border-box;
        }

        .category-tree {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .category-tree-node {
          min-width: 0;
        }

        .category-tree-node.is-parent {
          padding: 7px;
          background: #fff;
          border: 1px solid #f0edf6;
          border-radius: 19px;
          box-shadow: 0 5px 20px rgba(52, 44, 90, .035);
          transition: border-color .2s, box-shadow .2s;
        }

        .category-tree-node.is-parent:hover {
          border-color: #e4ddf4;
          box-shadow: 0 7px 22px rgba(52, 44, 90, .055);
        }

        .category-row {
          min-height: 62px;
          padding: 9px 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .category-row-main {
          min-width: 0;
          flex: 1;
        }

        .category-row-title {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .category-folder-icon {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: #f1edff;
          color: #8d78d2;
        }

        .category-name {
          color: #302b3c;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .category-row-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 3px;
          flex-shrink: 0;
        }

        .category-action-button {
          width: 31px;
          height: 31px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: #a09aaf;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .category-action-button:hover {
          background: #f1edff;
          color: #8975d0;
        }

        .category-action-button.study:hover {
          background: #edf7f1;
          color: #579875;
        }

        .category-expand-button,
        .category-more-button {
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: #a09aaf;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .category-expand-button:hover,
        .category-more-button:hover,
        .category-more-button.active {
          background: #f1edff;
          color: #8975d0;
        }

        .category-menu-wrapper {
          position: relative;
          flex-shrink: 0;
        }

        .category-action-menu {
          position: absolute;
          z-index: 30;
          top: calc(100% + 7px);
          right: 0;
          width: 142px;
          padding: 5px;
          display: flex;
          flex-direction: column;
          gap: 3px;
          border: 1px solid #eeeaf5;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 8px 26px rgba(52, 44, 90, .13);
          animation: category-menu-appear .15s ease;
        }

        .category-menu-item {
          width: 100%;
          min-height: 37px;
          padding: 0 10px;
          display: flex;
          align-items: center;
          gap: 9px;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: #5d586d;
          font-family: inherit;
          font-size: 12px;
          text-align: left;
          cursor: pointer;
          transition: background .18s, color .18s;
        }

        .category-menu-item:hover {
          background: #f5f2fc;
          color: #8975d0;
        }

        .category-menu-item.delete {
          color: #c96b68;
        }

        .category-menu-item.delete:hover {
          background: #fff3f2;
          color: #bd5551;
        }

        .category-menu-item:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        @keyframes category-menu-appear {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .category-children {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin: 7px;
          padding: 5px 0;
          border-left: none;
        }

        .category-tree-node.is-child {
          min-width: 0;
          padding: 4px 7px;
          border: 1px solid #f0edf6;
          border-radius: 13px;
          background: #fcfbfe;
          transition: background .2s, border-color .2s, box-shadow .2s;
        }

        .category-tree-node.is-child:hover {
          background: #faf8fe;
          border-color: #e9e2f5;
          box-shadow: 0 3px 12px rgba(52, 44, 90, .035);
        }

        .category-tree-node.is-child .category-row {
          min-height: 58px;
          padding: 6px 5px;
          gap: 8px;
        }

        .category-child-info {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .category-child-text {
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .category-tree-node.is-child .category-name {
          font-size: 13px;
          font-weight: 650;
        }

        .category-delete-button {
          width: 33px;
          height: 33px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: #b5b0bf;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .category-delete-button:hover {
          background: #fff0f0;
          color: #d66b6b;
        }

        @media (max-width: 768px) {
          .category-tree {
            gap: 11px;
          }

          .category-tree-node.is-parent {
            padding: 5px;
            border-radius: 16px;
          }

          .category-row {
            padding: 8px 6px;
            gap: 6px;
          }

          .category-children {
            margin-left: 30px;
            padding-left: 9px;
          }
        }

        @media (max-width: 480px) {
          .category-row {
            gap: 4px;
          }

          .category-folder-icon {
            width: 31px;
            height: 31px;
          }

          .category-row-title {
            gap: 7px;
          }

          .category-name {
            font-size: 13px;
          }

          .category-row-actions {
            gap: 0;
          }

          .category-action-button {
            width: 27px;
            height: 29px;
          }

          .category-parent-actions {
            gap: 1px;
          }

          .category-expand-button,
          .category-more-button {
            width: 29px;
            height: 29px;
          }

          .category-children {
            margin: 6px 2px;
            padding: 0;
            gap: 7px;
          }

          .category-tree-node.is-child {
            padding: 4px;
            border-radius: 11px;
          }

          .category-tree-node.is-child .category-row {
            min-height: 48px;
            padding: 4px 2px;
            gap: 4px;
          }

          .category-child-info {
            gap: 6px;
          }

          .category-tree-node.is-child .category-name {
            font-size: 12px;
          }

          .category-delete-button {
            width: 29px;
            height: 30px;
            border-radius: 7px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .category-action-menu {
            animation: none;
          }
        }
      `})]})}function xx({node:i,hasChildren:s,onAddChild:a,onDelete:c}){return t.jsxs("div",{className:"category-action-menu",role:"menu","aria-label":`${i.category.name}的操作`,children:[t.jsxs("button",{type:"button",className:"category-menu-item",role:"menuitem",onClick:a,children:[t.jsx(qn,{size:15}),t.jsx("span",{children:"添加子分类"})]}),t.jsxs("button",{type:"button",className:"category-menu-item delete",role:"menuitem",disabled:s,title:s?"请先删除或处理子分类":"删除分类",onClick:c,children:[t.jsx(Xn,{size:15}),t.jsx("span",{children:"删除分类"})]})]})}const wx=[{value:"move-all",label:"全部移入子分类",description:"将大分类已有的单词全部移动到新子分类。"},{value:"keep-all",label:"保留在大分类",description:"大分类原有单词保持不变。"},{value:"select",label:"选择部分移入",description:"只将选中的单词移动到新子分类。"}];function vx({open:i,parentCategory:s,name:a,error:c,creating:d,firstChildRelations:p,strategy:f,selectedWordIds:h,onNameChange:m,onStrategyChange:y,onToggleWord:x,onClose:j,onSubmit:S}){return v.useEffect(()=>{if(!i)return;const w=N=>{N.key==="Escape"&&!d&&j()};return window.addEventListener("keydown",w),()=>{window.removeEventListener("keydown",w)}},[i,d,j]),i?t.jsx("div",{className:"category-modal-backdrop",role:"presentation",onMouseDown:w=>{w.target===w.currentTarget&&!d&&j()},children:t.jsxs("section",{className:"category-modal-card",role:"dialog","aria-modal":"true","aria-labelledby":"new-category-title",children:[t.jsxs("div",{className:"category-modal-heading",children:[t.jsxs("div",{children:[t.jsx("div",{className:"category-modal-eyebrow",children:"NEW COLLECTION"}),t.jsx("h2",{id:"new-category-title",children:s?"添加子分类":"新建分类"})]}),t.jsx("button",{type:"button",className:"category-modal-close","aria-label":"关闭",disabled:d,onClick:j,children:t.jsx(Zn,{size:19})})]}),s&&t.jsxs("div",{className:"category-parent-hint",children:[t.jsx("span",{className:"hint-label",children:"所属大分类"}),t.jsx("span",{className:"hint-name",children:s.name})]}),t.jsx("label",{className:"category-field-label",htmlFor:"category-name",children:"分类名称"}),t.jsx("input",{id:"category-name",className:"category-text-input",value:a,disabled:d,onChange:w=>m(w.target.value),placeholder:s?"例如：根茎类":"例如：蔬菜",autoFocus:!0,onKeyDown:w=>{w.key==="Enter"&&S()}}),s&&p.length>0&&t.jsxs("div",{className:"first-child-strategy",children:[t.jsx("div",{className:"category-field-label",children:"大分类已有单词，如何处理？"}),t.jsx("div",{className:"strategy-list",children:wx.map(w=>t.jsxs("label",{className:`strategy-option ${f===w.value?"selected":""}`,children:[t.jsx("input",{type:"radio",name:"first-child-strategy",value:w.value,checked:f===w.value,disabled:d,onChange:()=>y(w.value)}),t.jsxs("span",{className:"strategy-option-content",children:[t.jsx("span",{className:"strategy-option-title",children:w.label}),t.jsx("span",{className:"strategy-option-description",children:w.description})]})]},w.value))}),f==="select"&&t.jsxs("div",{className:"first-child-word-list",children:[t.jsxs("div",{className:"first-child-word-heading",children:[t.jsx("span",{children:"选择要移入的单词"}),t.jsxs("span",{className:"selected-count",children:["已选择 ",h.size," 个"]})]}),p.map(w=>t.jsxs("label",{className:"first-child-word-item",children:[t.jsx("input",{type:"checkbox",checked:h.has(w.wordId),disabled:d,onChange:()=>x(w.wordId)}),t.jsx("span",{children:w.word})]},w.wordId))]})]}),c&&t.jsx("div",{className:"category-form-error",children:c}),t.jsxs("div",{className:"category-modal-actions",children:[t.jsx("button",{type:"button",className:"category-button-secondary",disabled:d,onClick:j,children:"取消"}),t.jsx("button",{type:"button",className:"category-button-primary",disabled:d,onClick:S,children:d?"创建中...":"创建分类"})]})]})}):null}function kx({category:i,error:s,deleting:a,onClose:c,onConfirm:d}){if(!i)return null;const p=i.children.length>0;return t.jsx("div",{className:"category-modal-backdrop",role:"presentation",onMouseDown:f=>{f.target===f.currentTarget&&!a&&c()},children:t.jsxs("section",{className:"category-modal-card",role:"dialog","aria-modal":"true","aria-labelledby":"delete-category-title",children:[t.jsxs("div",{className:"category-modal-heading",children:[t.jsxs("div",{children:[t.jsx("div",{className:"category-modal-eyebrow",children:"DELETE COLLECTION"}),t.jsx("h2",{id:"delete-category-title",children:"删除分类"})]}),t.jsx("button",{type:"button",className:"category-modal-close","aria-label":"关闭",disabled:a,onClick:c,children:t.jsx(Zn,{size:19})})]}),t.jsxs("div",{className:"delete-category-info",children:[t.jsxs("div",{className:"delete-category-title",children:["确定删除「",i.category.name,"」吗？"]}),t.jsxs("div",{className:"delete-category-count",children:["当前分类关联 ",i.ownWordCount," 个单词"]}),p&&t.jsx("div",{className:"category-form-error",children:"该分类下还有子分类，请先处理子分类。"}),t.jsx("div",{className:"delete-category-warning",children:"删除后只会移除该分类及其单词关联，不会删除单词本身或学习记录。"})]}),s&&t.jsx("div",{className:"category-form-error",children:s}),t.jsxs("div",{className:"category-modal-actions",children:[t.jsx("button",{type:"button",className:"category-button-secondary",disabled:a,onClick:c,children:"取消"}),t.jsx("button",{type:"button",className:"category-button-danger",disabled:a||p,onClick:d,children:a?"删除中...":"确认删除"})]})]})})}function bx(){return t.jsx("style",{children:`
      .category-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(35, 30, 55, .34);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        animation: category-modal-fade .18s ease;
      }

      .category-modal-card {
        width: 100%;
        max-width: 460px;
        max-height: 88vh;
        overflow-y: auto;
        padding: 25px;
        border: 1px solid rgba(240, 238, 246, .9);
        border-radius: 20px;
        background: #fff;
        box-shadow: 0 18px 60px rgba(39, 31, 75, .16);
        color: #29283A;
        animation: category-modal-rise .2s ease;
      }

      .category-modal-heading {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 24px;
      }

      .category-modal-eyebrow {
        margin-bottom: 7px;
        color: #A49BBF;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.5px;
      }

      .category-modal-heading h2 {
        margin: 0;
        color: #29283A;
        font-size: 19px;
        font-weight: 700;
        line-height: 1.4;
      }

      .category-modal-close {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 0;
        border-radius: 11px;
        background: #F5F3FA;
        color: #89849B;
        cursor: pointer;
        transition: .18s ease;
      }

      .category-modal-close:hover:not(:disabled) {
        background: #F1EDFF;
        color: #8975D0;
      }

      .category-modal-close:disabled {
        opacity: .5;
        cursor: not-allowed;
      }

      .category-parent-hint {
        display: flex;
        align-items: center;
        gap: 9px;
        margin: -5px 0 20px;
        padding: 11px 13px;
        border: 1px solid #EEE9FC;
        border-radius: 11px;
        background: #F8F6FF;
        font-size: 13px;
      }

      .hint-label {
        color: #9993AB;
      }

      .hint-name {
        color: #7764BD;
        font-weight: 650;
      }

      .category-field-label {
        display: block;
        margin-bottom: 9px;
        color: #514D62;
        font-size: 13px;
        font-weight: 650;
      }

      .category-text-input {
        box-sizing: border-box;
        width: 100%;
        height: 44px;
        padding: 0 13px;
        border: 1px solid #EAE7F1;
        border-radius: 11px;
        outline: none;
        background: #fff;
        color: #29283A;
        font-size: 14px;
        transition: border-color .18s, box-shadow .18s;
      }

      .category-text-input::placeholder {
        color: #B3AFBE;
      }

      .category-text-input:focus {
        border-color: #A99AE0;
        box-shadow: 0 0 0 3px rgba(137, 117, 208, .11);
      }

      .category-text-input:disabled {
        background: #F8F7FA;
        cursor: not-allowed;
      }

      .first-child-strategy {
        margin-top: 23px;
      }

      .strategy-list {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }

      .strategy-option {
        display: flex;
        align-items: flex-start;
        gap: 11px;
        padding: 12px 13px;
        border: 1px solid #ECE9F2;
        border-radius: 12px;
        background: #fff;
        cursor: pointer;
        transition: .18s ease;
      }

      .strategy-option:hover {
        border-color: #D8D0F2;
        background: #FCFBFF;
      }

      .strategy-option.selected {
        border-color: #B9AAEB;
        background: #F8F6FF;
      }

      .strategy-option input {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
        margin: 2px 0 0;
        accent-color: #8975D0;
        cursor: pointer;
      }

      .strategy-option-content {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .strategy-option-title {
        color: #39364A;
        font-size: 13px;
        font-weight: 650;
      }

      .strategy-option-description {
        color: #A09EAE;
        font-size: 12px;
        line-height: 1.55;
      }

      .first-child-word-list {
        max-height: 190px;
        overflow-y: auto;
        margin-top: 12px;
        padding: 12px 14px;
        border: 1px solid #ECE9F2;
        border-radius: 12px;
        background: #FCFBFE;
      }

      .first-child-word-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 9px;
        color: #514D62;
        font-size: 12px;
        font-weight: 650;
      }

      .selected-count {
        color: #8975D0;
        font-weight: 500;
      }

      .first-child-word-item {
        min-height: 35px;
        display: flex;
        align-items: center;
        gap: 9px;
        color: #514D62;
        font-size: 13px;
        cursor: pointer;
      }

      .first-child-word-item input {
        width: 15px;
        height: 15px;
        accent-color: #8975D0;
        cursor: pointer;
      }

      .category-form-error {
        margin-top: 13px;
        padding: 10px 12px;
        border: 1px solid #F5DDDC;
        border-radius: 10px;
        background: #FFF8F7;
        color: #C45D59;
        font-size: 12px;
        line-height: 1.6;
      }

      .category-modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 26px;
      }

      .category-button-secondary,
      .category-button-primary,
      .category-button-danger {
        min-width: 88px;
        height: 39px;
        padding: 0 17px;
        border: 0;
        border-radius: 11px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: .18s ease;
      }

      .category-button-secondary {
        border: 1px solid #ECE9F2;
        background: #fff;
        color: #777386;
      }

      .category-button-secondary:hover:not(:disabled) {
        border-color: #D8D0F2;
        background: #F9F7FF;
        color: #7764BD;
      }

      .category-button-primary {
        background: linear-gradient(110deg, #8975D0, #A18CE3);
        color: #fff;
        box-shadow: 0 3px 9px rgba(137, 117, 208, .17);
      }

      .category-button-primary:hover:not(:disabled) {
        box-shadow: 0 5px 14px rgba(137, 117, 208, .27);
        transform: translateY(-1px);
      }

      .category-button-danger {
        background: #D66C68;
        color: #fff;
      }

      .category-button-danger:hover:not(:disabled) {
        background: #C65B57;
      }

      .category-button-secondary:disabled,
      .category-button-primary:disabled,
      .category-button-danger:disabled {
        opacity: .5;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      .delete-category-info {
        margin-top: 5px;
        font-size: 14px;
        line-height: 1.7;
      }

      .delete-category-title {
        color: #39364A;
        font-size: 15px;
        font-weight: 650;
      }

      .delete-category-count {
        margin-top: 6px;
        color: #A09EAE;
        font-size: 12px;
      }

      .delete-category-warning {
        margin-top: 17px;
        padding: 12px 13px;
        border: 1px solid #EEE9FC;
        border-radius: 11px;
        background: #F8F6FF;
        color: #827A9B;
        font-size: 12px;
        line-height: 1.7;
      }

      @keyframes category-modal-fade {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes category-modal-rise {
        from {
          opacity: 0;
          transform: translateY(8px) scale(.985);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @media (max-width: 520px) {
        .category-modal-backdrop {
          align-items: center;
          padding: 14px;
        }

        .category-modal-card {
          max-height: 90vh;
          padding: 21px 18px;
          border-radius: 18px;
        }

        .category-modal-heading {
          margin-bottom: 21px;
        }

        .category-modal-actions {
          gap: 8px;
        }

        .category-button-secondary,
        .category-button-primary,
        .category-button-danger {
          flex: 1;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .category-modal-backdrop,
        .category-modal-card {
          animation: none;
        }
      }
    `})}function jx({create:i,remove:s}){return t.jsxs(t.Fragment,{children:[t.jsx(vx,{...i}),t.jsx(kx,{...s}),t.jsx(bx,{})]})}function Sx({category:i,words:s,loading:a,error:c,onClose:d}){return i?t.jsxs("div",{className:"category-word-preview-overlay",onClick:d,children:[t.jsxs("div",{className:"category-word-preview-modal",role:"dialog","aria-modal":"true","aria-labelledby":"category-word-preview-title",onClick:p=>p.stopPropagation(),children:[t.jsxs("header",{className:"category-word-preview-header",children:[t.jsxs("div",{className:"category-word-preview-heading",children:[t.jsx("div",{className:"category-word-preview-eyebrow",children:"WORD PREVIEW"}),t.jsx("h2",{id:"category-word-preview-title",children:i.name})]}),t.jsx("button",{type:"button",className:"category-word-preview-close",onClick:d,"aria-label":"关闭",children:"×"})]}),t.jsx("main",{className:"category-word-preview-content",children:a?t.jsx("div",{className:"category-word-preview-state",children:"正在加载单词..."}):c?t.jsx("div",{className:"category-word-preview-state category-word-preview-error",children:c}):s.length===0?t.jsx("div",{className:"category-word-preview-state",children:"当前分类还没有单词"}):t.jsx("div",{className:"category-word-preview-list",children:s.map(p=>t.jsx("div",{className:"category-word-preview-item",children:p.word},p.wordId))})}),t.jsxs("footer",{className:"category-word-preview-footer",children:[t.jsxs("span",{className:"category-word-preview-count",children:["共 ",s.length," 个单词"]}),t.jsx("button",{type:"button",className:"category-word-preview-confirm",onClick:d,children:"关闭"})]})]}),t.jsx("style",{children:`
        .category-word-preview-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(30, 24, 48, 0.42);
          backdrop-filter: blur(4px);
        }

        .category-word-preview-modal {
          width: min(520px, 100%);
          max-height: min(680px, 85vh);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #eee9fc;
          border-radius: 20px;
          background: #fff;
          box-shadow: 0 24px 80px rgba(35, 24, 65, 0.2);
        }

        .category-word-preview-header {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 22px 24px 18px;
          border-bottom: 1px solid #f0edf7;
        }

        .category-word-preview-heading {
          min-width: 0;
        }

        .category-word-preview-eyebrow {
          margin-bottom: 6px;
          color: #9586bb;
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 1.5px;
        }

        .category-word-preview-header h2 {
          margin: 0;
          color: #302b40;
          font-size: 19px;
          font-weight: 750;
          overflow-wrap: anywhere;
        }

        .category-word-preview-close {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          border: 0;
          border-radius: 10px;
          background: #f5f2fb;
          color: #71658f;
          font-size: 23px;
          line-height: 1;
          cursor: pointer;
        }

        .category-word-preview-content {
          min-height: 160px;
          max-height: 52vh;
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
        }

        .category-word-preview-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
          align-content: start;
          gap: 10px;
        }

        .category-word-preview-item {
          min-width: 0;
          min-height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px 12px;
          border: 1px solid #eee9fc;
          border-radius: 11px;
          background: #f8f6ff;
          color: #39364a;
          font-size: 13px;
          font-weight: 650;
          overflow-wrap: anywhere;
          text-align: center;
        }

        .category-word-preview-state {
          min-height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #928ba2;
          font-size: 13px;
          text-align: center;
        }

        .category-word-preview-error {
          color: #d45b65;
        }

        .category-word-preview-footer {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 24px;
          border-top: 1px solid #f0edf7;
          background: #fff;
        }

        .category-word-preview-count {
          color: #898197;
          font-size: 12px;
        }

        .category-word-preview-confirm {
          min-width: 84px;
          height: 36px;
          padding: 0 18px;
          border: 0;
          border-radius: 10px;
          background: #7862bd;
          color: #fff;
          font-size: 13px;
          font-weight: 650;
          cursor: pointer;
        }

        @media (max-width: 480px) {
          .category-word-preview-overlay {
            padding: 12px;
          }

          .category-word-preview-header {
            padding: 18px 18px 14px;
          }

          .category-word-preview-content {
            padding: 16px 18px;
          }

          .category-word-preview-footer {
            padding: 14px 18px;
          }

          .category-word-preview-list {
            grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
          }
        }
      `})]}):null}const Cx=[{value:"user",label:"自建"},{value:"pending",label:"待确认"},{value:"builtin",label:"系统"}];function zx({value:i,onChange:s}){return t.jsx("div",{className:"category-source-tabs",children:Cx.map(a=>t.jsx("button",{type:"button",className:`category-source-tabs__item ${i===a.value?"is-active":""}`,"aria-pressed":i===a.value,onClick:()=>s(a.value),children:a.label},a.value))})}const _x=`
.categories-page,
.categories-page * {
  box-sizing: border-box;
}

.categories-page {
  width: 100%;
  max-width: 760px;
  min-width: 0;
  margin: 0 auto;
  padding: 0 0 24px;
  color: #29283a;
  font-family: inherit;
}

/* 页面标题 */
.categories-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 20px;
}

.categories-page-header h1 {
  margin: 0;
  color: #29283a;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.4;
}

/* 来源切换 */
.category-source-tabs {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 18px;
  padding: 4px;
  border: 1px solid #f0edf6;
  border-radius: 13px;
  background: #f8f7fb;
}

.category-source-tabs__item {
  min-width: 0;
  flex: 1;
  height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #9691a5;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background .18s, color .18s, box-shadow .18s;
}

.category-source-tabs__item:hover {
  color: #7764bd;
}

.category-source-tabs__item.is-active {
  background: #fff;
  color: #7764bd;
  box-shadow: 0 2px 7px rgba(52,44,90,.07);
}

/* 新建分类 */
.categories-create-button {
  min-height: 39px;
  padding: 0 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-shrink: 0;
  border: none;
  border-radius: 11px;
  background: linear-gradient(110deg, #8975d0, #a18ce3);
  color: #fff;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 5px 13px rgba(137,117,208,.17);
  transition: transform .2s, box-shadow .2s;
}

.categories-create-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 7px 17px rgba(137,117,208,.24);
}

.categories-create-button:active {
  transform: scale(.97);
}

/* 搜索框 */
.categories-search {
  position: relative;
  width: 100%;
  margin-bottom: 19px;
}

.categories-search-icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #aaa3bd;
  pointer-events: none;
}

.categories-search input {
  display: block;
  width: 100%;
  height: 44px;
  padding: 0 15px 0 42px;
  border: 1px solid #f0edf6;
  border-radius: 13px;
  outline: none;
  background: #fff;
  color: #29283a;
  font-family: inherit;
  font-size: 13px;
  box-shadow: 0 4px 15px rgba(52,44,90,.025);
  transition: border-color .2s, box-shadow .2s;
}

.categories-search input:focus {
  border-color: #c9bce9;
  box-shadow: 0 0 0 3px rgba(137,117,208,.09);
}

.categories-search input::placeholder {
  color: #b0adbb;
}

/* 空状态 */
.categories-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 210px;
  padding: 28px 20px;
  border: 1px solid #f0edf6;
  border-radius: 19px;
  background: #fff;
  box-shadow: 0 5px 20px rgba(52,44,90,.025);
  text-align: center;
}

.categories-empty-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 13px;
  border-radius: 16px;
  background: #f1edff;
  color: #8d78d2;
}

.categories-empty p {
  margin: 0 0 7px;
  color: #514b62;
  font-size: 14px;
  font-weight: 700;
}

.categories-empty span {
  margin-bottom: 17px;
  color: #aaa6b5;
  font-size: 11px;
}

.categories-empty button {
  min-height: 36px;
  padding: 0 15px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
  border-radius: 10px;
  background: #f1edff;
  color: #8975d0;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background .2s;
}

.categories-empty button:hover {
  background: #e9e2fc;
}

/* 加载状态 */
.categories-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: #a09eae;
  font-size: 13px;
}

/* 错误状态 */
.categories-error {
  padding: 24px;
  border: 1px solid #f5e3e3;
  border-radius: 16px;
  background: #fffafa;
  color: #b96b6b;
  text-align: center;
}

.categories-error p {
  margin: 0 0 15px;
  font-size: 13px;
}

.categories-error button {
  min-height: 35px;
  padding: 0 15px;
  border: none;
  border-radius: 9px;
  background: #f1edff;
  color: #8975d0;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 768px) {
  .categories-page {
    padding-bottom: 20px;
  }

  .categories-page-header {
    margin-bottom: 17px;
  }

  .categories-page-header h1 {
    font-size: 20px;
  }

  .categories-search {
    margin-bottom: 15px;
  }
}

@media (max-width: 480px) {
  .categories-create-button {
    min-height: 36px;
    padding: 0 12px;
    font-size: 11px;
  }

  .categories-search input {
    height: 42px;
  }

  .category-source-tabs__item {
    height: 34px;
    padding: 0 6px;
    font-size: 11px;
  }
}
`;function Nx({onOpenCategory:i,onStudyCategory:s}){const[a,c]=v.useState("user"),[d,p]=v.useState([]),[f,h]=v.useState([]),[m,y]=v.useState(!0),[x,j]=v.useState(""),[S,w]=v.useState(""),[N,C]=v.useState(!1),[E,q]=v.useState(null),[P,O]=v.useState(""),[Y,M]=v.useState(""),[U,ee]=v.useState(!1),[F,$]=v.useState([]),[K,oe]=v.useState("keep-all"),[ie,ge]=v.useState([]),[Ce,de]=v.useState(null),[Se,J]=v.useState(""),[D,X]=v.useState(!1),[I,k]=v.useState(null),[_,A]=v.useState([]),[L,te]=v.useState(!1),[ue,ye]=v.useState(""),ne=v.useCallback(async()=>{y(!0),j("");try{let ze;a==="user"?ze=await gt.getUserCategories():a==="pending"?ze=await gt.getPendingCategories():ze=await gt.getBuiltinCategories();const Te=await Promise.all(ze.map(jn=>ss.getWordsByCategory(jn.id)));p(ze),h(Te.flat())}catch(ze){console.error("加载分类失败：",ze),j(ze instanceof Error?ze.message:"加载分类失败，请重试。")}finally{y(!1)}},[a]);v.useEffect(()=>{ne()},[ne]);const xe=v.useCallback(ze=>{ze!==a&&(c(ze),w(""),C(!1),de(null),k(null),M(""),J(""),ye(""))},[a]),He=v.useMemo(()=>gx(d,f),[d,f]),Ze=v.useMemo(()=>mx(He,S),[He,S]),Ge=v.useCallback(async ze=>{if(a==="user"){if(q(ze??null),O(""),M(""),ee(!1),$([]),oe("keep-all"),ge([]),ze&&d.filter(jn=>jn.parentId===ze.id).length===0)try{const jn=await ss.getWordsByCategory(ze.id),V=await Promise.all(jn.map(async Ie=>{const se=await is(Ie.wordId);return se?{wordId:Ie.wordId,word:se.word}:null}));$(V.filter(Ie=>Ie!==null))}catch(jn){console.error("读取分类单词失败：",jn)}C(!0)}},[d,a]),Ue=v.useCallback(async()=>{if(a!=="user")return;const ze=P.trim();if(!ze){M("请输入分类名称。");return}ee(!0),M("");try{if(E&&F.length>0){if(K==="select"&&ie.length===0){M("请至少选择一个单词。"),ee(!1);return}await gt.createFirstChild({name:ze,parentId:E.id,strategy:K,selectedWordIds:ie})}else await gt.createCategory({name:ze,parentId:(E==null?void 0:E.id)??null});C(!1),await ne()}catch(Te){console.error("创建分类失败：",Te),M(Te instanceof Error?Te.message:"创建分类失败，请重试。")}finally{ee(!1)}},[a,P,E,F,K,ie,ne]),Ee=v.useCallback(ze=>{ge(Te=>Te.includes(ze)?Te.filter(jn=>jn!==ze):[...Te,ze])},[]),ke=v.useCallback(ze=>{a==="user"&&(de(ze),J(""))},[a]),ae=v.useCallback(async()=>{if(!(a!=="user"||!Ce)){if(Ce.children.length>0){J("请先处理该分类下的子分类。");return}X(!0),J("");try{await gt.deleteCategory(Ce.category.id),de(null),await ne()}catch(ze){console.error("删除分类失败：",ze),J(ze instanceof Error?ze.message:"删除分类失败，请重试。")}finally{X(!1)}}},[a,Ce,ne]),we=v.useCallback(async ze=>{k(ze),A([]),ye(""),te(!0);try{const Te=await fx.getWordsByCategory(ze.id);A(Te)}catch(Te){console.error("加载单词预览失败：",Te),ye(Te instanceof Error?Te.message:"加载单词失败，请重试。")}finally{te(!1)}},[]),Ke=v.useCallback(()=>{k(null),A([]),ye("")},[]),Ae=a==="user",Pe=a==="user"?"还没有创建分类":a==="pending"?"暂无待确认分类":"暂无系统分类",dn=a==="user"?"创建分类，把单词整理得更有条理。":a==="pending"?"待确认分类配置会显示在这里。":"系统固定分类会显示在这里。";return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:_x}),t.jsxs("div",{className:"categories-page",children:[t.jsxs("div",{className:"categories-page-header",children:[t.jsx("div",{children:t.jsx("h1",{children:"分类管理"})}),Ae&&t.jsxs("button",{type:"button",className:"categories-create-button",onClick:()=>void Ge(),children:[t.jsx(qn,{size:15}),"新建分类"]})]}),t.jsx(zx,{value:a,onChange:xe}),m?t.jsx("div",{className:"categories-loading",children:"正在加载分类..."}):x?t.jsxs("div",{className:"categories-error",children:[t.jsx("p",{children:x}),t.jsx("button",{type:"button",onClick:()=>void ne(),children:"重新加载"})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"categories-search",children:[t.jsx(mt,{size:17,className:"categories-search-icon"}),t.jsx("input",{type:"search",value:S,onChange:ze=>w(ze.target.value),placeholder:"搜索分类...","aria-label":"搜索分类"})]}),d.length===0?t.jsxs("div",{className:"categories-empty",children:[t.jsx("div",{className:"categories-empty-icon",children:t.jsx(Zo,{size:23})}),t.jsx("p",{children:Pe}),t.jsx("span",{children:dn}),Ae&&t.jsxs("button",{type:"button",onClick:()=>void Ge(),children:[t.jsx(qn,{size:14}),"创建第一个分类"]})]}):Ze.length===0?t.jsxs("div",{className:"categories-empty",children:[t.jsx("div",{className:"categories-empty-icon",children:t.jsx(mt,{size:22})}),t.jsx("p",{children:"没有找到匹配的分类"}),t.jsx("span",{children:"试试其他关键词吧。"})]}):t.jsx(yx,{categories:Ze,onPreviewCategory:we,onOpenCategory:i,onStudyCategory:s,onAddChild:ze=>{Ae&&Ge(ze)},onDeleteCategory:ke})]}),t.jsx(jx,{create:{open:N&&Ae,parentCategory:E,name:P,error:Y,creating:U,firstChildRelations:F,strategy:K,selectedWordIds:new Set(ie),onNameChange:O,onStrategyChange:oe,onToggleWord:Ee,onClose:()=>C(!1),onSubmit:()=>void Ue()},remove:{category:Ae?Ce:null,error:Se,deleting:D,onClose:()=>de(null),onConfirm:()=>void ae()}}),t.jsx(Sx,{category:I,words:_,loading:L,error:ue,onClose:Ke})]})]})}const Ix=[{key:"all",label:"全部"},{key:"common",label:"常用"},{key:"uncommon",label:"不常用"},{key:"rare",label:"生僻"}],rp=[{value:null,label:"未分类"},{value:"common",label:"常用"},{value:"uncommon",label:"不常用"},{value:"rare",label:"生僻"}];function Hx({categoryId:i,onBack:s,onImport:a}){const[c,d]=v.useState(""),[p,f]=v.useState([]),[h,m]=v.useState({}),[y,x]=v.useState("all"),[j,S]=v.useState(!1),[w,N]=v.useState(null),[C,E]=v.useState(!0),q=async()=>{try{E(!0);const[F,$,K]=await Promise.all([Wt(),rr(),Kp(i)]),oe=F.find(de=>de.categoryId===i);d((oe==null?void 0:oe.name)||"分类详情");const ie=new Map(K.map(de=>[de.wordId,de])),ge=$.filter(de=>ie.has(de.wordId)),Ce={};K.forEach(de=>{Ce[de.wordId]=de.level}),f(ge),m(Ce)}catch(F){console.error("加载分类单词失败：",F)}finally{E(!1)}};v.useEffect(()=>{q()},[i]);const P=F=>h[F.wordId]||null,O=v.useMemo(()=>({all:p.length,common:p.filter(F=>h[F.wordId]==="common").length,uncommon:p.filter(F=>h[F.wordId]==="uncommon").length,rare:p.filter(F=>h[F.wordId]==="rare").length}),[p,h]),Y=v.useMemo(()=>y==="all"?p:p.filter(F=>h[F.wordId]===y),[p,y,h]),M=async(F,$)=>{try{$===null?(await Tm(F.wordId,i),f(K=>K.filter(oe=>oe.wordId!==F.wordId)),m(K=>{const oe={...K};return delete oe[F.wordId],oe})):(await Lm(F.wordId,i,$),m(K=>({...K,[F.wordId]:$}))),N(null)}catch(K){console.error("修改单词等级失败：",K),alert("修改失败，请重试")}},U=F=>{if(F.audioUrl){new Audio(F.audioUrl).play().catch(K=>{console.error("播放发音失败：",K)});return}if("speechSynthesis"in window){window.speechSynthesis.cancel();const $=new SpeechSynthesisUtterance(F.word);$.lang="en-US",$.rate=.9,window.speechSynthesis.speak($)}},ee=F=>{var $;return(($=rp.find(K=>K.value===F))==null?void 0:$.label)||"未分类"};return t.jsxs("div",{className:"category-detail-page",children:[t.jsxs("header",{className:"detail-header",children:[t.jsx("button",{className:"back-button",onClick:s,"aria-label":"返回",children:t.jsx(Ot,{size:20})}),t.jsx("h2",{children:c}),t.jsxs("button",{className:"add-word-button",onClick:a,children:[t.jsx(qn,{size:17}),"添加单词"]})]}),t.jsxs("div",{className:"detail-toolbar",children:[t.jsx("div",{className:"filter-tabs",children:Ix.map(F=>t.jsxs("button",{className:`filter-tab ${y===F.key?"active":""}`,onClick:()=>x(F.key),children:[F.label,t.jsx("span",{children:O[F.key]})]},F.key))}),t.jsxs("button",{className:`chinese-toggle ${j?"enabled":""}`,onClick:()=>S(F=>!F),children:[j&&t.jsx(kn,{size:14}),"显示中文"]})]}),C?t.jsx("div",{className:"empty-state",children:"正在加载..."}):Y.length===0?t.jsx("div",{className:"empty-state",children:p.length===0?"这个分类还没有单词，点击添加单词开始学习。":"当前分类下还没有对应等级的单词。"}):t.jsx("div",{className:"word-list",children:Y.map(F=>{const $=P(F);return t.jsxs("div",{className:"word-row",children:[t.jsx("button",{className:"pronunciation-button",onClick:()=>U(F),"aria-label":`播放 ${F.word} 的发音`,title:"播放美式发音",children:t.jsx(yn,{size:21})}),t.jsxs("div",{className:"word-main",children:[t.jsx("div",{className:"english-word",children:F.word}),F.phonetic&&t.jsx("div",{className:"word-phonetic",children:F.phonetic})]}),t.jsxs("div",{className:"word-level-area",children:[t.jsxs("button",{className:`word-level-button ${$?`level-${$}`:""}`,onClick:()=>N(w===F.wordId?null:F.wordId),children:[ee($),t.jsx(Ir,{size:14})]}),j&&t.jsx("div",{className:"word-meaning",children:F.meaning||"暂无中文释义"}),w===F.wordId&&t.jsx("div",{className:"level-menu",children:rp.map(K=>t.jsxs("button",{className:`level-option ${$===K.value?"selected":""}`,onClick:()=>M(F,K.value),children:[K.label,$===K.value&&t.jsx(kn,{size:15})]},K.label))})]})]},F.wordId)})}),t.jsx("style",{children:`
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
      `})]})}function Fo({icon:i,label:s,page:a,color:c="blue"}){const d=()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:a}))};return t.jsxs(t.Fragment,{children:[t.jsxs("button",{type:"button",className:"setting-menu-item",onClick:d,children:[t.jsxs("div",{className:"setting-item-left",children:[t.jsx("div",{className:`setting-icon ${c}`,children:t.jsx(i,{size:18})}),t.jsx("span",{children:s})]}),t.jsx(Si,{size:18,className:"menu-arrow"})]}),t.jsx("style",{children:`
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
      `})]})}const ip="qingxue-daily-target";function Ax(){const[i,s]=v.useState(10),[a,c]=v.useState(!1),[d,p]=v.useState("10");v.useEffect(()=>{const y=localStorage.getItem(ip);if(y){const x=Number(y);Number.isInteger(x)&&x>=1&&x<=1e3&&(s(x),p(String(x)))}},[]);const f=()=>{p(String(i)),c(!0)},h=()=>{const y=Number(d);!Number.isInteger(y)||y<1||y>1e3||(s(y),localStorage.setItem(ip,String(y)),c(!1),window.dispatchEvent(new Event("qingxue:daily-target-change")))},m=d.trim()!==""&&Number.isInteger(Number(d))&&Number(d)>=1&&Number(d)<=1e3;return t.jsxs("div",{className:"page-stack settings-page",children:[t.jsx("div",{className:"settings-header",children:t.jsxs("div",{children:[t.jsx("div",{className:"settings-eyebrow",children:"PERSONAL"}),t.jsx("p",{children:"学习偏好与个人管理"})]})}),t.jsxs("section",{className:"settings-card",children:[t.jsx("div",{className:"settings-section-title",children:t.jsx("span",{children:"词库管理"})}),t.jsx(Fo,{icon:tr,label:"词库管理",page:"dictionaryManagement",color:"green"}),t.jsx(Fo,{icon:Tp,label:"导入管理",page:"importManagement",color:"purple"})]}),t.jsxs("section",{className:"settings-card",children:[t.jsx("div",{className:"settings-section-title",children:t.jsx("span",{children:"学习设置"})}),t.jsxs("div",{className:"setting-item",children:[t.jsxs("div",{className:"setting-item-left",children:[t.jsx("div",{className:"setting-icon blue",children:t.jsx(yn,{size:18})}),t.jsx("span",{children:"发音偏好"})]}),t.jsx("span",{className:"setting-muted",children:"美式发音"})]}),t.jsxs("div",{className:"setting-item",children:[t.jsxs("div",{className:"setting-item-left",children:[t.jsx("div",{className:"setting-icon purple",children:t.jsx(hl,{size:18})}),t.jsx("span",{children:"每日学习数量"})]}),t.jsxs("button",{type:"button",className:"target-display",onClick:f,children:[t.jsx("strong",{children:i}),t.jsx("span",{children:"个"}),t.jsx(Si,{size:15})]})]})]}),t.jsxs("section",{className:"settings-card",children:[t.jsx("div",{className:"settings-section-title",children:t.jsx("span",{children:"学习管理"})}),t.jsx(Fo,{icon:ns,label:"记忆管理",page:"memoryManagement",color:"blue"}),t.jsx(Fo,{icon:hl,label:"学习日历",page:"calendar",color:"orange"})]}),!1,a&&t.jsx("div",{className:"target-modal-mask",onClick:()=>c(!1),children:t.jsxs("div",{className:"target-modal",onClick:y=>y.stopPropagation(),children:[t.jsxs("div",{className:"modal-header",children:[t.jsxs("div",{children:[t.jsx("h3",{children:"每日学习数量"}),t.jsx("p",{children:"设置每天计划学习的单词数量"})]}),t.jsx("button",{type:"button",className:"modal-close",onClick:()=>c(!1),children:t.jsx(Zn,{size:19})})]}),t.jsxs("div",{className:"modal-input-area",children:[t.jsx("input",{autoFocus:!0,type:"number",min:"1",max:"1000",value:d,onChange:y=>p(y.target.value),onKeyDown:y=>{y.key==="Enter"&&m&&h(),y.key==="Escape"&&c(!1)},placeholder:"请输入数量"}),t.jsx("span",{children:"个 / 天"})]}),t.jsx("div",{className:"modal-tip",children:"可设置 1 至 1000 个单词"}),t.jsxs("div",{className:"modal-actions",children:[t.jsx("button",{type:"button",className:"modal-cancel",onClick:()=>c(!1),children:"取消"}),t.jsxs("button",{type:"button",className:"modal-save",onClick:h,disabled:!m,children:[t.jsx(kn,{size:16}),"保存"]})]})]})}),t.jsx("style",{children:`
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
      `})]})}const Ex="/qingxue/assets/ecdict-DmjliAE0.csv";let $o=null,ji=null;function op(i){const s=[];let a="",c=!1;for(let d=0;d<i.length;d++){const p=i[d];p==='"'?c&&i[d+1]==='"'?(a+='"',d++):c=!c:p===","&&!c?(s.push(a),a=""):a+=p}return s.push(a),s}async function Dx(){if($o)return $o;const i=await fetch(Ex);if(!i.ok)throw new Error("ECDICT 词典文件读取失败");const s=await i.arrayBuffer(),c=new TextDecoder("utf-8").decode(s).split(/\r?\n/).filter(Boolean);if(c.length<2)throw new Error("ECDICT CSV 文件内容为空");const d=op(c[0]).map(f=>f.trim().replace(/^\uFEFF/,"")),p=[];for(const f of c.slice(1)){const h=op(f),m={};d.forEach((x,j)=>{m[x]=h[j]??""});const y=(m.word??"").trim();y&&p.push({word:y,phonetic:m.phonetic??"",definition:m.definition??"",translation:m.translation??"",pos:m.pos??"",exchange:m.exchange??"",tag:m.tag??"",collins:m.collins??"",oxford:m.oxford??"",bnc:m.bnc??"",frq:m.frq??"",detail:m.detail??"",audio:m.audio??""})}$o=p,ji=new Map;for(const f of p){const h=f.word.toLowerCase(),m=ji.get(h);m?m.push(f):ji.set(h,[f])}return $o}async function sp(i){await Dx();const s=i.trim().toLowerCase();return!ji||!s?[]:ji.get(s)??[]}function sl(i){return Array.from(new Set(i.split(/[\s,，;；]+/).map(s=>s.trim().toLowerCase()).filter(s=>/^[a-z]+(?:['-][a-z]+)*$/i.test(s))))}function Lx({onBack:i,onLookup:s,onAddWord:a,categoryId:c}){const[d,p]=v.useState(""),[f,h]=v.useState([]),[m,y]=v.useState(!1),[x,j]=v.useState({}),S=sl(d).length,w=f.filter(I=>["ready","added","linked","exists"].includes(I.status)).length,N=f.filter(I=>I.status==="error").length,C=()=>{m||p("")},E=()=>{if(m)return;const I=sl(d);p(I.join(" "))},[q,P]=v.useState(!1),[O,Y]=v.useState(!1),M=v.useRef(null),[U,ee]=v.useState(null),[F,$]=v.useState(null),K=()=>{M.current&&(M.current.pause(),M.current.currentTime=0,M.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel(),ee(null)},oe=I=>{if(!("speechSynthesis"in window)){ee(null),$(I);return}K();const k=new SpeechSynthesisUtterance(I);k.lang="en-US",k.rate=.85,k.pitch=1,k.volume=1;const _=window.speechSynthesis.getVoices(),A=_.find(L=>L.lang.toLowerCase()==="en-us")||_.find(L=>L.lang.toLowerCase().startsWith("en-us"));A&&(k.voice=A),k.onstart=()=>{ee(I),$(null)},k.onend=()=>{ee(null)},k.onerror=L=>{L.error==="canceled"||L.error==="interrupted"||(console.error("浏览器语音合成失败：",L),ee(null),$(I))},ee(I),$(null),window.speechSynthesis.speak(k)},ie=async(I,k)=>{if(U===I){K();return}if(K(),$(null),!k){oe(I);return}try{const _=k.startsWith("//")?`https:${k}`:k,A=new Audio(_);M.current=A,A.onended=()=>{M.current===A&&(M.current=null,ee(null))},A.onerror=()=>{M.current===A&&(M.current=null,console.warn("词典音频无法播放，切换浏览器语音：",I),oe(I))},ee(I),await A.play()}catch(_){M.current&&(M.current=null,console.warn("词典音频播放失败，切换浏览器语音：",_),oe(I))}},ge=async()=>{const I=sl(d);if(!I.length||m)return;K(),$(null),y(!0),h([]),j({}),Y(!1);const k=I.map(_=>({id:_,data:{word:_,phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:""},status:"pending"}));h(k);for(const _ of I){try{const A=await sp(_);j(L=>({...L,[_]:A}))}catch(A){console.error("ECDICT 本地词典查询失败：",A),j(L=>({...L,[_]:[]}))}try{const A=await s(_);h(L=>L.map(te=>te.id===_?{...te,data:A||te.data,status:A?"ready":"error"}:te))}catch{h(A=>A.map(L=>L.id===_?{...L,status:"error"}:L))}}y(!1)},Ce=async I=>{if(I.status==="ready")try{const k=await a(I.data,c);h(_=>_.map(A=>A.id===I.id?{...A,status:k}:A))}catch(k){console.error("添加单词失败：",k)}},de=f.filter(I=>I.status==="ready"),Se=m?[]:f.filter(I=>I.status==="error"),J=async()=>{if(!(q||de.length===0)){P(!0);try{for(const I of de)try{const k=await a(I.data,c);h(_=>_.map(A=>A.id===I.id?{...A,status:k}:A))}catch(k){console.error(`添加单词 ${I.data.word} 失败：`,k)}}finally{P(!1)}}},D=async I=>{try{const k=await sp(I);j(_=>({..._,[I]:k}))}catch(k){console.error("ECDICT 本地词典查询失败：",k),j(_=>({..._,[I]:[]}))}try{const k=await s(I);h(_=>_.map(A=>A.id===I?{...A,data:k||A.data,status:k?"ready":"error"}:A))}catch{h(k=>k.map(_=>_.id===I?{..._,status:"error"}:_))}},X=I=>{var A,L,te,ue,ye;const k=(te=(L=(A=x[I.id])==null?void 0:A.find(ne=>typeof ne.translation=="string"&&ne.translation.trim()!==""))==null?void 0:L.translation)==null?void 0:te.trim();if(k)return k;const _=(ue=I.data.meanings)==null?void 0:ue.flatMap(ne=>ne.definitions.map(xe=>xe.translation)).filter(ne=>ne==null?void 0:ne.trim());return _!=null&&_.length?_.join("；"):((ye=I.data.meaning)==null?void 0:ye.trim())||""};return t.jsxs("div",{className:"import-page",children:[t.jsxs("header",{className:"import-header",children:[t.jsx("button",{className:"back-button",onClick:i,children:t.jsx(Ot,{size:20})}),t.jsx("h2",{children:"导入单词"})]}),t.jsxs("section",{className:"import-input-card",children:[t.jsx("div",{className:"input-card-header",children:t.jsxs("div",{className:"input-tools",children:[t.jsx("button",{className:"filter-button",onClick:E,disabled:m||!d.trim(),children:"过滤英文"}),t.jsx("button",{className:"clear-button",onClick:C,disabled:m||!d.trim(),children:"清空"})]})}),t.jsx("textarea",{value:d,onChange:I=>p(I.target.value),placeholder:`可输入多个单词：
vegetable
potato
tomato`,rows:5}),t.jsxs("div",{className:"input-bottom",children:[t.jsxs("span",{children:["当前英文单词：",S," 个"]}),t.jsxs("button",{className:"search-button",onClick:ge,disabled:m||S===0,children:[t.jsx(mt,{size:15}),m?"查询中...":"开始查询"]})]})]}),f.length>0&&t.jsxs("section",{className:"results-section",children:[t.jsxs("div",{className:"results-title",children:[t.jsxs("div",{className:"results-summary",children:[t.jsx("strong",{children:"查询结果"}),t.jsxs("div",{className:"query-statistics",children:[t.jsxs("span",{children:["输入 ",f.length]}),t.jsxs("span",{className:"stat-success",children:["正确 ",w]}),t.jsxs("span",{className:"stat-error",children:["错误 ",N]}),m&&t.jsx("span",{children:"查询中..."})]})]}),!m&&t.jsx("div",{className:"results-batch-actions",children:t.jsx("button",{className:"add-all-button",onClick:J,disabled:q||de.length===0,children:q?"正在添加...":c?`全部添加到分类 (${de.length})`:`全部添加 (${de.length})`})})]}),!m&&Se.length>0&&t.jsxs("div",{className:"failed-words-panel",children:[t.jsxs("button",{className:"failed-toggle-button",onClick:()=>Y(I=>!I),children:[O?"收起失败名单":"查看未查询成功的单词","（",Se.length,"）"]}),O&&t.jsx("div",{className:"failed-words-list",children:Se.map(I=>t.jsxs("div",{className:"failed-word-item",children:[t.jsx("span",{children:I.data.word}),t.jsx("button",{onClick:()=>D(I.id),children:"重新查询"})]},I.id))})]}),t.jsx("div",{className:"results-list",children:f.map(I=>t.jsxs("article",{className:"word-result",children:[t.jsxs("div",{className:"word-info",children:[t.jsx("div",{className:"word-name",children:I.data.word}),I.status==="ready"||I.status==="added"||I.status==="linked"||I.status==="exists"?t.jsxs(t.Fragment,{children:[I.data.phonetic&&t.jsx("div",{className:"word-phonetic",children:I.data.phonetic}),t.jsxs("button",{className:"audio-button",onClick:()=>ie(I.data.word,I.data.audioUrl),children:[t.jsx(yn,{size:14}),U===I.data.word?"播放中...":"美式发音"]}),F===I.data.word&&t.jsx("div",{className:"audio-error",children:"暂时无法播放发音，请检查浏览器语音设置"}),t.jsx("div",{className:"word-chinese-meaning",title:X(I)||"暂无中文释义",children:X(I)||"暂无中文释义"})]}):t.jsxs("div",{className:"word-error",children:[I.status==="pending"?"等待查询...":"查询失败",I.status==="error"&&t.jsx("button",{onClick:()=>D(I.id),children:"重新查询"})]})]}),t.jsxs("div",{className:"word-action",children:[I.status==="ready"&&t.jsx("button",{className:"add-button",onClick:()=>Ce(I),disabled:q,children:c?"添加到分类":"添加"}),I.status==="added"&&t.jsxs("span",{className:"added-status",children:[t.jsx(kn,{size:14}),"已导入并添加"]}),I.status==="linked"&&t.jsxs("span",{className:"added-status",children:[t.jsx(kn,{size:14}),"已加入分类"]}),I.status==="exists"&&t.jsx("span",{className:"exists-status",children:"已在当前分类"})]})]},I.id))})]}),t.jsx("style",{children:`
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
      `})]})}function Tx({title:i}){const s=()=>{window.dispatchEvent(new Event("qingxue:back"))};return t.jsxs("header",{className:"sub-page-header",children:[t.jsx("button",{type:"button",className:"sub-page-header__back",onClick:s,"aria-label":"返回上一页",children:t.jsx(Ot,{size:20})}),t.jsx("h1",{className:"sub-page-header__title",children:i}),t.jsx("style",{children:`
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
      `})]})}function Lr({title:i,children:s,className:a="",headerRight:c}){return t.jsxs("div",{className:a,style:{width:"100%",maxWidth:960,minHeight:"100%",margin:"0 auto",boxSizing:"border-box"},children:[t.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[t.jsx("div",{style:{flex:1,minWidth:0},children:t.jsx(Tx,{title:i})}),c&&t.jsx("div",{style:{flexShrink:0},children:c})]}),t.jsx("main",{style:{width:"100%"},children:s})]})}function Rx({value:i,onChange:s,placeholder:a="搜索内容"}){const[c,d]=v.useState(!1);return t.jsxs("div",{style:{...Mx,...c?Bx:{}},children:[t.jsx(mt,{size:17,color:c?"#8065c9":"#aaa5b3",strokeWidth:1.8}),t.jsx("input",{type:"text",value:i,placeholder:a,onChange:p=>s(p.target.value),onFocus:()=>d(!0),onBlur:()=>d(!1),style:Wx}),i&&t.jsx("button",{type:"button",onClick:()=>s(""),style:Px,"aria-label":"清空搜索",title:"清空",children:t.jsx(Zn,{size:15})})]})}const Mx={height:42,display:"flex",alignItems:"center",gap:10,padding:"0 12px",border:"1px solid #f2eff6",borderRadius:10,background:"#fff",boxSizing:"border-box",transition:"border-color 0.2s, box-shadow 0.2s"},Bx={borderColor:"#b8a8e3",boxShadow:"0 0 0 3px rgba(128, 101, 201, 0.08)"},Wx={flex:1,minWidth:0,height:"100%",padding:0,border:"none",outline:"none",background:"transparent",color:"#333",fontSize:12},Px={width:23,height:23,display:"flex",alignItems:"center",justifyContent:"center",padding:0,border:"none",borderRadius:6,background:"#f3f1f6",color:"#9993a3",cursor:"pointer",flexShrink:0};function Ox({word:i,onSpeak:s,onDelete:a,onClick:c,playing:d=!1,showFavorite:p=!1,onToggleFavorite:f}){const h=i.isFavorite===!0,m=()=>{c==null||c(i)},y=x=>{x.target===x.currentTarget&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),m())};return t.jsxs("article",{style:{...Fx,...c?$x:{}},onClick:c?m:void 0,onKeyDown:c?y:void 0,tabIndex:c?0:void 0,role:c?"button":void 0,"aria-label":c?`查看 ${i.word} 的单词详情`:void 0,title:c?`查看 ${i.word} 详情`:void 0,children:[t.jsxs("div",{style:qx,children:[t.jsxs("div",{style:Ux,children:[t.jsx("h3",{style:Vx,children:i.word}),i.phonetic&&t.jsx("span",{style:Yx,children:i.phonetic})]}),i.meaning&&t.jsx("div",{style:Kx,children:i.meaning})]}),t.jsxs("div",{style:Qx,children:[p&&f&&t.jsx("button",{type:"button",style:{...Jx,...h?Gx:{}},onClick:x=>{x.stopPropagation(),f(i)},title:h?"取消收藏":"收藏","aria-label":h?`取消收藏 ${i.word}`:`收藏 ${i.word}`,children:t.jsx(ls,{size:17,fill:h?"currentColor":"none"})}),s&&t.jsx("button",{type:"button",style:{...Xx,...d?Zx:{}},onClick:x=>{x.stopPropagation(),s(i)},title:"美式发音","aria-label":`播放 ${i.word} 的美式发音`,children:t.jsx(yn,{size:17})}),a&&t.jsx("button",{type:"button",style:ew,onClick:x=>{x.stopPropagation(),a(i)},title:"从个人词库移除","aria-label":`从个人词库移除 ${i.word}`,children:t.jsx(Xn,{size:16})})]})]})}const Fx={display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:"8px 2px",borderBottom:"1px solid #eeeeee"},$x={cursor:"pointer"},qx={flex:1,minWidth:0},Ux={display:"flex",alignItems:"baseline",flexWrap:"wrap",gap:9,minWidth:0},Vx={margin:0,fontSize:15,lineHeight:1.3,fontWeight:500,color:"#333",overflowWrap:"anywhere"},Yx={color:"#888",fontSize:13,lineHeight:1.3,whiteSpace:"nowrap"},Kx={marginTop:2,color:"#555",fontSize:12,lineHeight:1.35},Qx={display:"flex",alignItems:"center",gap:7,flexShrink:0},Jx={width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",border:"none",borderRadius:8,background:"#f5f3fa",color:"#aaa",cursor:"pointer"},Gx={background:"#fff5df",color:"#e5a52f"},Xx={width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",border:"none",borderRadius:8,background:"#eef1ff",color:"#536bd3",cursor:"pointer"},Zx={background:"#dce3ff"},ew={width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",border:"none",borderRadius:8,background:"#fff1f0",color:"#d66b65",cursor:"pointer"},al=10,nw="unfiled",tw="personal",mh={all:"全部",todayAdded:"今日添加",todayLearned:"今日学习",due:"需复习",unlearned:"未学习",known:"已认识",learning:"不认识",familiar:"很熟悉",favorite:"已收藏"};function qo(i){const s=new Date(i),a=s.getFullYear(),c=String(s.getMonth()+1).padStart(2,"0"),d=String(s.getDate()).padStart(2,"0");return`${a}-${c}-${d}`}function rw(i){const[s,a,c]=i.split("-");return`${s}年${Number(a)}月${Number(c)}日`}function iw(i){return!!(i&&Object.prototype.hasOwnProperty.call(mh,i))}function ow({dateKey:i,categoryKey:s,onViewWord:a}){const[c,d]=v.useState([]),[p,f]=v.useState([]),[h,m]=v.useState(!0),[y,x]=v.useState(""),[j,S]=v.useState("newest"),[w,N]=v.useState(1),[C,E]=v.useState(null),q=v.useRef(null),P=s!==null,O=iw(s)?s:"all",Y=v.useCallback(async()=>{m(!0);try{const D=await Ar(P?tw:nw);if(d(D),P){const X=await cs();f(X)}else f([])}catch(J){console.error("加载单词列表失败：",J),d([]),f([])}finally{m(!1)}},[P]);v.useEffect(()=>{Y()},[Y]),v.useEffect(()=>{const J=()=>{Y()};return window.addEventListener("qingxue:words-change",J),()=>{window.removeEventListener("qingxue:words-change",J)}},[Y]),v.useEffect(()=>{x(""),N(1)},[i,s]);const M=v.useCallback(()=>{q.current&&(q.current.pause(),q.current.currentTime=0,q.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel(),E(null)},[]);v.useEffect(()=>()=>{var J;(J=q.current)==null||J.pause(),"speechSynthesis"in window&&window.speechSynthesis.cancel()},[]);const U=v.useMemo(()=>new Map(p.map(J=>[J.wordId,J])),[p]),ee=v.useMemo(()=>{let J=[...c];const D=qo(Date.now());P?J=J.filter(I=>{const k=U.get(I.wordId);switch(O){case"all":return!0;case"todayAdded":return qo(I.createdAt)===D;case"todayLearned":return!!(k&&qo(k.lastLearnedAt)===D);case"due":return!!(k&&k.nextReviewAt!==null&&k.nextReviewAt<=Date.now());case"unlearned":return!k;case"known":return(k==null?void 0:k.masteryStatus)==="review";case"learning":return(k==null?void 0:k.masteryStatus)==="learning";case"familiar":return(k==null?void 0:k.masteryStatus)==="familiar";case"favorite":return I.isFavorite===!0;default:return!0}}):i&&(J=J.filter(I=>qo(I.createdAt)===i));const X=y.trim().toLowerCase();return X&&(J=J.filter(I=>[I.word,I.meaning,I.phonetic,I.partOfSpeech].filter(Boolean).join(" ").toLowerCase().includes(X))),j==="alphabetical"?J.sort((I,k)=>I.word.localeCompare(k.word,"en",{sensitivity:"base"})):J.sort((I,k)=>k.createdAt-I.createdAt),J},[c,U,i,s,P,O,y,j]),F=Math.max(1,Math.ceil(ee.length/al)),$=v.useMemo(()=>{const J=(w-1)*al;return ee.slice(J,J+al)},[ee,w]);v.useEffect(()=>{N(1)},[y,j]),v.useEffect(()=>{w>F&&N(F)},[w,F]);const K=v.useCallback(J=>{if(!("speechSynthesis"in window)){E(null);return}window.speechSynthesis.cancel();const D=new SpeechSynthesisUtterance(J.word);D.lang="en-US",D.rate=.9;const I=window.speechSynthesis.getVoices().find(k=>k.lang.toLowerCase()==="en-us");I&&(D.voice=I),D.onend=()=>{E(null)},D.onerror=()=>{E(null)},E(J.wordId),window.speechSynthesis.speak(D)},[]),oe=v.useCallback(J=>{if(M(),!J.audioUrl){K(J);return}const D=new Audio(J.audioUrl);q.current=D,D.onplay=()=>{E(J.wordId)},D.onended=()=>{E(null),q.current=null},D.onerror=()=>{q.current===D&&(q.current=null,K(J))},E(J.wordId),D.play().catch(()=>{q.current===D&&(q.current=null,K(J))})},[M,K]),ie=v.useCallback(async J=>{if(!P)return;const D=J.isFavorite!==!0;try{await _i(J.wordId,{data:{isFavorite:D}}),d(X=>X.map(I=>I.wordId===J.wordId?{...I,isFavorite:D}:I)),window.dispatchEvent(new Event("qingxue:words-change"))}catch(X){console.error("更新收藏状态失败：",X),window.alert("收藏状态更新失败，请稍后重试。")}},[P]),ge=v.useCallback(J=>{M(),a(J)},[M,a]),Ce=P?mh[O]:i?rw(i):"全部单词",de=y?"没有找到相关单词":P?"这里还没有单词":i?"这一天还没有添加单词":"未命名词库还是空的",Se=y?"试试其他英文单词或中文关键词":"";return t.jsx(Lr,{title:Ce,children:t.jsxs("div",{style:sw,children:[t.jsx(Rx,{value:y,onChange:x,placeholder:"搜索英文、中文释义或音标"}),t.jsxs("div",{style:aw,children:[t.jsx("span",{children:y?`找到 ${ee.length} 个单词`:`共 ${ee.length} 个单词`}),t.jsxs("div",{style:lw,children:[t.jsx(Bg,{size:14,color:"#888"}),t.jsx("button",{type:"button",onClick:()=>S("newest"),style:j==="newest"?ap:wl,children:"最新"}),t.jsx("button",{type:"button",onClick:()=>S("alphabetical"),style:j==="alphabetical"?ap:wl,children:"A-Z"})]})]}),h?t.jsx("div",{style:fw,children:"正在加载单词..."}):ee.length===0?t.jsxs("div",{style:uw,children:[t.jsx(bn,{size:38,strokeWidth:1.4,color:"#b5adca"}),t.jsx("div",{style:pw,children:de}),Se&&t.jsx("div",{style:hw,children:Se})]}):t.jsxs("div",{style:cw,children:[t.jsx("div",{style:dw,children:$.map(J=>t.jsx(Ox,{word:J,onSpeak:oe,playing:C===J.wordId,showFavorite:P,onToggleFavorite:ie,onClick:()=>ge(J)},J.wordId))}),F>1&&t.jsxs("div",{style:gw,children:[t.jsx("button",{type:"button",disabled:w===1,onClick:()=>N(J=>J-1),style:lp,children:"上一页"}),t.jsxs("span",{style:mw,children:["第 ",t.jsx("strong",{children:w})," /"," ",F," 页"]}),t.jsx("button",{type:"button",disabled:w===F,onClick:()=>N(J=>J+1),style:lp,children:"下一页"})]})]})]})})}const sw={display:"flex",flexDirection:"column",gap:14,paddingBottom:30,boxSizing:"border-box"},aw={display:"flex",alignItems:"center",justifyContent:"space-between",color:"#888",fontSize:12},lw={display:"flex",alignItems:"center",gap:5},wl={padding:"5px 9px",border:"none",borderRadius:6,background:"transparent",color:"#888",fontSize:12,cursor:"pointer"},ap={...wl,color:"#526bdc",background:"#edf0ff",fontWeight:600},cw={padding:"8px 14px",border:"1px solid #f0edf4",borderRadius:12,background:"#fff",boxSizing:"border-box"},dw={display:"flex",flexDirection:"column"},uw={padding:"65px 15px",textAlign:"center",color:"#aaa"},pw={color:"#999",fontSize:12,fontWeight:400,marginTop:12},hw={marginTop:7,color:"#999",fontSize:12,lineHeight:1.6},fw={display:"flex",alignItems:"center",justifyContent:"center",padding:30,color:"#898594",fontSize:12},gw={display:"flex",alignItems:"center",justifyContent:"center",gap:20,padding:"22px 0 10px"},lp={padding:"8px 14px",border:"1px solid #e8eaf0",borderRadius:8,background:"#fff",color:"#526bdc",fontSize:12,cursor:"pointer"},mw={color:"#888",fontSize:12};function yw({onImport:i}){const[s,a]=v.useState([]),[c,d]=v.useState(""),[p,f]=v.useState("newest"),[h,m]=v.useState(!0),[y,x]=v.useState(""),[j,S]=v.useState(null),[w,N]=v.useState(null),[C,E]=v.useState(1),q=10,P=async()=>{try{m(!0),x("");const $=await rr();a($)}catch($){console.error("读取词库失败：",$),x("读取词库失败，请稍后重试")}finally{m(!1)}},O=v.useRef(null);v.useEffect(()=>{P()},[]);const Y=v.useMemo(()=>{const $=c.trim().toLowerCase();let K=s.filter(oe=>$?oe.word.toLowerCase().includes($)||oe.meaning.toLowerCase().includes($)||oe.phonetic.toLowerCase().includes($)||oe.partOfSpeech.toLowerCase().includes($)||(oe.pronunciationHint??"").toLowerCase().includes($):!0);return p==="alphabetical"?K=[...K].sort((oe,ie)=>oe.word.localeCompare(ie.word)):K=[...K].sort((oe,ie)=>ie.createdAt-oe.createdAt),K},[s,c,p]);v.useEffect(()=>{E(1)},[c,p]);const M=Math.max(1,Math.ceil(Y.length/q));v.useEffect(()=>{C>M&&E(M)},[C,M]);const U=v.useMemo(()=>{const $=(C-1)*q;return Y.slice($,$+q)},[Y,C]),ee=$=>{const K=$.word;O.current&&(O.current.pause(),O.current.currentTime=0,O.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel();const oe=()=>{if(!("speechSynthesis"in window)){N(null),alert("当前浏览器不支持语音朗读");return}const ie=new SpeechSynthesisUtterance(K);ie.lang="en-US",ie.rate=.85,ie.pitch=1;const Ce=window.speechSynthesis.getVoices().find(de=>de.lang.toLowerCase()==="en-us");Ce&&(ie.voice=Ce),ie.onstart=()=>{N(K)},ie.onend=()=>{N(null)},ie.onerror=de=>{de.error!=="canceled"&&de.error!=="interrupted"&&console.error("语音播放失败：",de.error),N(null)},N(K),window.speechSynthesis.speak(ie)};if($.audioUrl){const ie=new Audio($.audioUrl);O.current=ie,ie.onplay=()=>{N(K)},ie.onended=()=>{N(null),O.current=null},ie.onerror=()=>{O.current===ie&&(O.current=null,oe())},ie.play().catch(()=>{O.current===ie&&(O.current=null,oe())});return}oe()},F=async $=>{if(window.confirm(`确定要从词库中删除 "${$}" 吗？`))try{S($),await Am($),a(oe=>oe.filter(ie=>ie.word.toLowerCase()!==$.toLowerCase()))}catch(oe){console.error("删除单词失败：",oe),alert("删除失败，请重试")}finally{S(null)}};return t.jsxs("div",{className:"word-library",children:[t.jsxs("header",{className:"library-header",children:[t.jsx("div",{children:t.jsx("h1",{children:"我的词库"})}),t.jsxs("div",{className:"header-actions",children:[t.jsxs("button",{className:"import-button",onClick:i,children:[t.jsx(qn,{size:15}),t.jsx("span",{children:"导入单词"})]}),t.jsx("button",{className:"refresh-button",onClick:P,disabled:h,title:"刷新词库",children:t.jsx(rs,{size:17})})]})]}),t.jsxs("section",{className:"library-summary",children:[t.jsx("div",{className:"summary-icon",children:t.jsx(bn,{size:22})}),t.jsx("div",{className:"summary-info",children:t.jsx("span",{children:"全部单词"})}),t.jsxs("div",{className:"summary-info summary-unit",children:[t.jsx("strong",{children:s.length}),t.jsx("span",{children:"个单词"})]})]}),t.jsxs("div",{className:"library-search",children:[t.jsx(mt,{size:18}),t.jsx("input",{type:"text",placeholder:"搜索英文、中文释义或音标",value:c,onChange:$=>d($.target.value)}),c&&t.jsx("button",{className:"clear-search",onClick:()=>d(""),children:"清空"})]}),t.jsxs("div",{className:"library-toolbar",children:[t.jsx("span",{children:c?`找到 ${Y.length} 个单词`:`共 ${s.length} 个单词`}),t.jsxs("div",{className:"sort-options",children:[t.jsx(Wg,{size:14}),t.jsx("button",{className:p==="newest"?"active":"",onClick:()=>f("newest"),children:"最新"}),t.jsx("button",{className:p==="alphabetical"?"active":"",onClick:()=>f("alphabetical"),children:"A-Z"})]})]}),t.jsx("section",{className:"word-list",children:h?t.jsxs("div",{className:"library-state",children:[t.jsx(rs,{size:24,className:"loading-icon"}),t.jsx("p",{children:"正在读取词库..."})]}):y?t.jsxs("div",{className:"library-state",children:[t.jsx("p",{children:y}),t.jsx("button",{onClick:P,children:"重新加载"})]}):Y.length===0?t.jsxs("div",{className:"library-empty",children:[t.jsx(bn,{size:38,strokeWidth:1.4}),t.jsx("h3",{children:c?"没有找到相关单词":"词库还是空的"}),t.jsx("p",{children:c?"试试其他英文单词或中文关键词":"先去导入单词，建立自己的英语词库吧"})]}):U.map($=>t.jsxs("article",{className:"word-item",children:[t.jsxs("div",{className:"word-content",children:[t.jsxs("div",{className:"word-title-row",children:[t.jsx("h3",{children:$.word}),$.partOfSpeech&&t.jsx("span",{className:"word-type",children:$.partOfSpeech})]}),$.phonetic&&t.jsx("div",{className:"word-phonetic",children:$.phonetic}),$.meaning&&t.jsx("div",{className:"word-meaning",children:$.meaning}),$.pronunciationHint&&t.jsxs("div",{className:"word-hint",children:["谐音：",$.pronunciationHint]})]}),t.jsxs("div",{className:"word-actions",children:[t.jsx("button",{className:`word-action audio ${w===$.word?"playing":""}`,onClick:()=>ee($),title:"美式发音",children:t.jsx(yn,{size:17})}),t.jsx("button",{className:"word-action delete",onClick:()=>F($.word),disabled:j===$.word,title:"删除单词",children:t.jsx(Xn,{size:16})})]})]},$.wordId))}),!h&&!y&&Y.length>0&&M>1&&t.jsxs("div",{className:"library-pagination",children:[t.jsx("button",{disabled:C===1,onClick:()=>E($=>$-1),children:"上一页"}),t.jsxs("span",{children:["第 ",t.jsx("strong",{children:C})," / ",M," 页"]}),t.jsx("button",{disabled:C===M,onClick:()=>E($=>$+1),children:"下一页"})]}),t.jsx("style",{children:`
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
      `})]})}function xw(){const[i,s]=v.useState(""),[a,c]=v.useState(!1),[d,p]=v.useState(""),f=async(S,w)=>{if(!a){c(!0),p(S),s("正在查询...");try{const N=await w();s(JSON.stringify(N,null,2))}catch(N){s(N instanceof Error?`查询失败：${N.message}`:`查询失败：${String(N)}`)}finally{c(!1)}}},h=async()=>{const w=(await Bt()).find(C=>C.type==="topic"&&C.name==="Storage测试词库"&&C.description==="用于验证词库 Storage 的创建、修改和状态管理"&&!C.isSystem);return w?{message:"测试词库已经存在，本次复用现有记录。",dictionary:w}:{message:"测试词库创建成功。",dictionary:await _l({name:"Storage测试词库",description:"用于验证词库 Storage 的创建、修改和状态管理"})}},m=async()=>{const S="ba9f2dc7-e76a-407c-8ab8-a2147d131162";if(!await $n(S))throw new Error("测试词库不存在");return{message:"测试词库原始信息恢复成功。",dictionary:await Sm(S,{name:"Storage测试词库",description:"用于验证词库 Storage 的创建、修改和状态管理"})}},y=async()=>{const S="ba9f2dc7-e76a-407c-8ab8-a2147d131162",w=await $n(S);if(!w||w.type!=="topic"||w.name!=="Storage测试词库"||w.isSystem)throw new Error("测试词库不存在或不符合安全条件");return{message:"测试词库停用成功。",dictionary:await Cm(S)}},x=async()=>{const S="ba9f2dc7-e76a-407c-8ab8-a2147d131162",w=await $n(S);if(!w||w.type!=="topic"||w.name!=="Storage测试词库"||w.isSystem)throw new Error("测试词库不存在或不符合安全条件");return{message:"测试词库重新启用成功。",dictionary:await zm(S)}},j=async()=>{const S="ba9f2dc7-e76a-407c-8ab8-a2147d131162",w=await $n(S);if(!w||w.id!==S||w.type!=="topic"||w.name!=="Storage测试词库"||w.description!=="用于验证词库 Storage 的创建、修改和状态管理"||w.isSystem!==!1)throw new Error("测试词库不存在或不符合删除安全条件，已取消删除");await _m(S);const N=await $n(S),C=await Bt();if(N)throw new Error("删除后仍能查询到测试词库");return{message:"测试词库删除成功，删除结果验证通过。",deletedId:S,deletedDictionary:N,remainingDictionaries:C}};return t.jsxs("div",{className:"page-stack dev-tools-page",children:[t.jsxs("div",{className:"dev-tools-header",children:[t.jsx("button",{className:"dev-tools-back-button",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"mine"}))},children:t.jsx(Ot,{size:19})}),t.jsx("div",{className:"dev-tools-header-icon",children:t.jsx(Pg,{size:22})}),t.jsxs("div",{children:[t.jsx("h2",{children:"开发测试工具"}),t.jsx("p",{children:"开发阶段使用的数据与功能测试入口"})]})]}),t.jsxs("section",{className:"dev-tools-section",children:[t.jsx("h3",{children:"数据存储测试"}),t.jsxs("div",{className:"dev-tools-card",children:[t.jsxs("div",{className:"dev-tools-card-title",children:[t.jsx(tr,{size:19}),t.jsx("strong",{children:"词库 Storage"})]}),t.jsx("p",{className:"dev-tools-description",children:"测试词库数据的查询、创建、修改和状态管理。"}),t.jsxs("div",{className:"dev-tools-actions",children:[t.jsxs("button",{disabled:a,onClick:()=>f("查询全部词库",Bt),children:[t.jsx(mt,{size:16}),"查询全部词库"]}),t.jsxs("button",{disabled:a,onClick:()=>f("查询启用词库",jm),children:[t.jsx(mt,{size:16}),"查询启用词库"]}),t.jsxs("button",{disabled:a,onClick:()=>f("按 ID 查询个人词库",()=>$n("personal")),children:[t.jsx(mt,{size:16}),"查询个人词库"]}),t.jsxs("button",{disabled:a,onClick:()=>f("创建测试词库",h),children:[t.jsx(tr,{size:16}),"创建测试词库"]}),t.jsxs("button",{disabled:a,onClick:()=>f("修改测试词库",m),children:[t.jsx(tr,{size:16}),"修改测试词库"]}),t.jsxs("button",{disabled:a,onClick:()=>f("停用测试词库",y),children:[t.jsx(tr,{size:16}),"停用测试词库"]}),t.jsxs("button",{disabled:a,onClick:()=>f("重新启用测试词库",x),children:[t.jsx(tr,{size:16}),"重新启用测试词库"]}),t.jsxs("button",{disabled:a,onClick:()=>{window.confirm("确定删除 Storage测试词库吗？此操作不可恢复。")&&f("删除测试词库",j)},children:[t.jsx(tr,{size:16}),"删除测试词库"]})]})]})]}),t.jsxs("section",{className:"dev-tools-section",children:[t.jsx("h3",{children:"测试结果"}),t.jsxs("div",{className:"dev-tools-result",children:[t.jsxs("div",{className:"dev-tools-result-header",children:[t.jsx("span",{children:d||"等待执行测试"}),a&&t.jsx(bi,{size:16,className:"loading-icon"})]}),t.jsx("pre",{children:i||"点击上方查询按钮，结果将在这里显示。"})]})]}),t.jsx("style",{children:`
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
      `})]})}function ww({word:i,isImageMode:s,onPronunciation:a,onFlip:c}){function d(p){(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),c())}return t.jsx("div",{className:"study-front",children:t.jsxs("div",{className:"study-front-card",role:"button",tabIndex:0,"aria-label":"点击翻转记忆卡片",onClick:c,onKeyDown:d,children:[s?t.jsxs("div",{className:"study-front-image",children:[t.jsx(zi,{size:38}),t.jsx("span",{children:"暂无图片"})]}):t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"study-front-word",children:i.word}),t.jsxs("div",{className:"study-front-pronunciation",children:[t.jsx("span",{children:i.phonetic||"暂无音标"}),t.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:t.jsx(yn,{size:21})})]})]}),s&&t.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:t.jsx(yn,{size:21})})]})})}function vw({word:i,isImageMode:s,onPronunciation:a,onFlip:c}){function d(p){(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),c())}return t.jsx("div",{className:"study-back",children:t.jsx("div",{className:"study-back-card",role:"button",tabIndex:0,"aria-label":"点击翻回记忆卡片",onClick:c,onKeyDown:d,children:s?t.jsxs("div",{className:"study-back-word-content",children:[t.jsx("div",{className:"study-back-word",children:i.word}),t.jsx("div",{className:"study-back-phonetic",children:i.phonetic||"暂无音标"}),t.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:t.jsx(yn,{size:21})})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"study-back-image",children:[t.jsx(zi,{size:38}),t.jsx("span",{children:"暂无图片"})]}),t.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:t.jsx(yn,{size:21})})]})})})}function kw({mode:i,wordKeys:s,onBack:a,onViewWord:c}){const[d,p]=v.useState(null),[f,h]=v.useState([]),[m,y]=v.useState(0),[x,j]=v.useState(!1),[S,w]=v.useState(!0),[N,C]=v.useState(!1),[E,q]=v.useState(!1),[P,O]=v.useState(!1),[Y,M]=v.useState(""),[U,ee]=v.useState(i==="free"),[F,$]=v.useState("image");v.useEffect(()=>{let ne=!1;async function xe(){try{w(!0),M("");const He=Cy();He&&$(He.config.mode);const Ze=await Wl();if(ne)return;const Ge=i==="free"||Ze.todayCompleted;if(ee(Ge),Ge){let we;if(s&&s.length>0?we=(await Promise.all(s.map(async Ae=>{const Pe=await is(Ae);return Pe||Hr("personal",Ae)}))).filter(Ae=>!!Ae):we=await by(),ne)return;if(we.length===0)throw new Error("当前没有可以记忆的单词。");p(null),h(we),y(0),j(!1);return}let Ue=await xy();if(!Ue){if(!He)throw new Error("暂时没有默认记忆模式，请先创建一个记忆模式。");Ue=await wy(He)}const Ee=await Promise.all(Ue.wordIds.map(we=>is(we)));if(Ee.some(we=>!we))throw new Error("部分单词数据不存在，请检查词库。");const ke=Ee;if(ne)return;p(Ue),h(ke),$(Ue.mode);const ae=Math.min(Ue.currentIndex,ke.length);y(ae),j(!1),ae>=ke.length&&(await Zu(Ue.id),ne||(window.dispatchEvent(new Event("qingxue:learning-change")),q(!0)))}catch(He){ne||M(He instanceof Error?He.message:"学习内容加载失败")}finally{ne||w(!1)}}return xe(),()=>{ne=!0}},[]);const K=f[m],oe=f.length,ie=oe>0?Math.min(m/oe*100,100):0,ge=K&&d?d.answers[K.wordId]:void 0,Ce=F==="image";async function de(){if(!K)return;const ne=()=>{if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const xe=new SpeechSynthesisUtterance(K.word);xe.lang="en-US",xe.rate=.85;const Ze=window.speechSynthesis.getVoices().find(Ge=>Ge.lang==="en-US");Ze&&(xe.voice=Ze),window.speechSynthesis.speak(xe)};if(K.audioUrl)try{await new Audio(K.audioUrl).play();return}catch{ne();return}ne()}async function Se(ne){if(!(U||!d||!K||N)&&ge!==ne)try{C(!0);const xe=await vy(d.id,K.wordId,ne);p(xe);const He=xe.currentIndex;He>=oe?(await Zu(d.id),window.dispatchEvent(new Event("qingxue:learning-change")),q(!0)):(y(He),j(!1))}catch(xe){M(xe instanceof Error?xe.message:"保存学习反馈失败")}finally{C(!1)}}function J(){if(N)return;const ne=m+1;if(ne>=oe){O(!0);return}y(ne),j(!1)}async function D(){if(m<=0||N)return;const ne=m-1;if(U){y(ne),j(!1);return}if(d)try{await rh(d.id,ne),y(ne),j(!1)}catch{M("返回上一个失败，请重试。")}}function X(){j(ne=>!ne)}async function I(){if(U){a();return}if(d)try{await ky(d.id,m)}catch{M("保存学习进度失败，请稍后重试。");return}a()}function k(){a()}const _=d?Object.keys(d.answers).length:0,A=d?Object.values(d.answers).filter(ne=>ne==="familiar").length:0,L=d?Object.values(d.answers).filter(ne=>ne==="known").length:0,te=d?Object.values(d.answers).filter(ne=>ne==="forgotten").length:0,ue=d?Object.entries(d.answers).filter(([ne])=>d.wordTypes[ne]==="new").length:0,ye=d?Object.entries(d.answers).filter(([ne])=>d.wordTypes[ne]==="review").length:0;return S?t.jsx("div",{className:"study-page study-loading",children:t.jsxs("div",{className:"study-loading-content",children:[t.jsx("div",{className:"study-loading-icon",children:"📖"}),t.jsx("p",{children:"正在准备学习内容..."})]})}):Y&&(U||!d)?t.jsx("div",{className:"study-page study-empty",children:t.jsxs("div",{className:"study-empty-content",children:[t.jsx(bn,{size:36,color:"#a394d5",strokeWidth:1.5}),t.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),t.jsx("p",{className:"study-empty-description",children:Y}),t.jsx("button",{onClick:a,className:"study-back-button",children:"返回首页"})]})}):P?t.jsx("div",{className:"study-page study-completed",children:t.jsxs("div",{className:"study-complete-card",children:[t.jsx("div",{className:"study-complete-icon",children:t.jsx(kn,{size:34})}),t.jsx("h1",{className:"study-complete-title",children:"自由记忆完成"}),t.jsx("p",{className:"study-complete-description",children:"本次记忆已经结束，继续保持学习习惯。"}),t.jsx("div",{className:"study-stat-grid",children:t.jsxs("div",{className:"study-stat-item",children:[t.jsx("div",{className:"study-stat-number",children:oe}),t.jsx("div",{className:"study-stat-label",children:"记忆单词"})]})}),t.jsx("button",{onClick:k,className:"study-home-button",children:"返回首页"})]})}):E?t.jsx("div",{className:"study-page study-completed",children:t.jsxs("div",{className:"study-complete-card",children:[t.jsx("div",{className:"study-complete-icon",children:t.jsx(kn,{size:34})}),t.jsx("h1",{className:"study-complete-title",children:"今日学习完成"}),t.jsx("p",{className:"study-complete-description",children:"坚持每天学习，让记忆更加牢固。"}),t.jsxs("div",{className:"study-stat-grid",children:[t.jsxs("div",{className:"study-stat-item",children:[t.jsx("div",{className:"study-stat-number",children:_}),t.jsx("div",{className:"study-stat-label",children:"已反馈单词"})]}),t.jsxs("div",{className:"study-stat-item",children:[t.jsx("div",{className:"study-stat-number",children:oe}),t.jsx("div",{className:"study-stat-label",children:"本次学习数量"})]}),t.jsxs("div",{className:"study-stat-item",children:[t.jsx("div",{className:"study-stat-number",children:A}),t.jsx("div",{className:"study-stat-label",children:"很熟悉"})]}),t.jsxs("div",{className:"study-stat-item",children:[t.jsx("div",{className:"study-stat-number",children:L+te}),t.jsx("div",{className:"study-stat-label",children:"需要继续记忆"})]})]}),t.jsxs("div",{className:"study-complete-detail",children:["新单词 ",ue," 个 · 复习单词 ",ye," 个"]}),t.jsx("button",{onClick:k,className:"study-home-button",children:"返回首页"})]})}):K?t.jsxs("div",{className:"study-page study-layout",children:[t.jsx("header",{className:"study-fixed-header",children:t.jsxs("div",{className:"study-fixed-header-inner",children:[t.jsxs("div",{className:"study-toolbar",children:[t.jsxs("button",{type:"button",onClick:I,className:"study-toolbar-back",disabled:N,children:[t.jsx($g,{size:20}),t.jsx("span",{children:"返回"})]}),t.jsxs("div",{className:"study-toolbar-progress",children:[t.jsx("span",{className:"study-toolbar-current",children:Math.min(m+1,oe)}),t.jsx("span",{className:"study-toolbar-separator",children:"/"}),t.jsx("span",{className:"study-toolbar-total",children:oe})]}),t.jsx("button",{type:"button",onClick:D,disabled:m===0||N,className:"study-toolbar-previous",children:"上一个"})]}),t.jsx("div",{className:"study-progress",children:t.jsx("div",{className:"study-progress-inner",style:{width:`${ie}%`}})})]})}),t.jsx("div",{className:"study-detail-toolbar",children:t.jsx("button",{type:"button",className:"study-detail-button",onClick:()=>c(K),title:"查看单词详情","aria-label":"查看单词详情",children:t.jsx(Bp,{size:19})})}),t.jsx("main",{className:"study-main study-middle",children:t.jsx("div",{className:"study-content",children:t.jsx("div",{className:"study-flip-container",children:t.jsxs("div",{className:`study-flip-inner ${x?"is-flipped":""}`,children:[t.jsx("div",{className:"study-flip-face study-flip-front",children:t.jsx(ww,{word:K,isImageMode:Ce,onPronunciation:de,onFlip:X})}),t.jsx("div",{className:"study-flip-face study-flip-back",children:t.jsx(vw,{word:K,isImageMode:Ce,onPronunciation:de,onFlip:X})})]})})})}),!x&&t.jsx("footer",{className:"study-fixed-footer",children:t.jsx("div",{className:"study-footer-inner",children:U?t.jsx("button",{type:"button",onClick:J,disabled:N,className:"study-rating-button",style:{width:"100%"},children:"下一个"}):t.jsxs("div",{className:"study-rating-grid",children:[t.jsx("button",{type:"button",onClick:()=>Se("familiar"),disabled:N,className:"study-rating-button",children:"很熟悉"}),t.jsx("button",{type:"button",onClick:()=>Se("known"),disabled:N,className:"study-rating-button",children:"认识"}),t.jsx("button",{type:"button",onClick:()=>Se("forgotten"),disabled:N,className:"study-rating-button",children:"不认识"})]})})}),Y&&t.jsxs("div",{className:"study-error-toast",children:[t.jsx("span",{children:Y}),t.jsx("button",{onClick:()=>M(""),children:"关闭"})]})]}):t.jsx("div",{className:"study-page study-empty",children:t.jsxs("div",{className:"study-empty-content",children:[t.jsx(bn,{size:36,color:"#a394d5",strokeWidth:1.5}),t.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),t.jsx("p",{className:"study-empty-description",children:"请先添加新单词，或等待复习时间到达"}),t.jsx("button",{onClick:a,className:"study-back-button",children:"返回首页"})]})})}const bw=()=>{const i=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(i)&&i>=1&&i<=1e3?i:10};function jw({onBack:i,initialMode:s,onSave:a}){const[c,d]=v.useState([]),[p,f]=v.useState(!0),[h,m]=v.useState((s==null?void 0:s.name)||""),[y,x]=v.useState((s==null?void 0:s.config.source)||"all"),[j,S]=v.useState((s==null?void 0:s.config.categoryIds)||[]),[w,N]=v.useState((s==null?void 0:s.config.order)||"sequential"),[C,E]=v.useState((s==null?void 0:s.config.mode)||"image"),[q,P]=v.useState((s==null?void 0:s.config.useDailyTarget)??!0),[O]=v.useState(bw),[Y,M]=v.useState((s==null?void 0:s.config.customCount)||20),[U,ee]=v.useState((s==null?void 0:s.config.recentFilter)||"20"),[F,$]=v.useState((s==null?void 0:s.config.recentCount)||20),[K,oe]=v.useState((s==null?void 0:s.config.recentStartDate)||""),[ie,ge]=v.useState((s==null?void 0:s.config.recentEndDate)||"");v.useEffect(()=>{(async()=>{var X;try{const I=await Wt();if(d(I),(X=s==null?void 0:s.config.categoryIds)!=null&&X.length){const k=I.map(_=>_.categoryId);S(s.config.categoryIds.filter(_=>k.includes(_)))}}catch(I){console.error("读取分类失败：",I)}finally{f(!1)}})()},[s]);const Ce=D=>{S(X=>X.includes(D)?X.filter(I=>I!==D):[...X,D])},de=D=>{ee(D),D!=="custom"&&$(Number(D))},Se=h.trim().length>0&&(y!=="categories"||j.length>0)&&Y>=1&&F>=1,J=()=>{if(!Se)return;const D={mode:C,source:y,categoryIds:y==="categories"?j:[],order:w,useDailyTarget:q,customCount:Y,recentFilter:U,recentCount:F,recentStartDate:K,recentEndDate:ie};a(h.trim(),D)};return t.jsxs("div",{className:"learning-setup",children:[t.jsxs("header",{className:"setup-header",children:[t.jsx("button",{className:"back-button",onClick:i,children:t.jsx(Ot,{size:19})}),t.jsxs("div",{children:[t.jsx("h1",{children:s?"编辑记忆模式":"创建记忆模式"}),t.jsx("p",{children:"设置这个模式的学习规则"})]})]}),t.jsxs("section",{className:"setup-section mode-name-section",children:[t.jsxs("div",{className:"section-heading",children:[t.jsx(bn,{size:17}),t.jsx("h2",{children:"记忆模式名称"})]}),t.jsx("input",{className:"mode-name-input",type:"text",maxLength:20,placeholder:"例如：日常背单词、商务英语",value:h,onChange:D=>m(D.target.value)}),t.jsx("p",{className:"mode-name-tip",children:"给这个记忆模式起一个容易辨认的名字。"})]}),t.jsxs("section",{className:"setup-section",children:[t.jsxs("div",{className:"section-heading",children:[t.jsx(bn,{size:17}),t.jsx("h2",{children:"学习范围"})]}),t.jsxs("div",{className:"source-options",children:[t.jsxs("button",{className:`source-option ${y==="all"?"active":""}`,onClick:()=>x("all"),children:[t.jsx("span",{className:"source-icon",children:"📚"}),t.jsx("strong",{children:"全部词库"}),t.jsx("small",{children:"学习所有单词"}),y==="all"&&t.jsx(kn,{className:"selected-check",size:17})]}),t.jsxs("button",{className:`source-option ${y==="categories"?"active":""}`,onClick:()=>x("categories"),children:[t.jsx("span",{className:"source-icon",children:"🗂️"}),t.jsx("strong",{children:"选择分类"}),t.jsx("small",{children:"自主选择学习内容"}),y==="categories"&&t.jsx(kn,{className:"selected-check",size:17})]}),t.jsxs("button",{className:`source-option ${y==="recent"?"active":""}`,onClick:()=>x("recent"),children:[t.jsx("span",{className:"source-icon",children:"🆕"}),t.jsx("strong",{children:"最近新增"}),t.jsx("small",{children:"复习新录入的单词"}),y==="recent"&&t.jsx(kn,{className:"selected-check",size:17})]})]}),y==="categories"&&t.jsxs("div",{className:"category-panel",children:[t.jsxs("div",{className:"panel-title",children:[t.jsx("span",{children:"选择分类"}),t.jsx("small",{children:"可多选"})]}),p?t.jsx("p",{className:"empty-tip",children:"正在读取分类..."}):c.length===0?t.jsx("p",{className:"empty-tip",children:"还没有分类，请先创建分类。"}):t.jsx("div",{className:"category-list",children:c.map(D=>{const X=j.includes(D.categoryId);return t.jsxs("button",{className:`category-item ${X?"selected":""}`,onClick:()=>Ce(D.categoryId),children:[t.jsx("span",{className:"category-emoji",children:"📁"}),t.jsx("span",{className:"category-name",children:D.name}),t.jsx("span",{className:`category-check ${X?"checked":""}`,children:X&&t.jsx(kn,{size:13})})]},D.categoryId)})})]}),y==="recent"&&t.jsxs("div",{className:"category-panel",children:[t.jsx("div",{className:"panel-title",children:t.jsx("span",{children:"新增范围"})}),t.jsxs("div",{className:"filter-label",children:[t.jsx(hl,{size:14}),"按新增数量"]}),t.jsx("div",{className:"choice-row",children:["10","20","50","custom"].map(D=>t.jsx("button",{className:`choice-button ${U===D?"active":""}`,onClick:()=>de(D),children:D==="custom"?"自定义":`最近 ${D} 个`},D))}),U==="custom"&&t.jsxs("div",{className:"custom-count",children:[t.jsx("span",{children:"单词数量"}),t.jsx("input",{type:"number",min:1,max:1e3,value:F,onChange:D=>$(Math.max(1,Math.min(1e3,Number(D.target.value)||1)))})]}),t.jsxs("div",{className:"filter-label date-label",children:[t.jsx(ol,{size:14}),"或按新增日期"]}),t.jsxs("div",{className:"date-fields",children:[t.jsxs("label",{children:[t.jsx("span",{children:"开始日期"}),t.jsx("input",{type:"date",value:K,onChange:D=>oe(D.target.value)})]}),t.jsxs("label",{children:[t.jsx("span",{children:"结束日期"}),t.jsx("input",{type:"date",value:ie,onChange:D=>ge(D.target.value),min:K||void 0})]})]}),t.jsx("p",{className:"filter-tip",children:"不设置日期时，按最近新增数量筛选；设置日期时，按日期范围筛选。"})]})]}),t.jsxs("section",{className:"setup-section",children:[t.jsxs("div",{className:"section-heading",children:[t.jsx(zi,{size:17}),t.jsx("h2",{children:"记忆方式"})]}),t.jsxs("div",{className:"segmented-options",children:[t.jsxs("button",{className:C==="image"?"active":"",onClick:()=>E("image"),children:[t.jsx(zi,{size:16}),"图片记忆"]}),t.jsxs("button",{className:C==="english"?"active":"",onClick:()=>E("english"),children:[t.jsx(Mp,{size:16}),"英文记忆"]})]})]}),t.jsxs("section",{className:"setup-section",children:[t.jsxs("div",{className:"section-heading",children:[t.jsx(gl,{size:17}),t.jsx("h2",{children:"学习顺序"})]}),t.jsxs("div",{className:"segmented-options",children:[t.jsxs("button",{className:w==="sequential"?"active":"",onClick:()=>N("sequential"),children:[t.jsx(Wp,{size:16}),"顺序学习"]}),t.jsxs("button",{className:w==="random"?"active":"",onClick:()=>N("random"),children:[t.jsx(gl,{size:16}),"随机学习"]})]})]}),t.jsxs("section",{className:"setup-section",children:[t.jsxs("div",{className:"section-heading",children:[t.jsx(ol,{size:17}),t.jsx("h2",{children:"学习数量"})]}),t.jsxs("div",{className:"segmented-options",children:[t.jsxs("button",{className:q?"active":"",onClick:()=>P(!0),children:[t.jsx(ol,{size:16}),"每日目标（",O,"）"]}),t.jsxs("button",{className:q?"":"active",onClick:()=>P(!1),children:[t.jsx(kn,{size:16}),"自定义数量"]})]}),!q&&t.jsxs("div",{className:"custom-quantity",children:[t.jsx("button",{onClick:()=>M(D=>Math.max(1,D-5)),disabled:Y<=1,children:"−"}),t.jsx("strong",{children:Y}),t.jsx("button",{onClick:()=>M(D=>Math.min(1e3,D+5)),disabled:Y>=1e3,children:"+"}),t.jsx("span",{children:"个单词"})]})]}),t.jsxs("button",{className:"setup-start-button",onClick:J,disabled:!Se,children:[t.jsx(kn,{size:18}),s?"保存修改":"创建记忆模式"]}),!h.trim()&&t.jsx("p",{className:"start-tip",children:"请先填写记忆模式名称"}),y==="categories"&&j.length===0&&t.jsx("p",{className:"start-tip",children:"请至少选择一个分类"}),t.jsx("style",{children:`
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
      `})]})}function Sw(){const[i,s]=v.useState([]),[a,c]=v.useState(!1),[d,p]=v.useState(null),f=()=>{s(ir())};v.useEffect(()=>{f()},[]);const h=()=>{if(i.length>=Fn){window.alert(`最多只能创建 ${Fn} 个记忆模式`);return}p(null),c(!0)},m=C=>{p(C),c(!0)},y=()=>{p(null),c(!1)},x=(C,E)=>{try{if(d){if(!_y(d.id,{name:C,config:E})){window.alert("保存失败，请重新尝试");return}}else if(!zy(C,E)){window.alert(`最多只能创建 ${Fn} 个记忆模式`);return}p(null),c(!1),f()}catch(q){console.error("保存记忆模式失败：",q),window.alert(q instanceof Error?q.message:"保存失败，请重新尝试")}},j=C=>{Iy(C)&&f()},S=C=>{if(i.length>=Fn){window.alert("最多只能保存 5 个记忆模式，请先删除一个模式。");return}Ny(C)&&f()},w=C=>{if(i.length<=1){window.alert("至少需要保留一个记忆模式。");return}window.confirm(`确定删除「${C.name}」吗？删除后无法恢复。`)&&(Hy(C.id),f())},N=C=>{const E=C.config;return E.source==="all"?"全部词库":E.source==="categories"?`选择分类 · ${E.categoryIds.length} 个`:E.source==="recent"?"最近新增":"未设置"};return a?t.jsx(jw,{onBack:y,initialMode:d,onSave:x}):t.jsxs("div",{className:"memory-management-page",children:[t.jsxs("header",{className:"memory-header",children:[t.jsx("button",{className:"memory-back-button",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"mine"}))},children:t.jsx(Ot,{size:19})}),t.jsxs("div",{children:[t.jsx("h1",{children:"记忆管理"}),t.jsx("p",{children:"管理不同场景下的单词记忆方式"})]})]}),t.jsxs("div",{className:"memory-count-card",children:[t.jsx("div",{className:"memory-count-icon",children:t.jsx(ns,{size:22})}),t.jsxs("div",{className:"memory-count-info",children:[t.jsx("strong",{children:"我的记忆模式"}),t.jsx("span",{children:"可以根据不同学习目标创建专属模式"})]}),t.jsxs("div",{className:"memory-count-number",children:[t.jsx("strong",{children:i.length}),t.jsxs("span",{children:[" / ",Fn]})]})]}),t.jsxs("div",{className:"memory-list-heading",children:[t.jsx("h2",{children:"已保存的模式"}),t.jsxs("span",{children:[i.length," 个模式"]})]}),t.jsx("div",{className:"memory-mode-list",children:i.map(C=>t.jsxs("section",{className:`memory-mode-card ${C.isDefault?"default-mode":""}`,children:[t.jsxs("div",{className:"memory-mode-top",children:[t.jsxs("div",{className:"memory-mode-title",children:[t.jsx("div",{className:"memory-mode-icon",children:t.jsx(ns,{size:19})}),t.jsxs("div",{children:[t.jsx("h3",{children:C.name}),C.isDefault&&t.jsxs("span",{className:"default-label",children:[t.jsx(kn,{size:12}),"当前默认模式"]})]})]}),!C.isDefault&&t.jsxs("button",{className:"set-default-button",onClick:()=>j(C.id),children:[t.jsx(ls,{size:14}),"设为默认"]})]}),t.jsxs("div",{className:"memory-mode-details",children:[t.jsxs("div",{className:"memory-detail-item",children:[t.jsx(bn,{size:14}),t.jsx("span",{children:N(C)})]}),t.jsxs("div",{className:"memory-detail-item",children:[C.config.mode==="image"?t.jsx(zi,{size:14}):t.jsx(Mp,{size:14}),t.jsx("span",{children:C.config.mode==="image"?"图片记忆":"英文记忆"})]}),t.jsxs("div",{className:"memory-detail-item",children:[C.config.order==="random"?t.jsx(gl,{size:14}):t.jsx(Wp,{size:14}),t.jsx("span",{children:C.config.order==="random"?"随机学习":"顺序学习"})]}),t.jsxs("div",{className:"memory-detail-item",children:[t.jsx(kn,{size:14}),t.jsx("span",{children:C.config.useDailyTarget?"跟随每日目标":`自定义 ${C.config.customCount} 个`})]})]}),C.config.source==="recent"&&t.jsx("div",{className:"memory-recent-info",children:C.config.recentStartDate||C.config.recentEndDate?`日期范围：${C.config.recentStartDate||"不限"} 至 ${C.config.recentEndDate||"不限"}`:`最近新增 ${C.config.recentCount} 个单词`}),t.jsxs("div",{className:"memory-mode-actions",children:[t.jsxs("button",{onClick:()=>m(C),children:[t.jsx(im,{size:15}),"编辑"]}),t.jsxs("button",{onClick:()=>S(C.id),disabled:i.length>=Fn,children:[t.jsx(Lp,{size:15}),"复制"]}),t.jsxs("button",{className:"delete-mode-button",onClick:()=>w(C),disabled:i.length<=1,children:[t.jsx(Xn,{size:15}),"删除"]})]})]},C.id))}),t.jsxs("button",{className:"create-memory-button",onClick:h,disabled:i.length>=Fn,children:[t.jsx(qn,{size:19}),i.length>=Fn?"已达到 5 个模式上限":"新建记忆模式"]}),t.jsx("p",{className:"memory-bottom-tip",children:"每个记忆模式都可以独立设置学习范围、记忆方式和学习数量。"}),t.jsx("style",{children:`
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
      `})]})}const Cw={high:"常用",medium:"不常用",low:"生僻"},zw=`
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
`;function _w({word:i,onBack:s}){var E,q;const[a,c]=v.useState("basic"),[d,p]=v.useState(!1),[f,h]=v.useState(i.audioUrl),[m,y]=v.useState(!1),x=v.useRef(!1);v.useEffect(()=>{h(i.audioUrl)},[i.wordId,i.audioUrl]);function j(P){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const O=new SpeechSynthesisUtterance(P);O.lang="en-US",O.rate=.85;const M=window.speechSynthesis.getVoices().find(U=>U.lang.toLowerCase()==="en-us");M&&(O.voice=M),window.speechSynthesis.speak(O)}function S(P){return new Promise(O=>{const Y=new Audio(P);Y.onerror=()=>{O(!1)},Y.play().then(()=>{O(!0)}).catch(()=>{O(!1)})})}async function w(){if(!x.current){x.current=!0,y(!0);try{if(f){if(await S(f))return;h(void 0)}const P=await Vp(i.word),O=P==null?void 0:P.audioUrl;if(!O){j(i.word);return}if(!await S(O)){j(i.word);return}h(O);try{await _i(i.wordId,{data:{audioUrl:O}})}catch(M){console.error("缓存单词发音失败：",M)}}catch(P){console.error("获取单词发音失败：",P),j(i.word)}finally{x.current=!1,y(!1)}}}function N(){i.example&&j(i.example)}function C(P){j(P)}return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:zw}),t.jsxs("div",{className:"wd-page",children:[t.jsxs("header",{className:"wd-header",children:[t.jsxs("button",{type:"button",className:"wd-back-button",onClick:s,"aria-label":"返回",children:[t.jsx(Ot,{size:19}),t.jsx("span",{children:"返回"})]}),t.jsx("h2",{className:"wd-header-title",children:"单词详情"}),t.jsx("div",{className:"wd-header-placeholder"})]}),t.jsxs("main",{className:"wd-main",children:[t.jsxs("section",{className:"wd-word-card",children:[t.jsxs("div",{className:"wd-word-card-top",children:[t.jsxs("div",{className:"wd-word-main",children:[t.jsx("h1",{className:"wd-word-title",children:i.word}),t.jsxs("div",{className:"wd-pronunciation",children:[t.jsx("span",{className:"wd-phonetic",children:i.phonetic||"暂无音标"}),t.jsxs("button",{type:"button",className:"wd-pronunciation-button",onClick:w,disabled:m,"aria-label":"播放美式发音","aria-busy":m,children:[t.jsx(yn,{size:17}),t.jsx("span",{children:m?"正在获取发音...":"美式发音"})]})]})]}),t.jsx("div",{className:"wd-favorite-status",children:i.isFavorite?t.jsxs("span",{className:"wd-favorite-tag",children:[t.jsx(ls,{size:14,fill:"currentColor"}),"已收藏"]}):t.jsx("span",{className:"wd-normal-tag",children:"未收藏"})})]}),t.jsx("div",{className:"wd-word-divider"}),t.jsxs("div",{className:"wd-word-meta",children:[i.partOfSpeech&&t.jsx("span",{className:"wd-pos-tag",children:i.partOfSpeech}),i.frequencyLevel&&t.jsx("span",{className:`wd-frequency-tag wd-frequency-${i.frequencyLevel}`,children:Cw[i.frequencyLevel]})]}),t.jsx("p",{className:"wd-word-meaning",children:i.meaning||"暂无中文释义"})]}),t.jsxs("section",{className:"wd-detail-area",children:[t.jsxs("div",{className:"wd-segment",children:[t.jsxs("button",{type:"button",className:`wd-segment-button ${a==="basic"?"active":""}`,onClick:()=>c("basic"),children:[t.jsx(bn,{size:16}),t.jsx("span",{children:"基本信息"})]}),t.jsxs("button",{type:"button",className:`wd-segment-button ${a==="conversation"?"active":""}`,onClick:()=>c("conversation"),children:[t.jsx($u,{size:16}),t.jsx("span",{children:"情景对话"}),(E=i.conversations)!=null&&E.length?t.jsx("span",{className:"wd-tab-count",children:i.conversations.length}):null]})]}),a==="basic"&&t.jsxs("div",{className:"wd-panel",children:[typeof i.image=="string"&&i.image.trim()!==""&&t.jsx("div",{className:"wd-image-wrapper",children:t.jsx("img",{src:i.image,alt:i.word,className:"wd-word-image",onError:P=>{var O;(O=P.currentTarget.parentElement)==null||O.remove()}})}),t.jsxs("section",{className:"wd-info-card",children:[t.jsxs("div",{className:"wd-section-heading",children:[t.jsx("div",{className:"wd-section-icon wd-icon-purple",children:t.jsx(em,{size:18})}),t.jsx("div",{children:t.jsx("h3",{children:"中文谐音"})})]}),t.jsx("div",{className:"wd-info-content wd-hint-content",children:i.pronunciationHint||"还没有录入中文谐音"})]}),t.jsxs("section",{className:"wd-info-card",children:[t.jsxs("div",{className:"wd-section-heading",children:[t.jsx("div",{className:"wd-section-icon wd-icon-yellow",children:t.jsx(Bp,{size:18})}),t.jsx("div",{children:t.jsx("h3",{children:"记忆提示"})})]}),t.jsx("div",{className:"wd-info-content",children:i.visualHint||"还没有录入记忆提示"})]}),t.jsxs("section",{className:"wd-info-card",children:[t.jsxs("div",{className:"wd-section-heading",children:[t.jsx("div",{className:"wd-section-icon wd-icon-orange",children:t.jsx(bn,{size:18})}),t.jsx("div",{children:t.jsx("h3",{children:"常用例句"})})]}),i.example?t.jsxs("div",{className:"wd-example-card",children:[t.jsxs("div",{className:"wd-example-english",children:[t.jsx("p",{children:i.example}),t.jsx("button",{type:"button",className:"wd-small-audio",onClick:N,"aria-label":"播放例句",children:t.jsx(yn,{size:17})})]}),i.exampleTranslation&&t.jsx("p",{className:"wd-example-chinese",children:i.exampleTranslation})]}):t.jsx("div",{className:"wd-info-content",children:"暂无常用例句"})]}),t.jsxs("section",{className:"wd-info-card",children:[t.jsxs("div",{className:"wd-section-heading",children:[t.jsx("div",{className:"wd-section-icon wd-icon-gray",children:t.jsx(zl,{size:18})}),t.jsx("div",{children:t.jsx("h3",{children:"我的备注"})})]}),t.jsx("div",{className:"wd-info-content",children:i.notes||"还没有添加备注"})]})]}),a==="conversation"&&t.jsx("div",{className:"wd-panel wd-conversation-panel",children:(q=i.conversations)!=null&&q.length?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"wd-conversation-toolbar",children:t.jsx("button",{type:"button",className:"wd-translation-toggle",onClick:()=>p(P=>!P),children:d?"隐藏中文":"显示中文"})}),t.jsx("div",{className:"wd-conversation-list",children:i.conversations.map((P,O)=>{var Y;return t.jsxs("section",{className:"wd-scene-card",children:[t.jsxs("div",{className:"wd-scene-heading",children:[t.jsxs("span",{className:"wd-scene-number",children:["场景 ",String(O+1).padStart(2,"0")]}),t.jsx("h3",{children:P.scene||`场景 ${O+1}`})]}),(Y=P.dialogue)!=null&&Y.length?t.jsx("div",{className:"wd-dialogue-list",children:P.dialogue.map((M,U)=>{var ee;return t.jsxs("div",{className:"wd-dialogue-item",children:[t.jsxs("div",{className:"wd-dialogue-top",children:[t.jsx("span",{className:"wd-speaker",children:M.speaker||"对话"}),t.jsx("button",{type:"button",className:"wd-small-audio",onClick:()=>C(M.english),"aria-label":`播放对话：${M.english}`,children:t.jsx(yn,{size:17})})]}),t.jsx("p",{className:"wd-dialogue-english",children:M.english}),M.phonetic&&t.jsx("p",{className:"wd-dialogue-phonetic",children:M.phonetic}),d&&M.pronunciationHint&&t.jsxs("div",{className:"wd-dialogue-hint",children:[t.jsx("span",{children:"谐音"}),M.pronunciationHint]}),d&&M.chinese&&t.jsx("p",{className:"wd-dialogue-chinese",children:M.chinese}),(ee=M.linking)!=null&&ee.length?t.jsxs("div",{className:"wd-linking-box",children:[t.jsxs("div",{className:"wd-linking-heading",children:[t.jsx(tm,{size:15}),t.jsx("span",{children:"联读规则"})]}),M.linking.map((F,$)=>t.jsxs("div",{className:"wd-linking-rule",children:[t.jsx("p",{className:"wd-linking-text",children:F.text}),t.jsx("p",{className:"wd-linking-description",children:F.rule})]},$))]}):null]},U)})}):t.jsx("div",{className:"wd-empty-content",children:"暂无对话内容"})]},O)})})]}):t.jsxs("div",{className:"wd-empty-conversation",children:[t.jsx("div",{className:"wd-empty-conversation-icon",children:t.jsx($u,{size:32})}),t.jsx("h3",{children:"暂无情景对话"}),t.jsx("p",{children:"这个单词还没有添加情景对话内容"})]})})]})]})]})]})}const cp=["dictionaryName","dictionaryType","word","phonetic","meaning","partOfSpeech","example","exampleTranslation","audioUrl","meanings","synonyms","antonyms","pronunciationHint","visualHint","notes","categories"];function Nw(){return{dictionaryName:"",dictionaryType:"",word:"",phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:"",audioUrl:"",meanings:"",synonyms:"",antonyms:"",pronunciationHint:"",visualHint:"",notes:"",categories:""}}function vl(i){return i==null?"":String(i).trim()}function Uo(i,s){return i.trim()?JSON.parse(i):s}function Iw(i){const s=[];let a=[],c="",d=!1;for(let p=0;p<i.length;p++){const f=i[p],h=i[p+1];if(d){f==='"'&&h==='"'?(c+='"',p++):f==='"'?d=!1:c+=f;continue}if(f==='"'){d=!0;continue}if(f===","){a.push(c),c="";continue}if(f===`
`){a.push(c),s.push(a),a=[],c="";continue}if(f==="\r"){h===`
`&&p++,a.push(c),s.push(a),a=[],c="";continue}c+=f}if(d)throw new Error("CSV 文件存在未闭合的双引号");return(c!==""||a.length>0)&&(a.push(c),s.push(a)),s.filter(p=>p.some(f=>f.trim()!==""))}function Hw(i){const s=i.replace(/^\uFEFF/,""),a=Iw(s);if(a.length<2)throw new Error("CSV 文件没有有效的数据行");const c=a[0].map(p=>vl(p));if(!c.includes("word"))throw new Error("CSV 文件缺少必需字段：word");const d=[];for(let p=1;p<a.length;p++){const f=a[p],h=Nw();c.forEach((m,y)=>{if(m in h){const x=m;h[x]=vl(f[y]??"")}}),d.push(h)}return{headers:c,records:d,totalRows:d.length}}async function yh(i){if(!i.name.toLowerCase().endsWith(".csv"))throw new Error("请选择 CSV 文件");const s=await i.text();return Hw(s)}function Vo(i,s,a,c){if(i.trim())try{JSON.parse(i)}catch{c.push({rowNumber:s,field:a,message:`${a} 不是有效的 JSON 格式`})}}function Yo(i,s,a,c){if(i.trim())try{const d=JSON.parse(i);Array.isArray(d)||c.push({rowNumber:s,field:a,message:`${a} 必须是 JSON 数组`})}catch{}}function Aw(i,s){const a=[];return vl(i.word)||a.push({rowNumber:s,field:"word",message:"单词不能为空"}),i.dictionaryType&&i.dictionaryType!=="personal"&&i.dictionaryType!=="topic"&&a.push({rowNumber:s,field:"dictionaryType",message:"词库类型只能是 personal 或 topic"}),Vo(i.meanings,s,"meanings",a),Vo(i.synonyms,s,"synonyms",a),Vo(i.antonyms,s,"antonyms",a),Vo(i.categories,s,"categories",a),Yo(i.meanings,s,"meanings",a),Yo(i.synonyms,s,"synonyms",a),Yo(i.antonyms,s,"antonyms",a),Yo(i.categories,s,"categories",a),a}function xh(i){return i.flatMap((s,a)=>Aw(s,a+2))}function wh(i){return{...i,meanings:Uo(i.meanings,[]),synonyms:Uo(i.synonyms,[]),antonyms:Uo(i.antonyms,[]),categories:Uo(i.categories,[])}}function kl(i){return typeof i!="string"?"":i.trim().toLocaleLowerCase()}function ot(i){return i==null?!0:typeof i=="string"?i.trim()==="":Array.isArray(i)?i.length===0:!1}function Ew(i,s){return Object.entries(s).some(([a,c])=>ot(i[a])&&!ot(c))}function Dw(i,s){const a={...i};return Object.keys(s).forEach(c=>{ot(i[c])&&!ot(s[c])&&(a[c]=s[c])}),a}function Lw(i,s=[]){const a=xh(i),c=new Set(a.map(h=>h.rowNumber)),d=new Set(s.map(kl).filter(Boolean));let p=0,f=0;return i.forEach((h,m)=>{if(c.has(m+2))return;const y=kl(h.word);y&&(d.has(y)?f++:(p++,d.add(y)))}),{total:i.length,valid:i.length-c.size,invalid:c.size,newWords:p,duplicateWords:f,errors:a}}function Tw(i){const s=wh(i);if(typeof s.word!="string"||!s.word.trim())throw new Error("单词不能为空");return{word:s.word.trim(),phonetic:s.phonetic,meaning:s.meaning,partOfSpeech:s.partOfSpeech,example:s.example,exampleTranslation:s.exampleTranslation,audioUrl:s.audioUrl||void 0,meanings:s.meanings,synonyms:s.synonyms,antonyms:s.antonyms}}function Rw(i,s){const a={};return ot(i.pronunciationHint)&&!ot(s.pronunciationHint)&&(a.pronunciationHint=s.pronunciationHint),ot(i.visualHint)&&!ot(s.visualHint)&&(a.visualHint=s.visualHint),ot(i.notes)&&!ot(s.notes)&&(a.notes=s.notes),a}async function dp(i,s,a){if(!i)return!1;const c=i,d=s,p=Ew(c,d),f=Rw(i,a),h=Object.keys(f).length>0;if(!p&&!h)return!1;const m=Dw(c,d);return await _i(i.wordId,{data:m,...f}),!0}async function Mw(i,s){const c=wh(s).categories;if(!Array.isArray(c)||c.length===0)return;let d=await Wt();const p=await Hi(i),f=new Set(p.map(h=>h.categoryId));for(const h of c){if(!h||typeof h.name!="string")continue;const m=h.name.trim();if(!m)continue;let y=d.find(x=>typeof x.name=="string"&&x.name.trim().toLocaleLowerCase()===m.toLocaleLowerCase());if(!y)try{y=await Zp({name:m}),d.push(y)}catch{if(d=await Wt(),y=d.find(x=>typeof x.name=="string"&&x.name.trim().toLocaleLowerCase()===m.toLocaleLowerCase()),!y)throw new Error(`分类创建失败：${m}`)}f.has(y.categoryId)||(await Hl(i,y.categoryId,h.level||"common"),f.add(y.categoryId))}}async function Bw(i){if(i.target.type==="personal"){const a=await $n(i.target.dictionaryId);if(!a)throw new Error("目标个人词库不存在");if(a.status!=="active")throw new Error("目标词库已停用，不能导入");return a.id}if(typeof i.target.name!="string"||!i.target.name.trim())throw new Error("新词库名称不能为空");return(await _l({name:i.target.name.trim(),description:i.target.description})).id}async function vh(i,s){const a=xh(i),c=new Set(a.map(x=>x.rowNumber)),d=await Bw(s);let p=0,f=0,h=0,m=0,y=0;for(let x=0;x<i.length;x++){const j=i[x],S=x+2;if(c.has(S)){m++;continue}try{const w=Tw(j);if(!kl(w.word)){m++;continue}let C=await Hr(d,w.word.trim()),E;if(C){const q=await dp(C,w,j);E=C.wordId,q?f++:h++}else{const q=await Il({data:w,dictionaryId:d});if(C=await Hr(d,w.word.trim()),!C)throw new Error("单词写入后无法读取");E=C.wordId,q==="added"?p++:await dp(C,w,j)?f++:h++}s.importCategories&&await Mw(E,j)}catch(w){y++,a.push({rowNumber:S,field:"",message:w instanceof Error?w.message:"导入失败"})}}return{dictionaryId:d,total:i.length,added:p,merged:f,duplicated:h,skipped:m,failed:y,errors:a}}function up(i){if(i==null)return"";const s=String(i);return/[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s}function Ww(i){const s=cp.join(","),a=i.map(c=>cp.map(d=>{const p=c[d];return up(d==="meanings"||d==="synonyms"||d==="antonyms"||d==="categories"?typeof p=="string"?p:JSON.stringify(p??[]):p)}).join(","));return[s,...a].join(`\r
`)}function Pw(i){const s=Ww(i);return new Blob(["\uFEFF",s],{type:"text/csv;charset=utf-8;"})}function Ow(i,s){const a=Pw(i),c=URL.createObjectURL(a),d=document.createElement("a");d.href=c,d.download=s.toLowerCase().endsWith(".csv")?s:`${s}.csv`,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(c)}async function Fw(i){const s=await Hi(i),a=await Wt();return s.flatMap(c=>{const d=a.find(p=>p.categoryId===c.categoryId);return d?[{name:d.name,level:c.level}]:[]})}async function $w(i,s,a){const c=i,d=await Fw(i.wordId);return{dictionaryName:s,dictionaryType:a,word:c.word,phonetic:c.phonetic,meaning:c.meaning,partOfSpeech:c.partOfSpeech,example:c.example??"",exampleTranslation:c.exampleTranslation??"",audioUrl:c.audioUrl||"",meanings:JSON.stringify(c.meanings??[]),synonyms:JSON.stringify(c.synonyms??[]),antonyms:JSON.stringify(c.antonyms??[]),pronunciationHint:i.pronunciationHint??"",visualHint:i.visualHint??"",notes:i.notes??"",categories:JSON.stringify(d)}}function qw(i){return`${i.trim().replace(/[\\/:*?"<>|]/g,"_")||"words"}_${Date.now()}.csv`}async function ll(i,s){const a=await Bt(),c=new Map(a.map(h=>[h.id,h]));let d=[],p="words";if(i==="dictionary"){if(!s)throw new Error("请指定要导出的词库");const h=await $n(s);if(!h)throw new Error("指定的词库不存在");d=await Ar(s),p=h.name}if(i==="category"){if(!s)throw new Error("请指定要导出的分类");const h=await eh(s);if(!h)throw new Error("指定的分类不存在");const m=await rr(),y=[];for(const x of m)(await Hi(x.wordId)).some(S=>S.categoryId===s)&&y.push(x);d=y,p=h.name}i==="all"&&(d=await rr(),p="全部自有词库");const f=[];for(const h of d){const m=c.get(h.dictionaryId);m&&f.push(await $w(h,m.name,m.type))}if(f.length===0)throw new Error("没有可导出的单词");Ow(f,qw(p))}function Uw({onBack:i}){const s=v.useRef(null),[a,c]=v.useState("import"),[d,p]=v.useState(!1),[f,h]=v.useState(""),[m,y]=v.useState(""),[x,j]=v.useState([]),[S,w]=v.useState([]),[N,C]=v.useState("personal"),[E,q]=v.useState("personal"),[P,O]=v.useState(""),[Y,M]=v.useState(""),[U,ee]=v.useState(!0),[F,$]=v.useState(null),[K,oe]=v.useState([]),[ie,ge]=v.useState(null),[Ce,de]=v.useState("personal"),[Se,J]=v.useState(""),[D,X]=v.useState("dictionary");v.useEffect(()=>{I()},[]);async function I(){try{const[L,te]=await Promise.all([Bt(),Wt()]),ue=L.filter(ye=>ye.status==="active");j(ue),w(te),ue.some(ye=>ye.id===Ce)||de("personal")}catch(L){console.error(L),y("加载词库和分类失败")}}async function k(L){var ue;const te=(ue=L.target.files)==null?void 0:ue[0];if(te){if(y(""),h(""),ge(null),oe([]),$(te),!te.name.toLowerCase().endsWith(".csv")){y("请选择 CSV 格式文件");return}p(!0);try{const ye=await yh(te),ne=await Lw(ye.records);oe(ye.records),ge(ne)}catch(ye){console.error(ye),y(ye instanceof Error?ye.message:"CSV 文件解析失败")}finally{p(!1)}}}async function _(){if(!ie||!F||ie.valid===0){y("请先选择有效的 CSV 文件");return}if(N==="new"&&!P.trim()){y("请输入新词库名称");return}if(N==="existing"&&!E){y("请选择目标词库");return}p(!0),y(""),h("");try{const L=N==="new"?{type:"topic",name:P.trim(),description:Y.trim()}:{type:"personal",dictionaryId:N==="personal"?"personal":E};await vh(K,{target:L,importCategories:U}),h("CSV 导入成功"),$(null),oe([]),ge(null),s.current&&(s.current.value=""),window.dispatchEvent(new Event("qingxue:words-change")),await I()}catch(L){console.error(L),y(L instanceof Error?L.message:"CSV 导入失败")}finally{p(!1)}}async function A(){p(!0),y(""),h("");try{D==="all"?await ll("all"):D==="category"?await ll("category",Se):await ll("dictionary",Ce),h("CSV 导出成功")}catch(L){console.error(L),y(L instanceof Error?L.message:"CSV 导出失败")}finally{p(!1)}}return t.jsxs("div",{className:"page-container",children:[t.jsxs("div",{className:"page-header",children:[t.jsx("button",{type:"button",className:"icon-button",onClick:i,"aria-label":"返回",children:t.jsx(Ot,{size:20})}),t.jsxs("div",{children:[t.jsx("h1",{children:"CSV 导入 / 导出"}),t.jsx("p",{children:"管理你的单词数据"})]})]}),t.jsxs("div",{className:"csv-tabs",children:[t.jsxs("button",{type:"button",className:a==="import"?"active":"",onClick:()=>{c("import"),y(""),h("")},children:[t.jsx(Pp,{size:17}),"导入"]}),t.jsxs("button",{type:"button",className:a==="export"?"active":"",onClick:()=>{c("export"),y(""),h("")},children:[t.jsx(fl,{size:17}),"导出"]})]}),f&&t.jsxs("div",{className:"csv-message success",children:[t.jsx(ts,{size:18}),f]}),m&&t.jsxs("div",{className:"csv-message error",children:[t.jsx(qg,{size:18}),m]}),a==="import"&&t.jsxs("section",{className:"csv-section",children:[t.jsx("h2",{children:"导入单词"}),t.jsx("p",{className:"csv-description",children:"选择 CSV 文件，预览数据后确认导入。"}),t.jsxs("button",{type:"button",className:"csv-upload",onClick:()=>{var L;return(L=s.current)==null?void 0:L.click()},disabled:d,children:[d?t.jsx(bi,{size:24,className:"spin"}):t.jsx(Tp,{size:28}),t.jsx("strong",{children:F?F.name:"点击选择 CSV 文件"}),t.jsx("span",{children:"支持轻学单词标准 CSV 格式"})]}),t.jsx("input",{ref:s,type:"file",accept:".csv,text/csv",hidden:!0,onChange:k}),t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"导入目标"}),t.jsxs("div",{className:"csv-radio-list",children:[t.jsxs("label",{children:[t.jsx("input",{type:"radio",checked:N==="personal",onChange:()=>C("personal")}),"个人词库"]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",checked:N==="existing",onChange:()=>C("existing")}),"已有主题词库"]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",checked:N==="new",onChange:()=>C("new")}),"新建主题词库"]})]})]}),N==="existing"&&t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"选择主题词库"}),t.jsx("select",{value:E,onChange:L=>q(L.target.value),children:x.filter(L=>L.type==="topic").map(L=>t.jsx("option",{value:L.id,children:L.name},L.id))})]}),N==="new"&&t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"新词库名称"}),t.jsx("input",{value:P,onChange:L=>O(L.target.value),placeholder:"例如：商务英语",maxLength:50})]}),t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"词库描述（选填）"}),t.jsx("textarea",{value:Y,onChange:L=>M(L.target.value),placeholder:"简单介绍这个词库",rows:3})]})]}),t.jsxs("label",{className:"csv-checkbox",children:[t.jsx("input",{type:"checkbox",checked:U,onChange:L=>ee(L.target.checked)}),"同时导入分类及单词分类关联"]}),ie&&t.jsxs("div",{className:"csv-preview",children:[t.jsx("h3",{children:"导入预览"}),t.jsxs("div",{className:"csv-stat-grid",children:[t.jsxs("div",{children:[t.jsx("strong",{children:ie.total}),t.jsx("span",{children:"总记录"})]}),t.jsxs("div",{children:[t.jsx("strong",{children:ie.valid}),t.jsx("span",{children:"有效记录"})]}),t.jsxs("div",{children:[t.jsx("strong",{children:ie.newWords}),t.jsx("span",{children:"新单词"})]}),t.jsxs("div",{children:[t.jsx("strong",{children:ie.duplicateWords}),t.jsx("span",{children:"重复单词"})]})]}),ie.invalid>0&&t.jsxs("div",{className:"csv-errors",children:[t.jsxs("strong",{children:[ie.invalid," 条记录存在问题"]}),ie.errors.map((L,te)=>t.jsxs("p",{children:["第 ",L.rowNumber," 行",L.field?`（${L.field}）`:"","：",L.message]},`${L.rowNumber}-${te}`))]}),t.jsx("p",{className:"csv-hint",children:"重复单词将自动合并。已有非空字段会保留， CSV 只补充已有数据中为空的字段。"})]}),t.jsx("button",{type:"button",className:"csv-primary-button",onClick:_,disabled:d||!ie||ie.valid===0||N==="new"&&!P.trim()||N==="existing"&&!x.some(L=>L.id===E&&L.type==="topic"),children:d?t.jsxs(t.Fragment,{children:[t.jsx(bi,{size:18,className:"spin"}),"正在导入..."]}):"确认导入"})]}),a==="export"&&t.jsxs("section",{className:"csv-section",children:[t.jsx("h2",{children:"导出单词"}),t.jsx("p",{className:"csv-description",children:"将词库数据导出为 CSV 文件，可使用 Excel 打开。"}),t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"导出范围"}),t.jsxs("div",{className:"csv-radio-list",children:[t.jsxs("label",{children:[t.jsx("input",{type:"radio",checked:D==="dictionary",onChange:()=>X("dictionary")}),"整个词库"]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",checked:D==="category",onChange:()=>X("category")}),"按分类导出"]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",checked:D==="all",onChange:()=>X("all")}),"全部自有词库"]})]})]}),D==="dictionary"&&t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"选择词库"}),t.jsx("select",{value:Ce,onChange:L=>de(L.target.value),children:x.map(L=>t.jsx("option",{value:L.id,children:L.name},L.id))})]}),D==="category"&&t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"csv-field",children:[t.jsx("label",{children:"选择分类"}),t.jsxs("select",{value:Se,onChange:L=>J(L.target.value),children:[t.jsx("option",{value:"",children:"请选择分类"}),S.map(L=>t.jsx("option",{value:L.categoryId,children:L.name},L.categoryId))]})]}),t.jsx("p",{className:"csv-hint",children:"按分类导出时，将导出该分类关联的单词。"})]}),D==="all"&&t.jsx("p",{className:"csv-hint",children:"导出个人词库和所有主题词库，并保留词库名称及类型信息。"}),t.jsx("button",{type:"button",className:"csv-primary-button",onClick:A,disabled:d||D==="category"&&!Se||D==="dictionary"&&!x.some(L=>L.id===Ce),children:d?t.jsxs(t.Fragment,{children:[t.jsx(bi,{size:18,className:"spin"}),"正在生成..."]}):t.jsxs(t.Fragment,{children:[t.jsx(fl,{size:18}),"导出 CSV 文件"]})})]})]})}function kh({tabs:i,value:s,onChange:a,className:c=""}){const d={display:"flex",alignItems:"center",width:"100%",gap:3,padding:3,borderRadius:9,background:"#f3efff",boxSizing:"border-box"},p=f=>({flex:1,minWidth:0,padding:"7px 8px",border:"none",borderRadius:7,background:f?"#ffffff":"transparent",color:f?"#7658c5":"#89819e",fontSize:13,fontWeight:f?600:400,cursor:"pointer",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",transition:"all 0.18s ease",boxShadow:f?"0 1px 3px rgba(104, 78, 165, 0.10)":"none"});return t.jsx("div",{className:c,style:d,role:"tablist",children:i.map(f=>{const h=s===f.value;return t.jsx("button",{type:"button",role:"tab","aria-selected":h,disabled:f.disabled,onClick:()=>a(f.value),style:{...p(h),opacity:f.disabled?.4:1,cursor:f.disabled?"not-allowed":"pointer"},children:f.label},f.value)})})}const pp=`\uFEFFword,phonetic,meaning,partOfSpeech,pronunciationHint,frequencyLevel,image\r
potato,/pəˈteɪtoʊ/,土豆；马铃薯,noun,破-TAY-偷,high,vegetables/potato.png`,hp=`[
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
  ]`;function Vw(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}const Yw={async parse(i){if(!i.file)throw new Error("请选择 CSV 文件");const a=(await yh(i.file)).records.filter(Vw);return{total:a.length,records:a,errors:[]}}};function Kw(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function Qw(i){if(!i.trim())throw new Error("JSON 内容不能为空");let s;try{s=JSON.parse(i)}catch{throw new Error("JSON 格式不正确，请检查内容")}if(!Array.isArray(s))throw new Error('JSON 根节点必须是数组，例如 [{ "word": "potato" }]');const a=[],c=[];return s.forEach((d,p)=>{Kw(d)?a.push(d):c.push({row:p+1,message:"该条数据不是有效的单词对象"})}),{total:s.length,records:a,errors:c}}function Ai(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function Er(i){return typeof i=="string"&&i.trim().length>0}function bh(i){return i==="high"||i==="medium"||i==="low"}function Jw(i){return i==="common"||i==="uncommon"||i==="rare"}function Gw(i,s,a){if(i===void 0)return!0;if(!Array.isArray(i))return a.push({row:s,field:"categories",message:"必须是数组"}),!1;let c=!0;return i.forEach((d,p)=>{const f=`categories[${p}]`;if(!Ai(d)){a.push({row:s,field:f,message:"分类必须是对象"}),c=!1;return}Er(d.name)||(a.push({row:s,field:`${f}.name`,message:"分类名称不能为空"}),c=!1),Jw(d.level)||(a.push({row:s,field:`${f}.level`,message:"分类等级只能是 common、uncommon 或 rare"}),c=!1)}),c}function Xw(i,s,a,c){if(i===void 0)return!0;if(!Array.isArray(i))return c.push({row:a,field:s,message:"必须是数组"}),!1;let d=!0;return i.forEach((p,f)=>{const h=`${s}[${f}]`;if(!Ai(p)){c.push({row:a,field:h,message:"必须是对象"}),d=!1;return}Er(p.text)||(c.push({row:a,field:`${h}.text`,message:"联读内容不能为空"}),d=!1),Er(p.rule)||(c.push({row:a,field:`${h}.rule`,message:"联读规则不能为空"}),d=!1)}),d}function Zw(i,s,a,c){if(!Array.isArray(i))return c.push({row:a,field:s,message:"必须是数组"}),!1;if(i.length===0)return c.push({row:a,field:s,message:"对话内容不能为空"}),!1;let d=!0;return i.forEach((p,f)=>{const h=`${s}[${f}]`;if(!Ai(p)){c.push({row:a,field:h,message:"必须是对象"}),d=!1;return}["speaker","english","chinese"].forEach(y=>{Er(p[y])||(c.push({row:a,field:`${h}.${y}`,message:"字段不能为空"}),d=!1)}),p.phonetic!==void 0&&typeof p.phonetic!="string"&&(c.push({row:a,field:`${h}.phonetic`,message:"必须是字符串"}),d=!1),p.pronunciationHint!==void 0&&typeof p.pronunciationHint!="string"&&(c.push({row:a,field:`${h}.pronunciationHint`,message:"必须是字符串"}),d=!1),Xw(p.linking,`${h}.linking`,a,c)||(d=!1)}),d}function e1(i,s,a){if(i===void 0)return!0;if(!Array.isArray(i))return a.push({row:s,field:"conversations",message:"必须是数组"}),!1;let c=!0;return i.forEach((d,p)=>{const f=`conversations[${p}]`;if(!Ai(d)){a.push({row:s,field:f,message:"必须是对象"}),c=!1;return}Er(d.scene)||(a.push({row:s,field:`${f}.scene`,message:"场景名称不能为空"}),c=!1),Zw(d.dialogue,`${f}.dialogue`,s,a)||(c=!1)}),c}function n1(i,s,a){if(!Ai(i))return a.push({row:s,message:"单词记录必须是对象"}),!1;const c=a.length,d={...i};return bh(d.frequencyLevel)||delete d.frequencyLevel,["word","phonetic","meaning","partOfSpeech"].forEach(h=>{Er(d[h])||a.push({row:s,field:h,message:"必填字段不能为空"})}),["example","exampleTranslation","audioUrl","pronunciationHint","visualHint","notes"].forEach(h=>{d[h]!==void 0&&typeof d[h]!="string"&&a.push({row:s,field:h,message:"必须是字符串"})}),d.image!==void 0&&typeof d.image!="string"&&a.push({row:s,field:"image",message:"必须是图片相对路径字符串，例如 vegetables/potato.png"}),Gw(d.categories,s,a),e1(d.conversations,s,a),a.length===c}function t1(i){const s=[],a=[];return i.forEach((c,d)=>{if(!n1(c,d+1,a))return;const p={...c};bh(p.frequencyLevel)||delete p.frequencyLevel,s.push(p)}),{records:s,errors:a}}function jh(i){const s=Qw(i),a=t1(s.records),c=s.errors.map(d=>({row:d.row??0,message:d.message}));return{total:s.total,records:a.records,errors:[...c,...a.errors]}}const r1={async parse(i){if(!i.file&&!i.text)throw new Error("请选择 JSON 文件");const s=i.text??await i.file.text(),a=jh(s);return{total:a.total,records:a.records,errors:a.errors.map(c=>({row:c.row,message:c.field?`${c.field}：${c.message}`:c.message}))}}},i1={async parse(i){var a;if(!((a=i.text)!=null&&a.trim()))throw new Error("JSON 文本内容不能为空");const s=jh(i.text);return{total:s.total,records:s.records,errors:s.errors.map(c=>({row:c.row,message:c.field?`${c.field}：${c.message}`:c.message}))}}},o1={csv:Yw,json:r1,text:i1};async function Sh(i){const s=o1[i.format];if(!s)throw new Error(`暂不支持 ${i.format} 格式`);return s.parse(i)}function s1(i){const s=i.total,a=i.records.length,c=Math.max(0,s-a);return{total:s,valid:a,invalid:c,newWords:0,duplicateWords:0,errors:i.errors}}const a1={async adapt(i,s){return{records:i.map(a=>({...a})),errors:[]}}};async function l1(i,s){return a1.adapt(i)}function as(i){return i==null?!0:typeof i=="string"?i.trim()==="":Array.isArray(i)?i.length===0:!1}function Ni(i){return typeof i=="object"&&i!==null&&!Array.isArray(i)}function bl(i,s){for(const[a,c]of Object.entries(s)){const d=i[a];if(as(d)&&!as(c)||Ni(d)&&Ni(c)&&bl(d,c))return!0}return!1}function jl(i,s){const a={...i};for(const[c,d]of Object.entries(s)){const p=a[c];if(as(p)){as(d)||(a[c]=d);continue}Ni(p)&&Ni(d)&&(a[c]=jl(p,d))}return a}function c1(i){const s={...i};return delete s.categories,s}async function d1(i){if(i.type==="personal"){const a=await $n(i.dictionaryId);if(!a)throw new Error("指定的个人词库不存在");if(a.status!=="active")throw new Error("目标词库已停用，不能导入");return a.id}if(typeof i.name!="string"||!i.name.trim())throw new Error("新词库名称不能为空");return(await _l({name:i.name.trim(),description:i.description})).id}async function u1(i){const s=i.records,a=i.target,c=await vh(s,{target:a,importCategories:i.importCategories});return{importedCount:c.added+c.merged,addedCount:c.added,mergedCount:c.merged,duplicatedCount:c.duplicated,skippedCount:c.skipped,failedCount:c.failed,errors:c.errors.map(d=>({row:d.rowNumber,message:d.field?`${d.field}：${d.message}`:d.message}))}}function p1(i){return!(!Ni(i)||typeof i.name!="string"||!i.name.trim()||i.level!==void 0&&i.level!=="common"&&i.level!=="uncommon"&&i.level!=="rare")}async function h1(i,s){const a=s.categories;if(!Array.isArray(a))return;const c=[];for(const h of a){if(!p1(h))throw new Error("分类数据格式不正确");c.push(h)}if(c.length===0)return;let d=await Wt();const p=await Hi(i),f=new Set(p.map(h=>h.categoryId));for(const h of c){const m=h.name.trim();let y=d.find(j=>typeof j.name=="string"&&j.name.trim().toLowerCase()===m.toLowerCase());if(!y)try{y=await Zp({name:m}),d=[...d,y]}catch{if(d=await Wt(),y=d.find(j=>typeof j.name=="string"&&j.name.trim().toLowerCase()===m.toLowerCase()),!y)throw new Error(`创建分类失败：${m}`)}if(f.has(y.categoryId))continue;const x=h.level==="uncommon"||h.level==="rare"?h.level:"common";await Hl(i,y.categoryId,x),f.add(y.categoryId)}}function Ch(i){if(typeof i.word!="string"||!i.word.trim())return"单词不能为空";if(typeof i.phonetic!="string"||typeof i.meaning!="string"||typeof i.partOfSpeech!="string")return"单词必须包含 phonetic、meaning、partOfSpeech 字段";if(i.categories!==void 0&&!Array.isArray(i.categories))return"categories 必须是数组"}async function f1(i,s){const a=Ch(i);if(a)throw new Error(a);const c=i.word.trim(),d=c1(i),p=await Hr(s,c);if(p){const S=p;if(!bl(S,d))return{wordId:p.wordId,status:"duplicated"};const N=jl(S,d);return{wordId:(await _i(p.wordId,{data:N})).wordId,status:"merged"}}const f=await Il({data:d,dictionaryId:s}),h=await Hr(s,c);if(!h)throw new Error(`单词保存失败：${c}`);if(f==="added")return{wordId:h.wordId,status:"added"};const m=h;if(!bl(m,d))return{wordId:h.wordId,status:"duplicated"};const x=jl(m,d);return{wordId:(await _i(h.wordId,{data:x})).wordId,status:"merged"}}async function g1(i){const s=await d1(i.target);let a=0,c=0,d=0,p=0,f=0;const h=[];for(let m=0;m<i.records.length;m++){const y=i.records[m],x=m+1,j=Ch(y);if(j){p++,h.push({row:x,message:j});continue}let S;try{S=await f1(y,s),S.status==="added"?a++:S.status==="merged"?c++:d++}catch(w){f++,h.push({row:x,message:w instanceof Error?w.message:"单词保存失败"});continue}if(i.importCategories)try{await h1(S.wordId,y)}catch(w){f++,h.push({row:x,message:w instanceof Error?`单词已保存，但分类处理失败：${w.message}`:"单词已保存，但分类处理失败"})}}return{importedCount:a+c,addedCount:a,mergedCount:c,duplicatedCount:d,skippedCount:p,failedCount:f,errors:h}}const m1={async save(i){if(i.format==="csv")return u1(i);if(i.format==="json"||i.format==="text")return g1(i);throw new Error("不支持的导入格式")}};async function y1(i){return m1.save(i)}async function x1(i){const s=await Sh({format:i.format,file:i.file,text:i.text}),a=s1(s);return{parsed:s,preview:a}}function cl(i){return{message:i}}function Ko(i){return{success:(i==null?void 0:i.success)??!1,importedCount:(i==null?void 0:i.importedCount)??0,addedCount:(i==null?void 0:i.addedCount)??0,mergedCount:(i==null?void 0:i.mergedCount)??0,duplicatedCount:(i==null?void 0:i.duplicatedCount)??0,skippedCount:(i==null?void 0:i.skippedCount)??0,failedCount:(i==null?void 0:i.failedCount)??0,errors:(i==null?void 0:i.errors)??[]}}async function w1(i){const s=[];let a=0,c=0,d=0,p=0,f=0;try{const h=await Sh({format:i.format,file:i.file,text:i.text});if(s.push(...h.errors),h.records.length===0)return Ko({success:!1,skippedCount:h.total,failedCount:0,errors:s.length>0?s:[cl("没有可导入的数据")]});const m=await l1(h.records,i.target);s.push(...m.errors);const y=h.records.length-m.records.length;if(m.records.length===0)return Ko({success:!1,skippedCount:h.total,errors:s.length>0?s:[cl("没有符合导入条件的数据")]});const x=await y1({format:i.format,records:m.records,target:i.target,importCategories:i.importCategories??!0});a=x.addedCount,c=x.mergedCount,d=x.duplicatedCount,p=x.skippedCount+y,f=x.failedCount,s.push(...x.errors);const j=a+c;return Ko({success:!0,importedCount:j,addedCount:a,mergedCount:c,duplicatedCount:d,skippedCount:p,failedCount:f,errors:s})}catch(h){return s.push(cl(h instanceof Error?h.message:"导入过程中发生未知错误")),Ko({success:!1,importedCount:a+c,addedCount:a,mergedCount:c,duplicatedCount:d,skippedCount:p,failedCount:f+1,errors:s})}}const Qo="personal",v1=[{label:"CSV 文件",value:"csv"},{label:"JSON 文件",value:"json"},{label:"JSON 文本",value:"text"}],ve={purple:"#8065c9",purpleDark:"#7054ba",purpleBg:"#f4f0ff",purpleBorder:"#e8e0fb",text:"#292633",secondary:"#898594",border:"#eeeaf3",surface:"#ffffff"},es={border:"none",borderRadius:8,padding:"9px 16px",fontSize:13,fontWeight:500,cursor:"pointer"},fp={...es,color:"#686273",background:"#f4f2f7"};function k1(i,s,a){const c=new Blob([s],{type:a}),d=URL.createObjectURL(c),p=document.createElement("a");p.href=d,p.download=i,p.click(),URL.revokeObjectURL(d)}function b1(i){return i.map(s=>({word:typeof s.word=="string"?s.word:"",meaning:typeof s.meaning=="string"?s.meaning:typeof s.translation=="string"?s.translation:typeof s.chinese=="string"?s.chinese:""}))}function dl(i){return i instanceof Error?i.message:"发生未知错误"}function j1(){const i=v.useRef(null),[s,a]=v.useState("csv"),[c,d]=v.useState(null),[p,f]=v.useState(""),[h,m]=v.useState(!1),[y,x]=v.useState(!1),[j,S]=v.useState(null),[w,N]=v.useState(!1),[C,E]=v.useState(""),[q,P]=v.useState([]),[O,Y]=v.useState(!1),[M,U]=v.useState("personal"),[ee,F]=v.useState(""),[$,K]=v.useState(""),[oe,ie]=v.useState(!0),[ge,Ce]=v.useState(!1),[de,Se]=v.useState(null),[J,D]=v.useState(""),X=s==="text",I=X?p.trim().length>0:c!==null,k=s==="csv"?pp:hp,_=s==="csv"?"democsv.csv":"demojson.json",A=j?b1(j.records):[],L=q.filter(ae=>ae.id!==Qo&&ae.status==="active");v.useEffect(()=>{let ae=!1;async function we(){Y(!0);try{const Ke=await Bt();if(ae)return;const Ae=Ke.map(Pe=>({id:Pe.id,name:Pe.name,status:Pe.status}));P(Ae),Ae.length>0&&F(Pe=>{var dn;return Pe&&Ae.some(ze=>ze.id===Pe)?Pe:((dn=Ae.find(ze=>ze.id!==Qo&&ze.status==="active"))==null?void 0:dn.id)??""})}catch(Ke){ae||D(`读取词库失败：${dl(Ke)}`)}finally{ae||Y(!1)}}return we(),()=>{ae=!0}},[]),v.useEffect(()=>{let ae=!1;async function we(){if(!I){S(null),E(""),N(!1);return}S(null),E(""),N(!0);try{const Ke={format:s,file:X?void 0:c??void 0,text:X?p:void 0,target:{type:"personal",dictionaryId:Qo}},Ae=await x1(Ke);if(ae)return;S({records:Ae.parsed.records,preview:Ae.preview}),Ae.parsed.records.length===0&&Ae.parsed.errors.length===0&&E("没有读取到有效单词数据")}catch(Ke){ae||E(dl(Ke))}finally{ae||N(!1)}}return we(),()=>{ae=!0}},[s,c,p,I,X]);const te=ae=>{a(ae),d(null),f(""),S(null),E(""),x(!1),Se(null),D(""),i.current&&(i.current.value="")},ue=ae=>{var Ke;const we=((Ke=ae.target.files)==null?void 0:Ke[0])??null;d(we),S(null),E(""),Se(null),D("")},ye=()=>{d(null),S(null),E(""),Se(null),i.current&&(i.current.value="")},ne=async()=>{try{await navigator.clipboard.writeText(k),D("模板已复制")}catch{D("复制失败，请手动复制")}},xe=()=>{if(s==="text")return;const ae=s==="csv"?"\uFEFF"+pp:hp;k1(_,ae,s==="csv"?"text/csv;charset=utf-8":"application/json;charset=utf-8")};function He(){let ae;if(M==="personal")ae={type:"personal",dictionaryId:Qo};else if(M==="existing"){if(!ee)return D("请选择一个已有词库"),null;ae={type:"personal",dictionaryId:ee}}else{const we=$.trim();if(!we)return D("请输入新词库名称"),null;ae={type:"topic",name:we}}return{format:s,file:X?void 0:c??void 0,text:X?p:void 0,target:ae,importCategories:oe}}const Ze=()=>{!I||w||!j||j.records.length===0||(D(""),x(!0))},Ge=async()=>{if(ge||!j)return;const ae=He();if(ae){Ce(!0),D(""),Se(null);try{const we=await w1(ae);Se(we),x(!1);const Ae=[{label:"新增",count:we.addedCount},{label:"补充",count:we.mergedCount},{label:"重复",count:we.duplicatedCount},{label:"跳过",count:we.skippedCount},{label:"失败",count:we.failedCount}].filter(Pe=>Pe.count>0).map(Pe=>`导入结果：${Pe.label} ${Pe.count} 个`);if(D(Ae.length>0?Ae.join(" · "):"没有需要处理的记录"),M==="create"&&(we.importedCount>0||we.duplicatedCount>0||we.success)){const Pe=await Bt();P(Pe.map(dn=>({id:dn.id,name:dn.name,status:dn.status})))}}catch(we){D(`导入失败：${dl(we)}`)}finally{Ce(!1)}}},Ue=(ae,we,Ke)=>t.jsx("button",{type:"button",onClick:Ke,style:{flex:1,minWidth:0,padding:"8px 9px",borderRadius:7,border:we?`1px solid ${ve.purpleBorder}`:"1px solid transparent",background:we?ve.purpleBg:"#f7f6f9",color:we?ve.purpleDark:"#777282",fontSize:12,fontWeight:we?600:400,whiteSpace:"nowrap",cursor:"pointer"},children:ae},ae),Ee=(ae,we,Ke)=>t.jsxs("div",{style:{position:"relative",minWidth:0},children:[t.jsx("select",{value:ae,onChange:Ae=>Ke(Ae.target.value),style:{width:"100%",appearance:"none",padding:"8px 28px 8px 10px",border:`1px solid ${ve.border}`,borderRadius:7,background:"#fff",color:ve.text,fontSize:12,outline:"none"},children:we.map(Ae=>t.jsx("option",{value:Ae.value,children:Ae.label},Ae.value))}),t.jsx(Ir,{size:13,color:ve.secondary,style:{position:"absolute",right:9,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}})]}),ke=I&&!w&&!!j&&j.records.length>0;return t.jsxs(Lr,{title:"导入管理",children:[t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:18,paddingBottom:90,boxSizing:"border-box"},children:[t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[t.jsx(kh,{tabs:v1,value:s,onChange:te}),t.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:t.jsx("button",{type:"button",onClick:()=>m(!0),style:{border:"none",background:"transparent",color:ve.purple,fontSize:12,padding:"2px 0",cursor:"pointer"},children:"查看模板"})})]}),t.jsx("div",{style:{border:`1px solid ${ve.border}`,borderRadius:10,background:ve.surface,padding:14},children:X?t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9},children:[t.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[t.jsx("span",{style:{fontSize:13,color:ve.text},children:"粘贴 JSON 内容"}),p.length>0&&t.jsx("button",{type:"button",onClick:()=>{f(""),S(null),E(""),Se(null),D("")},style:{border:"none",background:"transparent",color:ve.secondary,fontSize:12,padding:"3px 0",cursor:"pointer"},children:"清空"})]}),t.jsx("textarea",{value:p,onChange:ae=>{f(ae.target.value),Se(null),D("")},placeholder:"请在这里粘贴 JSON 数据...",rows:5,style:{width:"100%",boxSizing:"border-box",resize:"vertical",border:`1px solid ${ve.border}`,borderRadius:8,padding:10,fontSize:13,lineHeight:1.6,outlineColor:ve.purple,color:ve.text}})]}):t.jsxs(t.Fragment,{children:[t.jsx("input",{ref:i,type:"file",accept:s==="csv"?".csv,text/csv":".json,application/json",onChange:ue,style:{display:"none"}}),c?t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[t.jsx("div",{style:{width:34,height:34,borderRadius:8,background:ve.purpleBg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:t.jsx(Jg,{size:17,color:ve.purple})}),t.jsxs("div",{style:{flex:1,minWidth:0},children:[t.jsx("div",{style:{fontSize:13,color:ve.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:c.name}),t.jsxs("div",{style:{fontSize:11,color:ve.secondary,marginTop:3},children:[(c.size/1024).toFixed(1)," KB"]})]}),t.jsx("button",{type:"button",onClick:ye,"aria-label":"移除文件",style:{border:"none",background:"transparent",color:ve.secondary,padding:5,cursor:"pointer"},children:t.jsx(Zn,{size:17})})]}):t.jsxs("button",{type:"button",onClick:()=>{var ae;return(ae=i.current)==null?void 0:ae.click()},style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"17px 10px",border:"1px dashed #dcd4ed",borderRadius:8,background:"#fcfbff",color:"#6f6680",fontSize:14,fontWeight:400,cursor:"pointer"},children:[t.jsx(Gg,{size:17,color:ve.purple}),"选择 ",s==="csv"?"CSV":"JSON"," 文件"]})]})}),w&&t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,color:ve.secondary,fontSize:12},children:[t.jsx(bi,{size:15,style:{animation:"spin 1s linear infinite"}}),"正在解析数据..."]}),C&&t.jsx("div",{style:{padding:"10px 12px",borderRadius:8,background:"#fff5f4",color:"#bd5b55",fontSize:12},children:C}),I&&j&&t.jsxs("section",{style:{border:`1px solid ${ve.border}`,borderRadius:10,background:ve.surface,overflow:"hidden"},children:[t.jsxs("div",{style:{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${ve.border}`,flexWrap:"wrap",gap:8},children:[t.jsx("span",{style:{fontSize:13,fontWeight:500,color:ve.text},children:"数据预览"}),t.jsxs("div",{style:{display:"flex",gap:10,fontSize:11},children:[t.jsxs("span",{style:{color:"#469b75"},children:["有效 ",j.preview.valid]}),t.jsxs("span",{style:{color:"#cf7070"},children:["错误 ",j.preview.invalid]})]})]}),t.jsx("div",{style:{height:280,overflowY:"auto",overscrollBehavior:"contain"},children:t.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",tableLayout:"fixed"},children:[t.jsx("thead",{style:{position:"sticky",top:0,background:"#faf9fc",zIndex:1},children:t.jsxs("tr",{children:[t.jsx("th",{style:gp,children:"单词"}),t.jsx("th",{style:gp,children:"中文翻译"})]})}),t.jsxs("tbody",{children:[A.map((ae,we)=>t.jsxs("tr",{children:[t.jsx("td",{style:ul,children:ae.word||"—"}),t.jsx("td",{style:ul,children:ae.meaning||"—"})]},`${ae.word}-${we}`)),A.length===0&&t.jsx("tr",{children:t.jsx("td",{colSpan:2,style:{...ul,textAlign:"center",color:ve.secondary},children:"没有可预览的数据"})})]})]})}),t.jsxs("div",{style:{padding:"8px 14px",borderTop:`1px solid ${ve.border}`,color:ve.secondary,fontSize:11,background:"#fcfbfd"},children:["共 ",j.preview.total," 条记录",j.preview.invalid>0&&`，其中 ${j.preview.invalid} 条存在错误`]}),j.preview.errors.length>0&&t.jsxs("div",{style:{padding:"10px 14px",borderTop:`1px solid ${ve.border}`,background:"#fffafa",maxHeight:150,overflowY:"auto"},children:[t.jsx("div",{style:{color:"#bd5b55",fontSize:12,fontWeight:600,marginBottom:7},children:"解析错误"}),j.preview.errors.map((ae,we)=>t.jsxs("div",{style:{fontSize:11,color:"#a65e59",lineHeight:1.7},children:[ae.row?`第 ${ae.row} 条：`:"",ae.message]},`${ae.row??"x"}-${we}`))]})]}),de&&de.errors.length>0&&t.jsxs("section",{style:{border:"1px solid #f0dede",borderRadius:9,padding:12,background:"#fffafa"},children:[t.jsx("div",{style:{color:"#bd5b55",fontSize:12,fontWeight:600,marginBottom:8},children:"导入错误详情"}),t.jsx("div",{style:{maxHeight:180,overflowY:"auto"},children:de.errors.map((ae,we)=>t.jsxs("div",{style:{fontSize:11,color:"#a65e59",lineHeight:1.8},children:[ae.row?`第 ${ae.row} 条：`:"",ae.message]},`${ae.row??"x"}-${we}`))})]})]}),I&&t.jsxs("div",{style:{position:"fixed",left:0,right:0,bottom:0,zIndex:900,display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,padding:"12px 24px",paddingBottom:"calc(12px + env(safe-area-inset-bottom))",background:"rgba(255, 255, 255, 0.97)",backdropFilter:"blur(12px)",borderTop:`1px solid ${ve.border}`,boxShadow:"0 -3px 14px rgba(40, 30, 65, 0.06)",boxSizing:"border-box"},children:[t.jsx("div",{style:{flex:1,minWidth:0,fontSize:12,color:ge?ve.secondary:de?de.failedCount>0?"#bd5b55":de.skippedCount>0?"#b58a45":"#469b75":ve.secondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:J,children:ge?"正在导入，请稍候...":J||" "}),!de&&t.jsx("button",{type:"button",onClick:Ze,disabled:!ke||ge,style:{...es,background:ke&&!ge?ve.purple:"#c8c1d6",color:"#fff",minWidth:100,flexShrink:0,cursor:ke&&!ge?"pointer":"not-allowed"},children:"下一步"})]}),h&&t.jsx("div",{style:mp,onClick:()=>m(!1),children:t.jsxs("div",{style:yp,onClick:ae=>ae.stopPropagation(),children:[t.jsxs("div",{style:xp,children:[t.jsx("span",{style:{fontSize:15,fontWeight:600,color:ve.text},children:s==="csv"?"CSV 模板":"JSON 模板"}),t.jsx("button",{type:"button",onClick:()=>m(!1),style:wp,children:t.jsx(Zn,{size:18})})]}),t.jsx("pre",{style:{margin:0,padding:12,borderRadius:8,background:"#f8f7fa",border:`1px solid ${ve.border}`,fontSize:11,lineHeight:1.6,color:"#55515f",whiteSpace:"pre-wrap",overflow:"auto",maxHeight:"55vh"},children:k}),t.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,marginTop:12},children:[s!=="text"&&t.jsxs("button",{type:"button",onClick:xe,style:{...fp,display:"flex",alignItems:"center",gap:6},children:[t.jsx(fl,{size:14}),"下载模板"]}),t.jsxs("button",{type:"button",onClick:ne,style:{...es,display:"flex",alignItems:"center",gap:6,background:ve.purple,color:"#fff"},children:[t.jsx(Lp,{size:14}),"复制模板"]})]})]})}),y&&t.jsx("div",{style:mp,onClick:()=>{ge||x(!1)},children:t.jsxs("div",{style:{...yp,maxWidth:560,maxHeight:"min(82vh, 720px)",display:"flex",flexDirection:"column"},onClick:ae=>ae.stopPropagation(),children:[t.jsxs("div",{style:xp,children:[t.jsxs("div",{children:[t.jsx("div",{style:{fontSize:15,fontWeight:600,color:ve.text},children:"导入设置"}),t.jsx("div",{style:{fontSize:11,color:ve.secondary,marginTop:4},children:"确认词库位置和分类处理方式"})]}),t.jsx("button",{type:"button",disabled:ge,onClick:()=>x(!1),style:wp,children:t.jsx(Zn,{size:18})})]}),t.jsxs("div",{style:{overflowY:"auto",overscrollBehavior:"contain",paddingRight:2,display:"flex",flexDirection:"column",gap:18},children:[t.jsxs("section",{children:[t.jsx("div",{style:pl,children:"词库目标"}),t.jsxs("div",{style:{display:"flex",gap:6},children:[Ue("我的词库",M==="personal",()=>U("personal")),Ue("已有词库",M==="existing",()=>U("existing")),Ue("新建词库",M==="create",()=>U("create"))]}),M==="existing"&&t.jsx("div",{style:{marginTop:9},children:O?t.jsx("div",{style:{color:ve.secondary,fontSize:12},children:"正在读取词库..."}):L.length>0?Ee(ee,L.map(ae=>({label:ae.name,value:ae.id})),F):t.jsx("div",{style:{color:ve.secondary,fontSize:12},children:"暂无可用的已有词库，请先新建词库。"})}),M==="create"&&t.jsx("input",{value:$,onChange:ae=>K(ae.target.value),placeholder:"输入新词库名称",style:S1})]}),t.jsxs("section",{children:[t.jsx("div",{style:pl,children:"分类处理"}),t.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:9,cursor:"pointer",padding:"10px 11px",borderRadius:8,background:"#faf9fc",border:`1px solid ${ve.border}`},children:[t.jsx("input",{type:"checkbox",checked:oe,onChange:ae=>ie(ae.target.checked),style:{marginTop:2,accentColor:ve.purple}}),t.jsxs("div",{children:[t.jsx("div",{style:{color:ve.text,fontSize:12,fontWeight:500},children:"同时导入文件中的分类"}),t.jsx("div",{style:{color:ve.secondary,fontSize:11,lineHeight:1.6,marginTop:4},children:"按分类名称自动匹配已有分类；不存在的分类会自动创建。 取消勾选则只导入单词，不建立分类关联。"})]})]})]}),t.jsxs("section",{children:[t.jsx("div",{style:pl,children:"本次导入"}),t.jsxs("div",{style:{display:"flex",gap:8},children:[t.jsxs("div",{style:vp,children:[t.jsx("div",{style:kp,children:(j==null?void 0:j.preview.valid)??0}),t.jsx("div",{style:bp,children:"有效记录"})]}),t.jsxs("div",{style:vp,children:[t.jsx("div",{style:kp,children:(j==null?void 0:j.preview.invalid)??0}),t.jsx("div",{style:bp,children:"解析错误"})]})]})]})]}),t.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,paddingTop:14,marginTop:14,borderTop:`1px solid ${ve.border}`,flexShrink:0},children:[t.jsx("button",{type:"button",disabled:ge,onClick:()=>x(!1),style:fp,children:"取消"}),t.jsx("button",{type:"button",disabled:ge||M==="existing"&&!ee||M==="create"&&!$.trim(),onClick:Ge,style:{...es,background:ge?"#b9acd8":ve.purple,color:"#fff",cursor:ge?"not-allowed":"pointer"},children:ge?"正在导入...":"确认导入"})]})]})})]})}const gp={padding:"9px 14px",textAlign:"left",fontSize:11,fontWeight:500,color:"#898594",borderBottom:`1px solid ${ve.border}`},ul={padding:"10px 14px",textAlign:"left",fontSize:12,color:"#514d5b",borderBottom:"1px solid #f2eff5",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},mp={position:"fixed",inset:0,zIndex:1e3,background:"rgba(32, 27, 43, 0.32)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},yp={width:"100%",maxWidth:520,background:"#fff",borderRadius:13,padding:16,boxSizing:"border-box",boxShadow:"0 12px 40px rgba(40, 30, 65, 0.16)"},xp={display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},wp={display:"flex",alignItems:"center",justifyContent:"center",border:"none",background:"transparent",color:"#898594",padding:5,cursor:"pointer"},pl={fontSize:13,fontWeight:600,color:ve.text,marginBottom:9},S1={width:"100%",boxSizing:"border-box",marginTop:8,padding:"8px 10px",border:`1px solid ${ve.border}`,borderRadius:7,fontSize:12,outlineColor:ve.purple},vp={flex:1,padding:10,borderRadius:8,background:"#faf9fc",border:`1px solid ${ve.border}`},kp={fontSize:18,fontWeight:600,color:ve.text},bp={fontSize:11,color:ve.secondary,marginTop:3},C1=[{label:"个人词库",value:"personal"},{label:"主题词库",value:"topic"},{label:"未命名词库",value:"unfiled"},{label:"系统词库",value:"builtin"}],Oe={purple:"#8065c9",purpleDark:"#7054ba",purpleBg:"#f4f0ff",text:"#292633",secondary:"#898594",border:"#eeeaf3",surface:"#ffffff"};function jp(i){return i instanceof Error?i.message:"发生未知错误"}function Jo(i){const s=new Date(i),a=s.getFullYear(),c=String(s.getMonth()+1).padStart(2,"0"),d=String(s.getDate()).padStart(2,"0");return`${a}-${c}-${d}`}function z1(i){const[s,a,c]=i.split("-");return`${s}年${Number(a)}月${Number(c)}日`}function _1({onOpenWordList:i,onOpenPersonalCategory:s}){const[a,c]=v.useState("personal"),[d,p]=v.useState([]),[f,h]=v.useState([]),[m,y]=v.useState([]),[x,j]=v.useState(null),[S,w]=v.useState([]),[N,C]=v.useState([]),[E,q]=v.useState([]),[P,O]=v.useState(!0),[Y,M]=v.useState(""),[U,ee]=v.useState(""),[F,$]=v.useState(!1),K=v.useCallback(async(A=!0)=>{A&&O(!0),M("");try{const[L,te,ue,ye,ne,xe]=await Promise.all([Ar("personal"),Ar("unfiled"),cs(),Promise.resolve(Gp()),Bt(),ty()]),He=ne.find(ke=>ke.type==="unfiled"&&ke.id==="unfiled"),Ze=ne.filter(ke=>ke.type==="topic"&&!ke.isSystem),Ge=await Promise.all(Ze.map(ke=>Em(ke.id))),Ue=Ze.map((ke,ae)=>({id:ke.id,name:ke.name,wordCount:Ge[ae],dictionaryType:"topic",status:ke.status,isLearning:xe.some(we=>we.dictionaryType==="topic"&&we.dictionaryId===ke.id)}));let Ee=null;He&&(Ee={id:He.id,name:He.name,wordCount:te.length,dictionaryType:"unfiled",status:He.status,isLearning:xe.some(ke=>ke.dictionaryType==="unfiled"&&ke.dictionaryId===He.id)}),p(L),h(ue),y(te),C(ye),w(Ue),j(Ee),q(xe)}catch(L){M(`读取词库失败：${jp(L)}`)}finally{O(!1)}},[]);v.useEffect(()=>{K()},[K]),v.useEffect(()=>{const A=()=>{K(!1)};return window.addEventListener("qingxue:words-change",A),()=>{window.removeEventListener("qingxue:words-change",A)}},[K]),v.useEffect(()=>{const A=()=>{K(!1)};return window.addEventListener("qingxue:review-change",A),()=>{window.removeEventListener("qingxue:review-change",A)}},[K]);const oe=v.useMemo(()=>N.map(A=>({id:A.id,name:A.name,wordCount:A.wordCount,dictionaryType:"builtin",isLearning:E.some(L=>L.dictionaryType==="builtin"&&L.dictionaryId===A.id)})),[N,E]),ie=v.useMemo(()=>a==="topic"?S:a==="unfiled"?x?[x]:[]:a==="builtin"?oe:[],[a,S,x,oe]),ge=v.useMemo(()=>{const A=new Map;return m.forEach(L=>{const te=Jo(L.createdAt),ue=A.get(te)??[];ue.push(L),A.set(te,ue)}),Array.from(A.entries()).map(([L,te])=>({date:L,words:te,count:te.length})).sort((L,te)=>te.date.localeCompare(L.date))},[m]),Ce=v.useMemo(()=>{const A=Jo(Date.now()),L=Date.now(),te=new Map(f.map(Ee=>[Ee.wordId,Ee])),ue=d.filter(Ee=>Jo(Ee.createdAt)===A).length,ye=f.filter(Ee=>Jo(Ee.lastLearnedAt)===A&&d.some(ke=>ke.wordId===Ee.wordId)).length,ne=d.filter(Ee=>{const ke=te.get(Ee.wordId);return(ke==null?void 0:ke.nextReviewAt)!==null&&(ke==null?void 0:ke.nextReviewAt)!==void 0&&ke.nextReviewAt<=L}).length,xe=d.filter(Ee=>!te.has(Ee.wordId)).length,He=d.filter(Ee=>{var ke;return((ke=te.get(Ee.wordId))==null?void 0:ke.masteryStatus)==="review"}).length,Ze=d.filter(Ee=>{var ke;return((ke=te.get(Ee.wordId))==null?void 0:ke.masteryStatus)==="learning"}).length,Ge=d.filter(Ee=>{var ke;return((ke=te.get(Ee.wordId))==null?void 0:ke.masteryStatus)==="familiar"}).length,Ue=d.filter(Ee=>Ee.isFavorite===!0).length;return[{key:"all",name:"全部",wordCount:d.length,icon:bn},{key:"todayAdded",name:"今日添加",wordCount:ue,icon:Fg},{key:"todayLearned",name:"今日学习",wordCount:ye,icon:Og},{key:"due",name:"需复习",wordCount:ne,icon:Vg},{key:"unlearned",name:"未学习",wordCount:xe,icon:Ou},{key:"known",name:"已认识",wordCount:He,icon:ts},{key:"learning",name:"不认识",wordCount:Ze,icon:Ug},{key:"familiar",name:"很熟悉",wordCount:Ge,icon:ns},{key:"favorite",name:"已收藏",wordCount:Ue,icon:ls}]},[d,f]),de=async A=>{const L=`${A.dictionaryType}:${A.id}`;if(!U){if(!A.isLearning&&A.status==="inactive"){M("该词库已停用，无法加入学习");return}ee(L),M("");try{A.isLearning?await Zm(A.dictionaryType,A.id):A.dictionaryType==="unfiled"?await Jm():A.dictionaryType==="topic"?await Gm(A.id):A.dictionaryType==="builtin"&&await Xm(A.id),await K(!1)}catch(te){M(`操作失败：${jp(te)}`)}finally{ee("")}}},Se=()=>{if(!x)return null;const A=x,L=`unfiled:${A.id}`,te=U===L;return t.jsx("button",{type:"button",disabled:!!U,onClick:()=>void de(A),style:A.isLearning?Hp:Ip,children:te?"处理中...":A.isLearning?"移除学习":"加入学习"})},J=A=>A==="builtin"?t.jsx("div",{style:{...Go,background:"#f1f0fa"},children:t.jsx(Uu,{size:19,color:"#8175a8"})}):A==="topic"?t.jsx("div",{style:{...Go,background:"#f4f0ff"},children:t.jsx(Fu,{size:19,color:"#8065c9"})}):t.jsx("div",{style:{...Go,background:"#eef6f8"},children:t.jsx(Zo,{size:19,color:"#6196a4"})}),D=A=>{const L=`${A.dictionaryType}:${A.id}`,te=U===L,ue=A.status==="inactive",ye=ue&&!A.isLearning;return t.jsx("div",{style:Cp,children:t.jsxs("div",{style:zp,children:[J(A.dictionaryType),t.jsxs("div",{style:W1,children:[t.jsx("div",{style:_p,children:A.name}),t.jsxs("div",{style:Np,children:[A.wordCount," 个单词"]})]}),ue&&t.jsx("span",{style:P1,children:"已停用"}),t.jsx("button",{type:"button",disabled:!!U||ye,onClick:()=>void de(A),style:A.isLearning?Hp:Ip,children:te?"处理中...":A.isLearning?"移除学习":"加入学习"})]})},L)},X=()=>t.jsx("div",{style:E1,children:Ce.map(A=>{const L=A.icon;return t.jsxs("button",{type:"button",onClick:()=>s(A.key),style:D1,children:[t.jsxs("div",{style:L1,children:[t.jsx("div",{style:T1,children:t.jsx(L,{size:18,strokeWidth:1.8,color:"#8065c9"})}),t.jsx("span",{style:R1,children:A.name})]}),t.jsxs("div",{style:M1,children:[t.jsxs("span",{style:B1,children:[A.wordCount," 个单词"]}),t.jsx(Si,{size:18,color:"#aaa5b3"})]})]},A.key)})}),I=()=>t.jsxs("div",{style:Sp,children:[t.jsx("div",{style:Cp,children:t.jsxs("div",{style:zp,children:[t.jsx("div",{style:{...Go,background:"#eef6f8"},children:t.jsx(Zo,{size:19,color:"#6196a4"})}),t.jsxs("button",{type:"button",onClick:()=>i(null),style:O1,children:[t.jsx("span",{style:_p,children:"全部单词"}),t.jsxs("span",{style:Np,children:[m.length," 个单词"]})]}),Se()]})}),ge.map(A=>t.jsxs("button",{type:"button",onClick:()=>i(A.date),style:F1,children:[t.jsx("span",{style:$1,children:z1(A.date)}),t.jsxs("span",{style:q1,children:[t.jsxs("span",{style:U1,children:[A.count," 个单词"]}),t.jsx(Si,{size:17,color:"#aaa5b3"})]})]},A.date))]}),k=()=>{let A=Uu,L="暂无系统词库";return a==="topic"?(A=Fu,L="暂无主题词库"):a==="unfiled"&&(A=Zo,L="未找到未命名词库"),t.jsxs("div",{style:V1,children:[t.jsx(A,{size:30,color:"#b5adca"}),t.jsx("div",{style:Y1,children:L})]})},_=()=>F?t.jsx("div",{style:G1,onClick:()=>$(!1),children:t.jsxs("div",{style:X1,onClick:A=>A.stopPropagation(),role:"dialog","aria-modal":"true","aria-labelledby":"dictionary-help-title",children:[t.jsxs("div",{style:Z1,children:[t.jsx("div",{id:"dictionary-help-title",style:e0,children:"词库说明"}),t.jsx("button",{type:"button",onClick:()=>$(!1),style:n0,"aria-label":"关闭",children:t.jsx(Zn,{size:19})})]}),t.jsxs("div",{style:t0,children:[t.jsxs("div",{style:xi,children:[t.jsx("div",{style:wi,children:"个人词库"}),t.jsx("div",{style:vi,children:"个人词库是唯一的学习汇总词库。 只有加入学习的主题词库、未命名词库和系统词库， 其中的单词才会汇总到这里。 同一个英文单词即使来自多个词库，在个人词库中也只保留一份。"})]}),t.jsx("div",{style:Xo}),t.jsxs("div",{style:xi,children:[t.jsx("div",{style:wi,children:"主题词库"}),t.jsx("div",{style:vi,children:"自己创建和管理的分类词库，例如蔬菜、水果等。 可以创建、编辑、停用或删除主题词库。 添加单词时可以选择放入指定主题词库。"})]}),t.jsx("div",{style:Xo}),t.jsxs("div",{style:xi,children:[t.jsx("div",{style:wi,children:"未命名词库"}),t.jsx("div",{style:vi,children:"默认自建词库，永久保留，不能删除或停用。 手动添加单词或导入单词时，如果没有指定其他自建词库， 单词默认进入未命名词库。"})]}),t.jsx("div",{style:Xo}),t.jsxs("div",{style:xi,children:[t.jsx("div",{style:wi,children:"系统词库"}),t.jsx("div",{style:vi,children:"APP 内置的 JSON 词库，例如不同主题的单词集合。 系统词库作为单词来源，可以选择需要的词库加入学习。"})]}),t.jsx("div",{style:Xo}),t.jsxs("div",{style:xi,children:[t.jsx("div",{style:wi,children:"加入学习与移除学习"}),t.jsx("div",{style:vi,children:"加入学习后，该来源词库中的单词会汇总到个人词库， 并纳入学习范围。 移除学习只会取消该来源与个人词库的关联， 不会删除主题词库或未命名词库中的原始单词， 也不会删除系统词库文件。 如果同一个单词仍存在于其他已加入学习的来源中， 它会继续保留在个人词库中。"})]})]}),t.jsx("button",{type:"button",onClick:()=>$(!1),style:r0,children:"我知道了"})]})}):null;return t.jsxs(Lr,{title:"词库管理",headerRight:t.jsxs("div",{style:I1,children:[t.jsx("button",{type:"button",onClick:()=>$(!0),style:H1,title:"词库说明","aria-label":"词库说明",children:t.jsx(Ou,{size:19})}),t.jsx("button",{type:"button",onClick:()=>void K(),disabled:P,style:A1,title:"刷新词库","aria-label":"刷新词库",children:t.jsx(rs,{size:16,style:{animation:P?"spin 1s linear infinite":void 0}})})]}),children:[t.jsxs("div",{style:N1,children:[t.jsx(kh,{tabs:C1,value:a,onChange:A=>{c(A)}}),P&&t.jsxs("div",{style:K1,children:[t.jsx(rs,{size:20,style:{animation:"spin 1s linear infinite"}}),t.jsx("span",{children:"正在读取词库..."})]}),!P&&Y&&t.jsxs("div",{style:Q1,children:[Y,t.jsx("button",{type:"button",onClick:()=>void K(),style:J1,children:"重试"})]}),!P&&!Y&&(a==="personal"?X():a==="unfiled"?I():ie.length>0?t.jsx("div",{style:Sp,children:ie.map(D)}):k())]}),_(),t.jsx("style",{children:`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `})]})}const N1={display:"flex",flexDirection:"column",gap:16,paddingBottom:30,boxSizing:"border-box"},I1={display:"flex",alignItems:"center",gap:8},H1={width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,padding:0,border:"none",borderRadius:9,background:"transparent",color:Oe.secondary,cursor:"pointer"},A1={width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,padding:0,border:"1px solid #f2eff6",borderRadius:9,background:"#fff",color:Oe.secondary,cursor:"pointer"},E1={display:"flex",flexDirection:"column",gap:9},D1={width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 13px",border:`1px solid ${Oe.border}`,borderRadius:10,background:Oe.surface,cursor:"pointer",textAlign:"left"},L1={display:"flex",alignItems:"center",gap:11,minWidth:0},T1={width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,borderRadius:9,background:Oe.purpleBg},R1={color:Oe.text,fontSize:13,fontWeight:500},M1={display:"flex",alignItems:"center",gap:9,flexShrink:0},B1={color:Oe.secondary,fontSize:11},Sp={display:"flex",flexDirection:"column",gap:9},Cp={padding:"13px",border:`1px solid ${Oe.border}`,borderRadius:10,background:Oe.surface},zp={display:"flex",alignItems:"center",gap:10},Go={width:38,height:38,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},W1={flex:1,minWidth:0},_p={color:Oe.text,fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},P1={flexShrink:0,padding:"4px 7px",borderRadius:5,fontSize:10,color:"#b58a45",background:"#fbf5e9"},Np={color:Oe.secondary,fontSize:10,marginTop:5},Ip={flexShrink:0,padding:"7px 10px",border:"1px solid #e4dcf5",borderRadius:7,background:Oe.purpleBg,color:Oe.purpleDark,fontSize:11,cursor:"pointer"},Hp={flexShrink:0,padding:"7px 10px",border:`1px solid ${Oe.border}`,borderRadius:7,background:"#fff",color:Oe.secondary,fontSize:11,cursor:"pointer"},O1={flex:1,minWidth:0,display:"flex",flexDirection:"column",alignItems:"flex-start",gap:5,padding:0,border:"none",background:"transparent",textAlign:"left",cursor:"pointer"},F1={width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 13px",border:`1px solid ${Oe.border}`,borderRadius:10,background:Oe.surface,cursor:"pointer",textAlign:"left"},$1={color:Oe.text,fontSize:13,fontWeight:500},q1={display:"flex",alignItems:"center",gap:8},U1={color:Oe.secondary,fontSize:11},V1={display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 20px",border:`1px dashed ${Oe.border}`,borderRadius:10,background:"#fff",textAlign:"center"},Y1={color:Oe.text,fontSize:13,fontWeight:500,marginTop:12},K1={display:"flex",alignItems:"center",justifyContent:"center",gap:9,padding:30,color:Oe.secondary,fontSize:12},Q1={padding:13,borderRadius:8,background:"#fff5f4",color:"#bd5b55",fontSize:12,lineHeight:1.7},J1={display:"block",marginTop:8,padding:"5px 10px",border:"1px solid #ead6d4",borderRadius:6,background:"#fff",color:"#a65e59",fontSize:11,cursor:"pointer"},G1={position:"fixed",inset:0,zIndex:1e3,display:"flex",alignItems:"center",justifyContent:"center",padding:20,background:"rgba(28, 24, 38, 0.42)",boxSizing:"border-box"},X1={width:"100%",maxWidth:420,maxHeight:"min(80vh, 620px)",display:"flex",flexDirection:"column",padding:20,borderRadius:14,background:"#fff",boxShadow:"0 12px 40px rgba(30, 20, 50, 0.16)",boxSizing:"border-box",overflow:"hidden"},Z1={display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,paddingBottom:14,borderBottom:`1px solid ${Oe.border}`},e0={color:Oe.text,fontSize:16,fontWeight:600},n0={width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",padding:0,border:"none",borderRadius:7,background:"#f7f6f9",color:Oe.secondary,cursor:"pointer"},t0={overflowY:"auto",padding:"4px 2px"},xi={padding:"13px 0"},wi={marginBottom:7,color:Oe.text,fontSize:13,fontWeight:600},vi={color:"#777381",fontSize:12,lineHeight:1.8},Xo={height:1,background:"#f0edf4"},r0={flexShrink:0,width:"100%",marginTop:12,padding:"11px 14px",border:"none",borderRadius:8,background:Oe.purple,color:"#fff",fontSize:13,fontWeight:500,cursor:"pointer"},Ii={sentence:"短句",dialogue:"对话",pronunciation:"发音规则",grammar:"语法表达",vocabulary:"单词补充",other:"其他"},i0=["all","sentence","dialogue","pronunciation","grammar","vocabulary","other"];function Ul({note:i,onClick:s,onToggleFavorite:a}){return t.jsxs("article",{className:"note-card",children:[t.jsxs("button",{type:"button",className:"note-card__content",onClick:s,children:[t.jsxs("div",{className:"note-card__top",children:[t.jsx("span",{className:"note-card__type",children:Ii[i.type]}),t.jsx("span",{className:"note-card__date",children:new Date(i.createdAt).toLocaleDateString("zh-CN")})]}),t.jsx("h3",{className:"note-card__title",children:i.title}),i.english!==i.title&&t.jsx("p",{className:"note-card__english",children:i.english}),t.jsx("p",{className:"note-card__chinese",children:i.chinese}),i.tags.length>0&&t.jsx("div",{className:"note-card__tags",children:i.tags.map(c=>t.jsx("span",{className:"note-card__tag",children:c},c))})]}),t.jsx("button",{type:"button",className:`note-card__favorite ${i.favorite?"is-active":""}`,onClick:a,"aria-label":i.favorite?"取消收藏":"添加收藏",title:i.favorite?"取消收藏":"添加收藏",children:t.jsx(Ci,{size:19,fill:i.favorite?"currentColor":"none"})}),t.jsx("style",{children:`
        .note-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 16px;
          background: #fff;
          border: 1px solid #eeeaf8;
          border-radius: 14px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .note-card:hover {
          border-color: #dcd3f7;
          box-shadow: 0 3px 12px rgba(80, 60, 130, 0.05);
        }

        .note-card__content {
          flex: 1;
          min-width: 0;
          padding: 0;
          border: none;
          background: transparent;
          text-align: left;
          cursor: pointer;
        }

        .note-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 10px;
        }

        .note-card__type {
          padding: 3px 9px;
          border-radius: 6px;
          background: #f1edff;
          color: #806bc5;
          font-size: 12px;
        }

        .note-card__date {
          color: #a1a1aa;
          font-size: 12px;
          flex-shrink: 0;
        }

        .note-card__title {
          margin: 0 0 7px;
          color: #272333;
          font-size: 16px;
          font-weight: 600;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .note-card__english {
          margin: 0 0 6px;
          color: #55516a;
          font-size: 14px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .note-card__chinese {
          margin: 0;
          color: #888394;
          font-size: 13px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .note-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 12px;
        }

        .note-card__tag {
          padding: 3px 8px;
          border-radius: 5px;
          background: #f7f6fa;
          color: #898494;
          font-size: 11px;
        }

        .note-card__favorite {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          padding: 0;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: #b8b4c1;
          cursor: pointer;
          flex-shrink: 0;
        }

        .note-card__favorite:hover {
          background: #f8f5ff;
          color: #8975d0;
        }

        .note-card__favorite.is-active {
          color: #8975d0;
        }
      `})]})}function Sl(i){const s=i.getFullYear(),a=String(i.getMonth()+1).padStart(2,"0"),c=String(i.getDate()).padStart(2,"0");return`${s}-${a}-${c}`}function o0(i){const[s,a,c]=i.split("-").map(Number),d=new Date,p=new Date;return p.setDate(p.getDate()-1),i===Sl(d)?`今天 · ${a}月${c}日`:i===Sl(p)?`昨天 · ${a}月${c}日`:`${s}年${a}月${c}日`}function s0(i){const s=new Map;return[...i].sort((c,d)=>new Date(d.createdAt).getTime()-new Date(c.createdAt).getTime()).forEach(c=>{const d=new Date(c.createdAt);if(Number.isNaN(d.getTime()))return;const p=Sl(d),f=s.get(p)||[];f.push(c),s.set(p,f)}),Array.from(s.entries()).map(([c,d])=>({dateKey:c,label:o0(c),notes:d}))}function a0({notes:i,onNavigate:s,onToggleFavorite:a,onOpenNote:c}){const d=i.filter(y=>y.favorite).length,p=s0(i),[f,h]=v.useState(()=>new Set),m=y=>{h(x=>{const j=new Set(x);return j.has(y)?j.delete(y):j.add(y),j})};return t.jsxs("div",{className:"notes-page",children:[t.jsxs("header",{className:"notes-page__header",children:[t.jsxs("div",{className:"notes-page__heading",children:[t.jsx("h1",{className:"notes-page__title",children:"笔记"}),t.jsx("p",{className:"notes-page__subtitle",children:"把每天遇到的英语，慢慢积累下来。"})]}),t.jsxs("button",{type:"button",className:"notes-page__create",onClick:()=>s("note-create"),children:[t.jsx(qn,{size:17}),t.jsx("span",{children:"新建笔记"})]})]}),t.jsxs("section",{className:"notes-page__shortcuts",children:[t.jsxs("button",{type:"button",className:"notes-page__shortcut",onClick:()=>s("notes-list"),children:[t.jsx("span",{className:"notes-page__shortcut-icon notes-page__shortcut-icon--purple",children:t.jsx(bn,{size:20})}),t.jsxs("span",{className:"notes-page__shortcut-info",children:[t.jsx("strong",{children:"全部笔记"}),t.jsxs("small",{children:[i.length," 条记录"]})]}),t.jsx("span",{className:"notes-page__shortcut-arrow",children:"›"})]}),t.jsxs("button",{type:"button",className:"notes-page__shortcut",onClick:()=>s("notes-favorites"),children:[t.jsx("span",{className:"notes-page__shortcut-icon notes-page__shortcut-icon--pink",children:t.jsx(Ci,{size:20})}),t.jsxs("span",{className:"notes-page__shortcut-info",children:[t.jsx("strong",{children:"我的收藏"}),t.jsxs("small",{children:[d," 条收藏"]})]}),t.jsx("span",{className:"notes-page__shortcut-arrow",children:"›"})]})]}),t.jsxs("section",{className:"notes-page__recent",children:[t.jsxs("div",{className:"notes-page__section-header",children:[t.jsxs("div",{children:[t.jsx("h2",{children:"最近记录"}),t.jsx("p",{children:"按日期整理每天积累的英语内容"})]}),t.jsxs("button",{type:"button",className:"notes-page__more",onClick:()=>s("notes-list"),children:["查看全部 ",t.jsx("span",{children:"›"})]})]}),p.length>0?t.jsx("div",{className:"notes-page__groups",children:p.map(y=>{const x=f.has(y.dateKey),j=`notes-date-${y.dateKey}`;return t.jsxs("div",{className:"notes-page__date-group",children:[t.jsxs("button",{type:"button",className:"notes-page__date-toggle","aria-expanded":x,"aria-controls":j,onClick:()=>m(y.dateKey),children:[t.jsx("span",{className:"notes-page__date-dot"}),t.jsx("span",{className:"notes-page__date-label",children:y.label}),t.jsxs("span",{className:"notes-page__date-count",children:[y.notes.length," 条"]}),t.jsx(Ir,{size:17,className:`notes-page__date-arrow ${x?"is-expanded":""}`})]}),x&&t.jsx("div",{className:"notes-page__list",id:j,children:y.notes.map(S=>t.jsx(Ul,{note:S,onClick:()=>c(S),onToggleFavorite:()=>a(S.id)},S.id))})]},y.dateKey)})}):t.jsxs("div",{className:"notes-page__empty",children:[t.jsx(zl,{size:30}),t.jsx("p",{children:"还没有笔记，记录第一条英语内容吧。"})]})]}),t.jsx("style",{children:`
        .notes-page {
          width: 100%;
          max-width: 960px;
          margin: 0 auto;
          padding: 8px 0 30px;
          box-sizing: border-box;
        }

        /* 页面标题 */
        .notes-page__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 22px;
        }

        .notes-page__heading {
          flex: 1;
          min-width: 0;
        }

        .notes-page__title {
          margin: 0;
          color: #272333;
          font-size: 24px;
          font-weight: 700;
        }

        .notes-page__subtitle {
          margin: 7px 0 0;
          color: #9993a5;
          font-size: 13px;
        }

        /* 新建笔记按钮 */
        .notes-page__create {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          flex-shrink: 0;
          padding: 9px 13px;
          border: 1px solid #e8e1fa;
          border-radius: 10px;
          background: #f7f4ff;
          color: #8975d0;
          font-size: 13px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: background 0.2s;
        }

        .notes-page__create:hover {
          background: #eee9ff;
        }

        /* 快捷入口 */
        .notes-page__shortcuts {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin-top: 16px;
        }

        .notes-page__shortcut {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          padding: 15px 12px;
          border: 1px solid #eeeaf8;
          border-radius: 13px;
          background: #fff;
          text-align: left;
          cursor: pointer;
        }

        .notes-page__shortcut:hover {
          border-color: #dcd3f7;
        }

        .notes-page__shortcut-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 11px;
        }

        .notes-page__shortcut-icon--purple {
          background: #f1edff;
          color: #8975d0;
        }

        .notes-page__shortcut-icon--pink {
          background: #fff0f3;
          color: #dc8298;
        }

        .notes-page__shortcut-info {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .notes-page__shortcut-info strong {
          color: #393446;
          font-size: 13px;
          font-weight: 600;
        }

        .notes-page__shortcut-info small {
          color: #aaa5b2;
          font-size: 11px;
        }

        .notes-page__shortcut-arrow {
          color: #b8b2c3;
          font-size: 21px;
        }

        /* 最近记录 */
        .notes-page__recent {
          margin-top: 30px;
        }

        .notes-page__section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .notes-page__section-header h2 {
          margin: 0;
          color: #302c3b;
          font-size: 16px;
          font-weight: 650;
        }

        .notes-page__section-header p {
          margin: 5px 0 0;
          color: #aaa5b2;
          font-size: 12px;
        }

        .notes-page__more {
          padding: 6px 0 6px 8px;
          border: none;
          background: transparent;
          color: #8975d0;
          font-size: 12px;
          cursor: pointer;
        }

        .notes-page__more span {
          margin-left: 3px;
          font-size: 17px;
          vertical-align: -1px;
        }

        /* 日期分组 */
        .notes-page__groups {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .notes-page__date-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 13px 14px;
          border: 1px solid #eeeaf8;
          border-radius: 13px;
          background: #fff;
        }

        .notes-page__date-toggle {
          display: flex;
          align-items: center;
          gap: 9px;
          width: 100%;
          padding: 0;
          border: none;
          background: transparent;
          text-align: left;
          cursor: pointer;
        }

        .notes-page__date-toggle:hover .notes-page__date-label {
          color: #8975d0;
        }

        .notes-page__date-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #9b87dc;
        }

        .notes-page__date-label {
          color: #514966;
          font-size: 14px;
          transition: color 0.2s;
        }

        .notes-page__date-count {
          color: #aaa5b2;
          font-size: 11px;
        }

        .notes-page__date-arrow {
          margin-left: auto;
          flex-shrink: 0;
          color: #aaa3bb;
          transition: transform 0.2s ease;
        }

        .notes-page__date-arrow.is-expanded {
          transform: rotate(180deg);
        }

        .notes-page__list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 3px;
        }

        /* 空状态 */
        .notes-page__empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 35px 15px;
          border: 1px dashed #e8e3f2;
          border-radius: 13px;
          color: #b2acbf;
        }

        .notes-page__empty p {
          margin: 0;
          font-size: 13px;
        }

        @media (max-width: 480px) {
          .notes-page__title {
            font-size: 22px;
          }

          .notes-page__subtitle {
            font-size: 12px;
          }

          .notes-page__create {
            padding: 8px 10px;
            font-size: 12px;
          }

          .notes-page__shortcuts {
            gap: 9px;
          }

          .notes-page__shortcut {
            gap: 8px;
            padding: 12px 9px;
          }

          .notes-page__shortcut-icon {
            width: 34px;
            height: 34px;
          }
        }
      `})]})}function zh({value:i,onChange:s,placeholder:a="搜索笔记内容..."}){return t.jsxs("div",{className:"note-search",children:[t.jsx(mt,{size:18,className:"note-search__icon"}),t.jsx("input",{type:"text",value:i,onChange:c=>s(c.target.value),placeholder:a,className:"note-search__input"}),i&&t.jsx("button",{type:"button",className:"note-search__clear",onClick:()=>s(""),"aria-label":"清空搜索",children:t.jsx(Zn,{size:16})}),t.jsx("style",{children:`
        .note-search {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          height: 44px;
          padding: 0 13px;
          box-sizing: border-box;
          border: 1px solid #eeeaf8;
          border-radius: 11px;
          background: #fff;
        }

        .note-search__icon {
          flex-shrink: 0;
          color: #a19bad;
        }

        .note-search__input {
          flex: 1;
          min-width: 0;
          height: 100%;
          padding: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #302c3b;
          font-size: 14px;
        }

        .note-search__input::placeholder {
          color: #b5b1bd;
        }

        .note-search__clear {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          padding: 0;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: #9993a5;
          cursor: pointer;
        }

        .note-search__clear:hover {
          background: #f4f1fa;
          color: #71638f;
        }
      `})]})}function _h({value:i,onChange:s}){return t.jsxs("div",{className:"note-type-filter",children:[i0.map(a=>{const c=a==="all"?"全部类型":Ii[a],d=i===a;return t.jsx("button",{type:"button",className:`note-type-filter__item ${d?"is-active":""}`,onClick:()=>s(a),children:c},a)}),t.jsx("style",{children:`
        .note-type-filter {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 2px 0 6px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .note-type-filter::-webkit-scrollbar {
          display: none;
        }

        .note-type-filter__item {
          flex-shrink: 0;
          padding: 7px 12px;
          border: 1px solid #eeeaf8;
          border-radius: 20px;
          background: #fff;
          color: #858091;
          font-size: 12px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.2s;
        }

        .note-type-filter__item:hover {
          border-color: #cfc3f3;
          color: #806bc5;
        }

        .note-type-filter__item.is-active {
          border-color: #8975d0;
          background: #8975d0;
          color: #fff;
        }
      `})]})}function l0({notes:i,onNavigate:s,onOpenNote:a,onToggleFavorite:c}){const[d,p]=v.useState(""),[f,h]=v.useState("all"),m=v.useMemo(()=>{const y=d.trim().toLowerCase();return i.filter(x=>{const j=f==="all"||x.type===f,S=!y||x.title.toLowerCase().includes(y)||x.english.toLowerCase().includes(y)||x.chinese.toLowerCase().includes(y)||x.tags.some(w=>w.toLowerCase().includes(y));return j&&S})},[i,d,f]);return t.jsxs(Lr,{title:"全部笔记",headerRight:t.jsxs("button",{type:"button",className:"notes-list__add",onClick:()=>s("note-create"),children:[t.jsx("span",{children:"＋"}),"新建笔记"]}),children:[t.jsxs("div",{className:"notes-list",children:[t.jsx(zh,{value:d,onChange:p,placeholder:"搜索英文、中文或标签..."}),t.jsx(_h,{value:f,onChange:h}),t.jsxs("div",{className:"notes-list__summary",children:["共找到 ",m.length," 条笔记"]}),m.length>0?t.jsx("div",{className:"notes-list__items",children:m.map(y=>t.jsx(Ul,{note:y,onClick:()=>a(y),onToggleFavorite:()=>c(y.id)},y.id))}):t.jsxs("div",{className:"notes-list__empty",children:[t.jsx(zl,{size:34}),t.jsx("strong",{children:i.length===0?"还没有笔记":"没有找到相关笔记"}),t.jsx("p",{children:i.length===0?"记录第一条英语内容，开始积累吧。":"试试其他关键词或笔记类型。"}),i.length===0&&t.jsx("button",{type:"button",onClick:()=>s("note-create"),children:"新建笔记"})]})]}),t.jsx("style",{children:`
        .notes-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 8px 0 30px;
        }

        .notes-list__add {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 8px 12px;
          border: none;
          border-radius: 9px;
          background: #f1edff;
          color: #806bc5;
          font-size: 13px;
          cursor: pointer;
          white-space: nowrap;
        }

        .notes-list__add:hover {
          background: #e9e2ff;
        }

        .notes-list__add span {
          font-size: 18px;
          line-height: 1;
        }

        .notes-list__summary {
          color: #aaa5b2;
          font-size: 12px;
        }

        .notes-list__items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .notes-list__empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 55px 15px;
          border: 1px dashed #e8e3f2;
          border-radius: 14px;
          color: #b2acbf;
          text-align: center;
        }

        .notes-list__empty strong {
          color: #777183;
          font-size: 14px;
          font-weight: 600;
        }

        .notes-list__empty p {
          margin: 0;
          font-size: 12px;
        }

        .notes-list__empty button {
          margin-top: 5px;
          padding: 8px 16px;
          border: none;
          border-radius: 8px;
          background: #8975d0;
          color: #fff;
          font-size: 13px;
          cursor: pointer;
        }

        @media (max-width: 480px) {
          .notes-list__add {
            padding: 7px 9px;
            font-size: 12px;
          }
        }
      `})]})}function c0({notes:i,onOpenNote:s,onToggleFavorite:a}){const[c,d]=v.useState(""),[p,f]=v.useState("all"),h=v.useMemo(()=>{const y=c.trim().toLowerCase();return i.filter(x=>{if(!x.favorite)return!1;const j=p==="all"||x.type===p,S=!y||x.title.toLowerCase().includes(y)||x.english.toLowerCase().includes(y)||x.chinese.toLowerCase().includes(y)||x.tags.some(w=>w.toLowerCase().includes(y));return j&&S})},[i,c,p]),m=i.filter(y=>y.favorite).length;return t.jsxs(Lr,{title:"我的收藏",children:[t.jsxs("div",{className:"notes-favorites",children:[t.jsxs("div",{className:"notes-favorites__intro",children:[t.jsx("div",{className:"notes-favorites__intro-icon",children:t.jsx(Ci,{size:21,fill:"currentColor"})}),t.jsxs("div",{children:[t.jsx("strong",{children:"收藏的英语内容"}),t.jsx("p",{children:"把值得反复查看的内容收集在这里。"})]})]}),t.jsx(zh,{value:c,onChange:d,placeholder:"搜索收藏的笔记..."}),t.jsx(_h,{value:p,onChange:f}),t.jsxs("div",{className:"notes-favorites__summary",children:["共收藏 ",m," 条 · 当前显示 ",h.length," 条"]}),h.length>0?t.jsx("div",{className:"notes-favorites__items",children:h.map(y=>t.jsx(Ul,{note:y,onClick:()=>s(y),onToggleFavorite:()=>a(y.id)},y.id))}):t.jsxs("div",{className:"notes-favorites__empty",children:[t.jsx(Ci,{size:34}),t.jsx("strong",{children:m===0?"还没有收藏内容":"没有找到相关收藏"}),t.jsx("p",{children:m===0?"浏览笔记时，点击爱心即可添加收藏。":"试试其他关键词或笔记类型。"})]})]}),t.jsx("style",{children:`
        .notes-favorites {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 8px 0 30px;
        }

        .notes-favorites__intro {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          border: 1px solid #f3e8ed;
          border-radius: 13px;
          background: #fff9fb;
        }

        .notes-favorites__intro-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 12px;
          background: #fff0f3;
          color: #dc8298;
        }

        .notes-favorites__intro strong {
          color: #393446;
          font-size: 14px;
          font-weight: 600;
        }

        .notes-favorites__intro p {
          margin: 5px 0 0;
          color: #aaa0a7;
          font-size: 12px;
        }

        .notes-favorites__summary {
          color: #aaa5b2;
          font-size: 12px;
        }

        .notes-favorites__items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .notes-favorites__empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 55px 15px;
          border: 1px dashed #eee4eb;
          border-radius: 14px;
          color: #d5a9b6;
          text-align: center;
        }

        .notes-favorites__empty strong {
          color: #777183;
          font-size: 14px;
          font-weight: 600;
        }

        .notes-favorites__empty p {
          margin: 0;
          color: #aaa5b2;
          font-size: 12px;
        }
      `})]})}function d0({aiContent:i,showAiPreview:s,aiMessage:a,onContentChange:c,onPreview:d,onFill:p,onClose:f}){return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"note-create__overlay",onClick:f,children:t.jsxs("div",{className:"note-create__modal note-create__ai-modal",onClick:h=>h.stopPropagation(),children:[t.jsxs("div",{className:"note-create__modal-heading",children:[t.jsxs("div",{className:"note-create__ai-title",children:[t.jsx(ml,{size:18}),t.jsx("strong",{children:"AI 生成笔记"})]}),t.jsx("button",{type:"button",className:"note-create__close",onClick:f,children:t.jsx(Zn,{size:19})})]}),t.jsx("p",{className:"note-create__modal-description",children:"用自然语言描述你想学习的内容，AI 将整理成对应的笔记分区。"}),t.jsx("textarea",{className:"note-create__textarea note-create__ai-textarea",value:i,onChange:h=>c(h.target.value),placeholder:`例如：

我想学习英语口语中的连读规则，重点是 what do you。
希望了解美式英语自然语速中的发音变化，
并提供一些日常生活中的例句和对话。`,rows:8}),a&&t.jsx("p",{className:"note-create__error",children:a}),s&&t.jsxs("div",{className:"note-create__ai-preview",children:[t.jsx("strong",{children:"内容预览"}),t.jsx("p",{children:i}),t.jsx("p",{className:"note-create__preview-tip",children:"当前为演示界面，尚未接入真正的 AI 内容识别。 确认后暂时将原文填入发音规则分区。"})]}),t.jsxs("div",{className:"note-create__modal-actions",children:[t.jsx("button",{type:"button",className:"note-create__cancel",onClick:f,children:"取消"}),s?t.jsx("button",{type:"button",className:"note-create__primary",onClick:p,children:"确认填入"}):t.jsx("button",{type:"button",className:"note-create__primary",onClick:d,children:"预览内容"})]})]})}),t.jsx("style",{children:`
        .note-create__overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
          background: rgba(35, 29, 48, .38);
        }

        .note-create__modal {
          width: 100%;
          max-width: 480px;
          max-height: 85vh;
          overflow-y: auto;
          box-sizing: border-box;
          padding: 20px;
          border-radius: 17px;
          background: #fff;
          box-shadow: 0 12px 40px rgba(40, 30, 70, .16);
        }

        .note-create__modal-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #393446;
          font-size: 16px;
        }

        .note-create__ai-title {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #806bc5;
        }

        .note-create__close {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 8px;
          background: #f6f4fa;
          color: #817a8d;
          cursor: pointer;
        }

        .note-create__modal-description {
          margin: 13px 0;
          color: #918a9c;
          font-size: 12px;
          line-height: 1.7;
        }

        .note-create__ai-textarea {
          min-height: 190px;
        }

        .note-create__error {
          margin: -8px 0 0;
          color: #d45d70;
          font-size: 13px;
        }

        .note-create__ai-preview {
          margin-top: 13px;
          padding: 12px;
          border: 1px solid #eeeaf8;
          border-radius: 10px;
          background: #faf9fd;
        }

        .note-create__ai-preview > p {
          overflow-wrap: anywhere;
          white-space: pre-wrap;
          color: #625c70;
          font-size: 13px;
          line-height: 1.7;
        }

        .note-create__preview-tip {
          margin-bottom: 0;
          color: #918a9c !important;
          font-size: 12px !important;
        }

        .note-create__modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 9px;
          margin-top: 17px;
        }

        .note-create__cancel,
        .note-create__primary {
          min-width: 82px;
          height: 38px;
          padding: 0 15px;
          border: none;
          border-radius: 9px;
          font-size: 13px;
          cursor: pointer;
        }

        .note-create__cancel {
          background: #f5f3f8;
          color: #777083;
        }

        .note-create__primary {
          background: #8975d0;
          color: #fff;
        }

        .note-create__primary:hover {
          background: #7964c0;
        }

        @media (max-width: 600px) {
          .note-create__modal {
            width: 100%;
            max-height: 85vh;
            padding: 17px;
            border-radius: 17px;
          }
        }
      `})]})}function u0({currentType:i,onSelect:s,onClose:a}){const c=Object.keys(Ii);return t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"note-create__overlay",onClick:a,children:t.jsxs("div",{className:"note-create__modal note-create__type-modal",onClick:d=>d.stopPropagation(),children:[t.jsxs("div",{className:"note-create__modal-heading",children:[t.jsx("strong",{children:"选择笔记类型"}),t.jsx("button",{type:"button",className:"note-create__close",onClick:a,children:t.jsx(Zn,{size:19})})]}),t.jsx("div",{className:"note-create__type-options",children:c.map(d=>t.jsxs("button",{type:"button",className:`note-create__type-option ${i===d?"is-active":""}`,onClick:()=>s(d),children:[Ii[d],i===d&&t.jsx("span",{className:"note-create__type-check",children:"✓"})]},d))})]})}),t.jsx("style",{children:`
        .note-create__overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
          background: rgba(35, 29, 48, .38);
        }

        .note-create__modal {
          width: 100%;
          max-width: 480px;
          max-height: 85vh;
          overflow-y: auto;
          box-sizing: border-box;
          padding: 20px;
          border-radius: 17px;
          background: #fff;
          box-shadow: 0 12px 40px rgba(40, 30, 70, .16);
        }

        .note-create__type-modal {
          max-width: 360px;
        }

        .note-create__modal-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #393446;
          font-size: 16px;
        }

        .note-create__close {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 8px;
          background: #f6f4fa;
          color: #817a8d;
          cursor: pointer;
        }

        .note-create__type-options {
          display: grid;
          gap: 9px;
          margin-top: 17px;
        }

        .note-create__type-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 43px;
          padding: 0 13px;
          border: 1px solid #eeeaf4;
          border-radius: 9px;
          background: #fff;
          color: #625c70;
          font-size: 13px;
          text-align: left;
          cursor: pointer;
        }

        .note-create__type-option.is-active {
          border-color: #a797dc;
          background: #f7f5fc;
          color: #7864bf;
        }

        .note-create__type-check {
          color: #8975d0;
          font-weight: 700;
        }

        @media (max-width: 600px) {
          .note-create__modal {
            width: 100%;
            max-height: 85vh;
            padding: 17px;
            border-radius: 17px;
          }
        }
      `})]})}const st=()=>Date.now()+Math.random(),Ap=()=>({id:st(),english:"",chinese:"",phonetic:"",scene:""}),p0=()=>({id:st(),title:"",lines:[{id:st(),role:"A",english:"",chinese:""},{id:st(),role:"B",english:"",chinese:""}]}),h0=[{id:"basic",label:"基础信息"},{id:"rules",label:"发音规则"},{id:"practice",label:"发音练习"},{id:"examples",label:"例句练习"},{id:"dialogue",label:"情景对话"},{id:"memory",label:"记忆辅助"},{id:"related",label:"关联知识"}];function f0({onSave:i}){const[s,a]=v.useState("basic"),[c,d]=v.useState("pronunciation"),[p,f]=v.useState(!1),[h,m]=v.useState(""),[y,x]=v.useState("linking"),[j,S]=v.useState(""),[w,N]=v.useState(""),[C,E]=v.useState(""),[q,P]=v.useState([]),[O,Y]=v.useState(""),[M,U]=v.useState(["慢速分段：先分别读清楚每个部分。","连贯衔接：逐渐缩短词与词之间的停顿。","自然语速：按照美式日常语速完整朗读。"]),[ee,F]=v.useState([Ap()]),[$,K]=v.useState([]),[oe,ie]=v.useState(""),[ge,Ce]=v.useState(""),[de,Se]=v.useState(""),[J,D]=v.useState(""),[X,I]=v.useState([{id:st(),title:"where do you",description:"相似句型的口语发音"},{id:st(),title:"when do you",description:"关注 do 的弱读"},{id:st(),title:"how do you",description:"日常口语中的常见表达"}]),[k,_]=v.useState(""),[A,L]=v.useState(!1),[te,ue]=v.useState(""),[ye,ne]=v.useState(!1),[xe,He]=v.useState(""),[Ze,Ge]=v.useState(!1),[Ue,Ee]=v.useState(""),ke=(V,Ie,se)=>{F(Ne=>Ne.map(Le=>Le.id===V?{...Le,[Ie]:se}:Le))},ae=(V,Ie,se,Ne)=>{K(Le=>Le.map(sn=>sn.id===V?{...sn,lines:sn.lines.map(Ve=>Ve.id===Ie?{...Ve,[se]:Ne}:Ve)}:sn))},we=V=>{K(Ie=>Ie.map(se=>se.id===V?{...se,lines:[...se.lines,{id:st(),role:String.fromCharCode(65+se.lines.length),english:"",chinese:""}]}:se))},Ke=(V,Ie)=>{K(se=>se.map(Ne=>Ne.id===V?{...Ne,lines:Ne.lines.filter(Le=>Le.id!==Ie)}:Ne))},Ae=(V,Ie,se)=>{P(Ne=>Ne.map(Le=>Le.id===V?{...Le,[Ie]:se}:Le))},Pe=()=>{if(!xe.trim()){Ee("请先输入或粘贴学习内容。");return}Ee(""),Ge(!0)},dn=()=>{E(V=>V.trim()?`${V.trim()}

${xe.trim()}`:xe.trim()),ne(!1),Ge(!1),He(""),Ee(""),a("rules")},ze=()=>{const V=h.trim(),Ie=ee.filter(Ve=>Ve.english.trim()||Ve.chinese.trim()),se=$.flatMap(Ve=>Ve.lines.filter(Ei=>Ei.english.trim()||Ei.chinese.trim()));if(!V&&!j.trim()&&!C.trim()&&Ie.length===0&&se.length===0){ue("请至少填写知识点名称、说明或例句内容。");return}const Ne=[...Ie.map(Ve=>Ve.english.trim()),...se.map(Ve=>Ve.english.trim())].filter(Boolean),Le=[...Ie.map(Ve=>Ve.chinese.trim()),...se.map(Ve=>Ve.chinese.trim())].filter(Boolean),sn={id:`note-${Date.now()}`,type:c,title:V||Ne[0]||C.trim()||"未命名笔记",english:Ne.join(`
`),chinese:Le.join(`
`),tags:k.split(/[,，、]/).map(Ve=>Ve.trim()).filter(Boolean),favorite:A,createdAt:new Date().toISOString()};i(sn)},Te=(V,Ie,se,Ne,Le)=>t.jsxs("div",{className:"note-create__field",children:[t.jsx("label",{className:"note-create__label",children:V}),Le!=null&&Le.multiline?t.jsx("textarea",{className:"note-create__textarea",value:Ie,onChange:sn=>se(sn.target.value),placeholder:Ne,rows:Le.rows??3}):t.jsx("input",{className:"note-create__input",value:Ie,onChange:sn=>se(sn.target.value),placeholder:Ne})]}),jn=(V,Ie,se,Ne)=>t.jsxs("div",{className:"note-create__field",children:[t.jsx("label",{className:"note-create__label",children:V}),t.jsxs("div",{className:"note-create__audio-field",children:[t.jsx("input",{className:"note-create__input",value:Ie,onChange:Le=>se(Le.target.value),placeholder:Ne}),t.jsx("button",{type:"button",className:"note-create__audio-button",title:"播放美式发音（暂未接入）",children:t.jsx(yn,{size:18})})]})]});return t.jsxs(Lr,{title:"新建笔记",headerRight:t.jsxs("button",{type:"button",className:"note-create__ai-trigger",onClick:()=>{ne(!0),Ge(!1),Ee("")},children:[t.jsx(ml,{size:15}),"AI 生成"]}),children:[t.jsxs("div",{className:"note-create",children:[t.jsx("div",{className:"note-create__top",children:t.jsxs("div",{className:"note-create__title-card",children:[t.jsxs("div",{className:"note-create__title-label",children:[t.jsx("span",{className:"note-create__title-dot"}),"知识点名称"]}),t.jsx("input",{className:"note-create__title-input",value:h,onChange:V=>{m(V.target.value),ue("")},placeholder:"例如：what do you"}),t.jsx("div",{className:"note-create__title-hint",children:"给这条笔记起一个容易识别的名称"})]})}),t.jsx("div",{className:"note-create__segment-wrap",children:t.jsx("div",{className:"note-create__segments",children:h0.map(V=>t.jsx("button",{type:"button",className:`note-create__segment ${s===V.id?"is-active":""}`,onClick:()=>{a(V.id),ue("")},children:V.label},V.id))})}),t.jsxs("div",{className:"note-create__content",children:[s==="basic"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"基础信息"}),t.jsx("p",{children:"记录这个知识点的基本资料。"})]}),t.jsxs("div",{className:"note-create__field",children:[t.jsx("label",{className:"note-create__label",children:"笔记类型"}),t.jsxs("button",{type:"button",className:"note-create__select",onClick:()=>f(!0),children:[t.jsx("span",{children:Ii[c]}),t.jsx(Ir,{size:17})]})]}),c==="pronunciation"&&t.jsxs("div",{className:"note-create__field",children:[t.jsx("label",{className:"note-create__label",children:"规则分类"}),t.jsxs("select",{className:"note-create__input",value:y,onChange:V=>x(V.target.value),children:[t.jsx("option",{value:"linking",children:"连读 Linking"}),t.jsx("option",{value:"weak",children:"弱读 Weak Forms"}),t.jsx("option",{value:"unreleased",children:"失去爆破 Unreleased Stop"}),t.jsx("option",{value:"assimilation",children:"同化 Assimilation"}),t.jsx("option",{value:"other",children:"其他发音规则"})]})]}),jn("美式音标",j,S,"例如：/wʌt də juː/"),Te("发音记忆提示",w,N,"例如：我滴牙")]}),s==="rules"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"发音规则"}),t.jsx("p",{children:"规则说明和实际发生的语音现象。"})]}),Te("规则说明",C,E,"记录这个知识点的发音规律和变化...",{multiline:!0,rows:5}),t.jsxs("div",{className:"note-create__subheading",children:[t.jsxs("div",{children:[t.jsx("strong",{children:"发音现象"}),t.jsx("p",{children:"每种现象可以单独展开查看。"})]}),t.jsxs("button",{type:"button",className:"note-create__text-button",onClick:()=>P(V=>[...V,{id:st(),name:"",position:"",original:"",actual:"",reason:"",practice:"",expanded:!0}]),children:[t.jsx(qn,{size:15})," 添加现象"]})]}),q.length===0&&t.jsxs("div",{className:"note-create__empty",children:[t.jsx(ml,{size:21}),t.jsx("p",{children:"AI 生成后，识别出的发音现象会显示在这里。"})]}),q.map((V,Ie)=>t.jsxs("div",{className:"note-create__rule-card",children:[t.jsxs("button",{type:"button",className:"note-create__rule-toggle",onClick:()=>Ae(V.id,"expanded",!V.expanded),children:[t.jsxs("span",{children:[V.name||`发音现象 ${Ie+1}`,V.position&&t.jsx("small",{children:V.position})]}),t.jsx(Ir,{size:18,className:V.expanded?"is-rotated":""})]}),V.expanded&&t.jsxs("div",{className:"note-create__rule-detail",children:[Te("现象名称",V.name,se=>Ae(V.id,"name",se),"例如：连读 Linking"),Te("发生位置",V.position,se=>Ae(V.id,"position",se),"例如：what + do"),Te("原本发音",V.original,se=>Ae(V.id,"original",se),"原本的发音方式..."),Te("实际发音变化",V.actual,se=>Ae(V.id,"actual",se),"自然口语中的变化..."),Te("变化原因",V.reason,se=>Ae(V.id,"reason",se),"为什么会产生这种变化...",{multiline:!0}),Te("练习方法",V.practice,se=>Ae(V.id,"practice",se),"具体应该如何练习...",{multiline:!0}),t.jsxs("button",{type:"button",className:"note-create__delete-button",onClick:()=>P(se=>se.filter(Ne=>Ne.id!==V.id)),children:[t.jsx(Xn,{size:15})," 删除这个现象"]})]})]},V.id))]}),s==="practice"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"发音练习"}),t.jsx("p",{children:"从慢速分段到自然语速，循序渐进。"})]}),Te("发音拆解",O,Y,"例如：what → do → you"),t.jsx("div",{className:"note-create__subheading",children:t.jsx("strong",{children:"练习步骤"})}),M.map((V,Ie)=>t.jsxs("div",{className:"note-create__practice-card",children:[t.jsx("div",{className:"note-create__practice-number",children:Ie+1}),t.jsx("div",{className:"note-create__practice-content",children:t.jsx("textarea",{className:"note-create__textarea",rows:2,value:V,onChange:se=>U(Ne=>Ne.map((Le,sn)=>sn===Ie?se.target.value:Le))})}),t.jsx("button",{type:"button",className:"note-create__small-icon",title:"播放发音（暂未接入）",children:t.jsx(yn,{size:17})}),M.length>1&&t.jsx("button",{type:"button",className:"note-create__small-icon is-danger",onClick:()=>U(se=>se.filter((Ne,Le)=>Le!==Ie)),children:t.jsx(Xn,{size:15})})]},Ie)),t.jsxs("button",{type:"button",className:"note-create__add-button",onClick:()=>U(V=>[...V,""]),children:[t.jsx(qn,{size:16})," 添加练习步骤"]})]}),s==="examples"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"例句练习"}),t.jsx("p",{children:"每条例句可以独立编辑和补充使用场景。"})]}),ee.map((V,Ie)=>t.jsxs("div",{className:"note-create__content-card",children:[t.jsxs("div",{className:"note-create__card-heading",children:[t.jsxs("strong",{children:["例句 ",Ie+1]}),t.jsxs("div",{className:"note-create__card-actions",children:[t.jsx("button",{type:"button",className:"note-create__small-icon",title:"播放发音（暂未接入）",children:t.jsx(yn,{size:17})}),ee.length>1&&t.jsx("button",{type:"button",className:"note-create__small-icon is-danger",title:"删除例句",onClick:()=>F(se=>se.filter(Ne=>Ne.id!==V.id)),children:t.jsx(Xn,{size:16})})]})]}),t.jsx("textarea",{className:"note-create__textarea",value:V.english,onChange:se=>ke(V.id,"english",se.target.value),placeholder:"输入英文句子...",rows:2}),t.jsx("input",{className:"note-create__input",value:V.phonetic,onChange:se=>ke(V.id,"phonetic",se.target.value),placeholder:"美式音标..."}),t.jsx("input",{className:"note-create__input",value:V.chinese,onChange:se=>ke(V.id,"chinese",se.target.value),placeholder:"中文翻译..."}),t.jsx("input",{className:"note-create__input",value:V.scene,onChange:se=>ke(V.id,"scene",se.target.value),placeholder:"使用场景，例如：日常聊天..."}),t.jsx("div",{className:"note-create__hint",children:"AI 识别的发音现象将在这里展示。"})]},V.id)),t.jsxs("button",{type:"button",className:"note-create__add-button",onClick:()=>F(V=>[...V,Ap()]),children:[t.jsx(qn,{size:16})," 添加例句"]})]}),s==="dialogue"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"情景对话"}),t.jsx("p",{children:"可以添加多组对话，每组包含多轮交流。"})]}),$.length===0&&t.jsxs("div",{className:"note-create__empty",children:[t.jsx(qu,{size:22}),t.jsx("p",{children:"还没有添加对话，可以手动添加或等待 AI 生成。"})]}),$.map((V,Ie)=>t.jsxs("div",{className:"note-create__content-card",children:[t.jsxs("div",{className:"note-create__card-heading",children:[t.jsxs("strong",{children:["对话 ",Ie+1]}),t.jsx("button",{type:"button",className:"note-create__small-icon is-danger",title:"删除对话",onClick:()=>K(se=>se.filter(Ne=>Ne.id!==V.id)),children:t.jsx(Xn,{size:16})})]}),t.jsx("input",{className:"note-create__input",value:V.title,onChange:se=>K(Ne=>Ne.map(Le=>Le.id===V.id?{...Le,title:se.target.value}:Le)),placeholder:"对话名称，例如：周末计划"}),V.lines.map((se,Ne)=>t.jsxs("div",{className:"note-create__dialogue-line",children:[t.jsxs("div",{className:"note-create__dialogue-heading",children:[t.jsx("input",{className:"note-create__role-input",value:se.role,onChange:Le=>ae(V.id,se.id,"role",Le.target.value),"aria-label":"角色名称"}),t.jsx("button",{type:"button",className:"note-create__small-icon",title:"播放发音（暂未接入）",children:t.jsx(yn,{size:16})}),V.lines.length>2&&t.jsx("button",{type:"button",className:"note-create__small-icon is-danger",title:"删除这一轮",onClick:()=>Ke(V.id,se.id),children:t.jsx(Xn,{size:15})})]}),t.jsx("textarea",{className:"note-create__textarea",value:se.english,onChange:Le=>ae(V.id,se.id,"english",Le.target.value),placeholder:`第 ${Ne+1} 轮英文内容...`,rows:2}),t.jsx("input",{className:"note-create__input",value:se.chinese,onChange:Le=>ae(V.id,se.id,"chinese",Le.target.value),placeholder:"中文翻译..."})]},se.id)),t.jsxs("button",{type:"button",className:"note-create__add-button is-light",onClick:()=>we(V.id),children:[t.jsx(qn,{size:15})," 添加对话轮次"]})]},V.id)),t.jsxs("button",{type:"button",className:"note-create__add-button",onClick:()=>K(V=>[...V,p0()]),children:[t.jsx(qu,{size:16})," 添加对话"]})]}),s==="memory"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"记忆辅助"}),t.jsx("p",{children:"只填写对自己有帮助的内容，不需要全部填满。"})]}),Te("易错提醒",oe,ie,"容易读错、写错或混淆的地方...",{multiline:!0}),Te("记忆口诀",ge,Ce,"帮助自己记住这个知识点的小技巧...",{multiline:!0}),Te("使用场景",de,Se,"在什么情境下会使用...",{multiline:!0}),Te("发音拆解",J,D,"例如：弱读、连读、重音、音节变化...",{multiline:!0})]}),s==="related"&&t.jsxs("section",{className:"note-create__panel",children:[t.jsxs("div",{className:"note-create__panel-heading",children:[t.jsx("h3",{children:"关联知识"}),t.jsx("p",{children:"AI 推荐的相近知识点，不会自动创建笔记。"})]}),X.map(V=>t.jsxs("div",{className:"note-create__related-card",children:[t.jsxs("div",{children:[t.jsx("strong",{children:V.title}),t.jsx("p",{children:V.description})]}),t.jsx("button",{type:"button",className:"note-create__small-icon is-danger",title:"删除推荐",onClick:()=>I(Ie=>Ie.filter(se=>se.id!==V.id)),children:t.jsx(Xn,{size:15})})]},V.id)),t.jsxs("button",{type:"button",className:"note-create__add-button",onClick:()=>I(V=>[...V,{id:st(),title:"",description:""}]),children:[t.jsx(qn,{size:16})," 添加关联知识"]}),X.some(V=>!V.title.trim())&&t.jsx("div",{className:"note-create__related-edit",children:X.filter(V=>!V.title.trim()).map(V=>t.jsxs("div",{className:"note-create__field",children:[t.jsx("input",{className:"note-create__input",value:V.title,onChange:Ie=>I(se=>se.map(Ne=>Ne.id===V.id?{...Ne,title:Ie.target.value}:Ne)),placeholder:"知识点名称"}),t.jsx("input",{className:"note-create__input",value:V.description,onChange:Ie=>I(se=>se.map(Ne=>Ne.id===V.id?{...Ne,description:Ie.target.value}:Ne)),placeholder:"简短提示"})]},V.id))})]})]}),te&&t.jsx("p",{className:"note-create__error",children:te}),t.jsxs("section",{className:"note-create__extra",children:[t.jsxs("div",{className:"note-create__field",children:[t.jsxs("label",{className:"note-create__label",children:["标签 ",t.jsx("span",{children:"选填"})]}),t.jsx("input",{className:"note-create__input",value:k,onChange:V=>_(V.target.value),placeholder:"例如：连读,口语,日常表达"}),t.jsx("p",{className:"note-create__hint",children:"多个标签可以用逗号分隔。"})]}),t.jsxs("button",{type:"button",className:`note-create__favorite ${A?"is-active":""}`,onClick:()=>L(V=>!V),children:[t.jsx(Ci,{size:17,fill:A?"currentColor":"none"}),A?"已加入收藏":"加入收藏"]})]}),t.jsx("div",{className:"note-create__footer",children:t.jsxs("button",{type:"button",className:"note-create__save",onClick:ze,children:[t.jsx(om,{size:17})," 保存笔记"]})})]}),p&&t.jsx(u0,{currentType:c,onSelect:V=>{d(V),f(!1)},onClose:()=>f(!1)}),ye&&t.jsx(d0,{aiContent:xe,showAiPreview:Ze,aiMessage:Ue,onContentChange:V=>{He(V),Ge(!1),Ee("")},onPreview:Pe,onFill:dn,onClose:()=>ne(!1)}),t.jsx("style",{children:`
        .note-create {
          --note-purple: #8975d0;
          --note-purple-light: #f3effd;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 0 0 12px;
          color: #393446;
        }

        /* 顶部知识点名称 */
        .note-create__top {
          padding: 12px 0 16px;
        }

        .note-create__title-card {
          padding: 15px 17px 12px;
          border: 1px solid #eae4f8;
          border-radius: 14px;
          background: linear-gradient(
            135deg,
            #faf8ff 0%,
            #f5f1ff 100%
          );
          transition:
            border-color .2s,
            box-shadow .2s;
        }

        .note-create__title-card:focus-within {
          border-color: #ad9be4;
          box-shadow: 0 0 0 3px rgba(137, 117, 208, .09);
        }

        .note-create__title-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #8171b4;
          font-size: 12px;
          font-weight: 650;
        }

        .note-create__title-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #9a85db;
        }

        .note-create__title-input {
          display: block;
          width: 100%;
          box-sizing: border-box;
          margin-top: 9px;
          padding: 3px 0 8px;
          border: none;
          outline: none;
          background: transparent;
          color: #393446;
          font-size: 21px;
          font-weight: 650;
          letter-spacing: .2px;
        }

        .note-create__title-input::placeholder {
          color: #c0b8d2;
          font-size: 19px;
          font-weight: 500;
        }

        .note-create__title-hint {
          padding-top: 8px;
          border-top: 1px solid rgba(180, 166, 219, .2);
          color: #aaa2bb;
          font-size: 11px;
        }

        /* Segment 导航 */
        .note-create__segment-wrap {
          position: sticky;
          top: 0;
          z-index: 20;
          margin: 0 -2px;
          padding: 8px 2px;
          background: #fff;
          border-bottom: 1px solid #f0edf6;
        }

        .note-create__segments {
          display: flex;
          gap: 5px;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .note-create__segments::-webkit-scrollbar {
          display: none;
        }

        .note-create__segment {
          flex: 0 0 auto;
          min-height: 35px;
          padding: 0 12px;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: #888194;
          font-size: 12px;
          white-space: nowrap;
          cursor: pointer;
        }

        .note-create__segment.is-active {
          background: #f0ebfc;
          color: #806bc5;
          font-weight: 650;
        }

        .note-create__content {
          min-height: 300px;
          padding: 19px 0 24px;
        }

        .note-create__panel {
          display: flex;
          flex-direction: column;
          gap: 18px;
          min-width: 0;
        }

        .note-create__panel-heading h3 {
          margin: 0 0 5px;
          color: #393446;
          font-size: 16px;
          font-weight: 650;
        }

        .note-create__panel-heading p,
        .note-create__subheading p {
          margin: 0;
          color: #aaa5b2;
          font-size: 11px;
          line-height: 1.6;
        }

        .note-create__field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .note-create__label {
          color: #514a60;
          font-size: 13px;
          font-weight: 600;
        }

        .note-create__label span {
          margin-left: 6px;
          color: #aaa5b2;
          font-size: 11px;
          font-weight: 400;
        }

        .note-create__input,
        .note-create__textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 11px 12px;
          border: 1px solid #eeeaf8;
          border-radius: 10px;
          outline: none;
          background: #fff;
          color: #302c3b;
          font-family: inherit;
          font-size: 13px;
          line-height: 1.65;
          transition: border-color .2s;
        }

        .note-create__input {
          min-height: 43px;
        }

        .note-create__textarea {
          min-height: 70px;
          resize: vertical;
        }

        .note-create__input:focus,
        .note-create__textarea:focus {
          border-color: #a18ce3;
        }

        .note-create__input::placeholder,
        .note-create__textarea::placeholder {
          color: #b5b1bd;
        }

        .note-create__select {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 43px;
          padding: 0 12px;
          border: 1px solid #eeeaf8;
          border-radius: 10px;
          background: #fff;
          color: #514a60;
          font-size: 13px;
          cursor: pointer;
        }

        .note-create__audio-field {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .note-create__audio-field .note-create__input {
          flex: 1;
          min-width: 0;
        }

        .note-create__audio-button,
        .note-create__small-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 9px;
          background: #f3effd;
          color: #8975d0;
          cursor: pointer;
        }

        .note-create__ai-trigger {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border: none;
          border-radius: 9px;
          background: #f3effd;
          color: #806bc5;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .note-create__subheading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .note-create__subheading strong {
          color: #514a60;
          font-size: 13px;
        }

        .note-create__text-button {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 5px 7px;
          border: none;
          background: transparent;
          color: #8975d0;
          font-size: 12px;
          cursor: pointer;
        }

        .note-create__empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 120px;
          padding: 18px;
          border: 1px dashed #e6e0f2;
          border-radius: 12px;
          background: #fbfaff;
          color: #b1a8c6;
          text-align: center;
        }

        .note-create__empty p {
          margin: 0;
          font-size: 12px;
          line-height: 1.6;
        }

        .note-create__rule-card,
        .note-create__content-card {
          display: flex;
          flex-direction: column;
          gap: 11px;
          padding: 14px;
          border: 1px solid #eeeaf8;
          border-radius: 12px;
          background: #fff;
        }

        .note-create__rule-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          padding: 0;
          border: none;
          background: transparent;
          color: #514a60;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .note-create__rule-toggle span {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .note-create__rule-toggle small {
          color: #aaa5b2;
          font-size: 11px;
          font-weight: 400;
        }

        .note-create__rule-toggle svg {
          transition: transform .2s;
        }

        .note-create__rule-toggle svg.is-rotated {
          transform: rotate(180deg);
        }

        .note-create__rule-detail {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid #f0edf6;
        }

        .note-create__delete-button {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          align-self: flex-start;
          padding: 5px 0;
          border: none;
          background: transparent;
          color: #c87985;
          font-size: 12px;
          cursor: pointer;
        }

        .note-create__practice-card {
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .note-create__practice-number {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 25px;
          height: 25px;
          margin-top: 5px;
          border-radius: 50%;
          background: #f3effd;
          color: #8975d0;
          font-size: 11px;
          font-weight: 650;
        }

        .note-create__practice-content {
          flex: 1;
          min-width: 0;
        }

        .note-create__practice-card .note-create__textarea {
          min-height: 55px;
        }

        .note-create__practice-card .note-create__small-icon {
          margin-top: 5px;
          width: 30px;
          height: 30px;
        }

        .note-create__card-heading,
        .note-create__dialogue-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 9px;
        }

        .note-create__card-heading strong {
          color: #514a60;
          font-size: 13px;
        }

        .note-create__card-actions {
          display: flex;
          gap: 6px;
        }

        .note-create__small-icon {
          width: 30px;
          height: 30px;
          background: #f7f4fd;
        }

        .note-create__small-icon.is-danger {
          background: #fff4f4;
          color: #c87985;
        }

        .note-create__add-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          width: 100%;
          min-height: 40px;
          border: 1px dashed #cfc3f3;
          border-radius: 10px;
          background: #fbfaff;
          color: #8975d0;
          font-size: 12px;
          cursor: pointer;
        }

        .note-create__add-button.is-light {
          background: #fff;
        }

        .note-create__hint {
          margin: -3px 0 0;
          color: #aaa5b2;
          font-size: 11px;
          line-height: 1.6;
        }

        .note-create__dialogue-line {
          display: flex;
          flex-direction: column;
          gap: 9px;
          padding: 11px;
          border-radius: 10px;
          background: #faf9fd;
        }

        .note-create__dialogue-heading {
          justify-content: flex-start;
        }

        .note-create__role-input {
          width: 42px;
          height: 30px;
          box-sizing: border-box;
          border: 1px solid #e8e1f6;
          border-radius: 7px;
          outline: none;
          background: #fff;
          color: #806bc5;
          text-align: center;
          font-weight: 600;
        }

        .note-create__related-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px;
          border: 1px solid #eeeaf8;
          border-radius: 11px;
          background: #fff;
        }

        .note-create__related-card strong {
          color: #514a60;
          font-size: 13px;
        }

        .note-create__related-card p {
          margin: 5px 0 0;
          color: #aaa5b2;
          font-size: 11px;
        }

        .note-create__related-edit {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .note-create__extra {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 16px 0;
          border-top: 1px solid #f0edf6;
        }

        .note-create__favorite {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 7px;
          padding: 8px 11px;
          border: 1px solid #eeeaf8;
          border-radius: 9px;
          background: #fff;
          color: #8e879a;
          font-size: 12px;
          cursor: pointer;
        }

        .note-create__favorite.is-active {
          border-color: #ead4dc;
          background: #fff6f8;
          color: #d27691;
        }

        .note-create__error {
          margin: 0;
          color: #d45d70;
          font-size: 12px;
        }

        .note-create__footer {
          position: sticky;
          bottom: 0;
          z-index: 15;
          padding: 12px 0 max(12px, env(safe-area-inset-bottom));
          background: rgba(255,255,255,.96);
          border-top: 1px solid #f0edf6;
          backdrop-filter: blur(10px);
        }

        .note-create__save {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          height: 45px;
          border: none;
          border-radius: 11px;
          background: #8975d0;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .note-create__save:hover {
          background: #7964c0;
        }

        @media (max-width: 600px) {
          .note-create__top {
            padding: 5px 0 13px;
          }

          .note-create__title-card {
            padding: 13px 14px 11px;
          }

          .note-create__title-input {
            font-size: 19px;
          }

          .note-create__title-input::placeholder {
            font-size: 17px;
          }

          .note-create__segment {
            padding: 0 10px;
            font-size: 11px;
          }

          .note-create__content {
            padding-top: 15px;
          }
        }
      `})]})}const g0=[{id:"note-001",type:"sentence",title:"It depends on the situation.",english:"It depends on the situation.",chinese:"视情况而定。",tags:["日常表达"],favorite:!0,createdAt:"2026-12-24T09:30:00+08:00"},{id:"note-002",type:"pronunciation",title:"want to → wanna",english:"want to → wanna",chinese:"日常口语中的常见发音变化。",tags:["连读","口语"],favorite:!0,createdAt:"2026-12-24T10:15:00+08:00"},{id:"note-003",type:"dialogue",title:"How have you been?",english:"How have you been?",chinese:"你最近过得怎么样？",tags:["日常对话"],favorite:!1,createdAt:"2026-12-23T14:20:00+08:00"},{id:"note-004",type:"grammar",title:"be supposed to",english:"You are supposed to be here.",chinese:"你应该在这里。",tags:["常用表达"],favorite:!1,createdAt:"2026-12-22T16:40:00+08:00"},{id:"note-005",type:"vocabulary",title:"Actually",english:"Actually",chinese:"事实上；实际上。",tags:["副词"],favorite:!0,createdAt:"2026-12-21T11:00:00+08:00"}],m0=async(i,s)=>{const a=await ry(i,s);return window.dispatchEvent(new Event("qingxue:words-change")),a};function y0(){const[i,s]=v.useState("home"),[a,c]=v.useState("formal"),[d,p]=v.useState(void 0),[f,h]=v.useState(null),[m,y]=v.useState("home"),[x,j]=v.useState(null),[S,w]=v.useState(null),[N,C]=v.useState(null),[E,q]=v.useState(null),[P,O]=v.useState([]),[Y,M]=v.useState(g0),U=_=>{M(A=>A.map(L=>L.id===_?{...L,favorite:!L.favorite}:L))},ee=()=>({page:i,categoryId:x,selectedWord:f,detailReturnPage:m,importReturnCategoryId:S,selectedWordListDate:N,selectedPersonalCategoryKey:E,studyWordKeys:d}),F=()=>{const _=ee();O(A=>{var te,ue;const L=A[A.length-1];return L&&L.page===_.page&&L.categoryId===_.categoryId&&((te=L.selectedWord)==null?void 0:te.wordId)===((ue=_.selectedWord)==null?void 0:ue.wordId)&&L.selectedWordListDate===_.selectedWordListDate&&L.selectedPersonalCategoryKey===_.selectedPersonalCategoryKey?A:[...A,_]})},$=()=>{if(P.length===0){s("mine"),j(null),h(null),C(null),q(null),p(void 0);return}const _=P[P.length-1];O(A=>A.slice(0,-1)),s(_.page),j(_.categoryId),h(_.selectedWord),y(_.detailReturnPage),w(_.importReturnCategoryId),C(_.selectedWordListDate),q(_.selectedPersonalCategoryKey),p(_.studyWordKeys)},K=_=>{_===i&&_!=="categories"||(F(),_==="categories"&&j(null),s(_))},oe=_=>{F(),j(_)},ie=async _=>{try{const A=await ss.getWordsByCategoryTree(_),L=Array.from(new Set(A.map(te=>te.wordId)));if(L.length===0){window.alert("当前分类还没有可以学习的单词。");return}F(),c("free"),p(L),s("learning")}catch(A){console.error("获取分类学习单词失败：",A),window.alert("暂时无法加载分类单词，请稍后重试。")}},ge=(_,A)=>{F(),h(_),y(A),s("wordDetail")},Ce=_=>{F(),C(_),q(null),s("wordListDisplay")},de=_=>{F(),C(null),q(_),s("wordListDisplay")},Se=async()=>{try{const _=await Wl();c(_.todayCompleted?"free":"formal"),p(void 0),F(),s("learning")}catch(_){console.error("进入学习页面失败：",_),window.alert("暂时无法进入学习，请稍后重试。")}},J=(_,A)=>{F(),w(A||null),j(A||null),s("import")},D=_=>{window.alert(`${_.title}

${_.english}

${_.chinese}`)},X=_=>{M(A=>[_,...A]),$()},I=()=>{$()},k=()=>{$()};return v.useEffect(()=>{const _=L=>{const te=L.detail;te&&K(te)},A=()=>{$()};return window.addEventListener("qingxue:navigate",_),window.addEventListener("qingxue:back",A),()=>{window.removeEventListener("qingxue:navigate",_),window.removeEventListener("qingxue:back",A)}}),t.jsxs(lm,{activePage:i,onNavigate:K,showMobileNav:i==="home"||i==="notes"||i==="mine"||i==="categories"&&!x,children:[i==="home"&&t.jsx(Ay,{onNavigate:_=>{_==="import"?J():_==="learning"?Se():K(_)}}),i==="categories"&&(x?t.jsx(Hx,{categoryId:x,onBack:I,onImport:()=>J("categories",x)}):t.jsx(Nx,{onOpenCategory:oe,onStudyCategory:ie})),(i==="learning"||i==="wordDetail"&&m==="learning")&&t.jsx(kw,{mode:a,wordKeys:d,onBack:$,onViewWord:_=>ge(_,"learning")}),i==="mine"&&t.jsx(Ax,{}),i==="notes"&&t.jsx(a0,{notes:Y,onNavigate:K,onToggleFavorite:U,onOpenNote:D}),i==="notes-list"&&t.jsx(l0,{notes:Y,onNavigate:K,onOpenNote:D,onToggleFavorite:U}),i==="notes-favorites"&&t.jsx(c0,{notes:Y,onOpenNote:D,onToggleFavorite:U}),i==="note-create"&&t.jsx(f0,{onSave:X}),i==="devTools"&&t.jsx(xw,{}),i==="memoryManagement"&&t.jsx(Sw,{}),i==="importManagement"&&t.jsx(j1,{}),i==="csv"&&t.jsx(Uw,{onBack:$}),i==="dictionaryManagement"&&t.jsx(_1,{onOpenWordList:Ce,onOpenPersonalCategory:de}),i==="wordListDisplay"&&t.jsx(ow,{dateKey:N,categoryKey:E,onViewWord:_=>ge(_,"wordListDisplay")}),i==="import"&&t.jsx(Lx,{onBack:k,onLookup:Vp,onAddWord:m0,categoryId:S||void 0}),i==="library"&&t.jsx(yw,{onImport:()=>J()}),i==="wordDetail"&&f&&t.jsx("div",{className:"word-detail-overlay",children:t.jsx(_w,{word:f,onBack:$})})]})}Lg.createRoot(document.getElementById("root")).render(t.jsx(_g.StrictMode,{children:t.jsx(y0,{})}));
