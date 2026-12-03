var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function ie(){return g?!0:!(e.unstable_now()-x<re)}function S(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(S)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=S,ae=function(){se.postMessage(null)}}else ae=function(){_(S,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return S(e.type,t,e.props)}function oe(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function se(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ce=/\/+/g;function le(e,t){return typeof e==`object`&&e&&e.key!=null?se(``+e.key):t.toString(36)}function ue(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function de(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,de(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+le(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(ce,`$&/`)+`/`),de(o,r,i,``,function(e){return e})):o!=null&&(oe(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ce,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+le(a,u),c+=de(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+le(a,u++),c+=de(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return de(ue(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function C(e,t,n){if(e==null)return e;var r=[],i=0;return de(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var w=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,w)}catch(e){w(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function me(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:C,forEach:function(e,t,n){C(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return C(e,function(){t++}),t},toArray:function(e){return C(e,function(e){return e})||[]},only:function(e){if(!oe(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ie.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ie.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=oe,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=f();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=u(),n=f(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ie(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ae=Symbol.for(`react.element`),oe=Symbol.for(`react.transitional.element`),se=Symbol.for(`react.portal`),ce=Symbol.for(`react.fragment`),le=Symbol.for(`react.strict_mode`),ue=Symbol.for(`react.profiler`),de=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),w=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ce:return`Fragment`;case ue:return`Profiler`;case le:return`StrictMode`;case w:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case se:return`Portal`;case C:return e.displayName||`Context`;case de:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function Ae(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function D(e,t){Oe++,De[Oe]=e.current,e.current=t}var je=ke(null),Me=ke(null),Ne=ke(null),Pe=ke(null);function Fe(e,t){switch(D(Ne,t),D(Me,e),D(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ae(je),D(je,e)}function Ie(){Ae(je),Ae(Me),Ae(Ne)}function Le(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,D(Pe,e)),t=je.current;var n=dp(t,e.type);t!==n&&(D(Me,e),D(je,n))}function Re(e){Me.current===e&&(Ae(je),Ae(Me)),Pe.current===e&&(Ae(Pe),sh._currentValue=Ee)}var ze,Be;function Ve(e){if(ze===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ze=t&&t[1]||``,Be=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ze+e+Be}var He=!1;function Ue(e,t){if(!e||He)return``;He=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{He=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ve(n):``}function We(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve(`Lazy`);case 13:return e.child!==t&&t!==null?Ve(`Suspense Fallback`):Ve(`Suspense`);case 19:return Ve(`SuspenseList`);case 0:case 15:return Ue(e.type,!1);case 11:return Ue(e.type.render,!1);case 1:return Ue(e.type,!0);case 31:return Ve(`Activity`);case 30:return Ve(`ViewTransition`);default:return``}}function Ge(e){try{var t=``,n=null;do t+=We(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ke=Object.prototype.hasOwnProperty,qe=t.unstable_scheduleCallback,Je=t.unstable_cancelCallback,Ye=t.unstable_shouldYield,Xe=t.unstable_requestPaint,Ze=t.unstable_now,Qe=t.unstable_getCurrentPriorityLevel,$e=t.unstable_ImmediatePriority,et=t.unstable_UserBlockingPriority,tt=t.unstable_NormalPriority,nt=t.unstable_LowPriority,rt=t.unstable_IdlePriority,it=t.log,at=t.unstable_setDisableYieldValue,ot=null,O=null;function st(e){if(typeof it==`function`&&at(e),O&&typeof O.setStrictMode==`function`)try{O.setStrictMode(ot,e)}catch{}}var ct=Math.clz32?Math.clz32:dt,lt=Math.log,ut=Math.LN2;function dt(e){return e>>>=0,e===0?32:31-(lt(e)/ut|0)|0}var ft=256,pt=262144,mt=4194304;function ht(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function gt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ht(n))):i=ht(o):i=ht(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ht(n))):i=ht(o)):i=ht(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _t(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ct(n),i=1<<r;t|=e[r],n&=~i}return t}function yt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function bt(){var e=mt;return mt<<=1,!(mt&62914560)&&(mt=4194304),e}function xt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function St(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&wt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function wt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function k(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var At=Math.random().toString(36).slice(2),A=`__reactFiber$`+At,jt=`__reactProps$`+At,Mt=`__reactContainer$`+At,Nt=`__reactEvents$`+At,Pt=`__reactListeners$`+At,Ft=`__reactHandles$`+At,It=`__reactResources$`+At,Lt=`__reactMarker$`+At,Rt=`__reactLoad$`+At;function zt(e){delete e[A],delete e[jt],delete e[Pt],delete e[Ft]}function Bt(e){var t;if(t=e[A])return t;for(var n=e.parentNode;n;){if(t=n[Mt]||n[A]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[A])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Vt(e){if(e=e[A]||e[Mt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ht(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Ut(e){var t=e[It];return t||=e[It]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Wt(e){e[Lt]=!0}function j(e){e[Rt]=void 0}var Gt=new Set,Kt={};function qt(e,t){Jt(e,t),Jt(e+`Capture`,t)}function Jt(e,t){for(Kt[e]=t,e=0;e<t.length;e++)Gt.add(t[e])}var Yt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Xt={},Zt={};function Qt(e){return Ke.call(Zt,e)?!0:Ke.call(Xt,e)?!1:Yt.test(e)?Zt[e]=!0:(Xt[e]=!0,!1)}var M=!1;function $t(){var e=M;return M=!1,e}function en(e,t,n){if(Qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function N(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function tn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function nn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function rn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function an(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function on(e){if(!e._valueTracker){var t=rn(e)?`checked`:`value`;e._valueTracker=an(e,t,``+e[t])}}function sn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=rn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var cn=/[\n"\\]/g;function ln(e){return e.replace(cn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function un(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+nn(t)):e.value!==``+nn(t)&&(e.value=``+nn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):fn(e,nn(n)):o===`number`&&e.value==t?fn(e,nn(e.value)):fn(e,nn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+nn(s):e.removeAttribute(`name`)}function dn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){on(e);return}n=n==null?``:``+nn(n),t=t==null?n:``+nn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),on(e)}function fn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+nn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function mn(e,t,n){t!=null&&(t=``+nn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+nn(n)}function hn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=nn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),on(e)}function gn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function vn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||_n.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function yn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,M=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(vn(e,a,r),M=!0)}else for(var o in t)t.hasOwnProperty(o)&&vn(e,o,t[o])}function bn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var xn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Sn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cn(e){return Sn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function wn(){}var Tn=null;function En(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dn=null,On=null;function kn(e){var t=Vt(e);if(t&&(e=t.stateNode)){var n=e[jt]||null;switch(e=t.stateNode,t.type){case`input`:if(un(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ln(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[jt]||null;if(!a)throw Error(i(90));un(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&sn(r)}break;case`textarea`:mn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}}}var An=!1;function jn(e,t,n){if(An)return e(t,n);An=!0;try{return e(t)}finally{if(An=!1,(Dn!==null||On!==null)&&(zd(),Dn&&(t=Dn,e=On,On=Dn=null,kn(t),e)))for(t=0;t<e.length;t++)kn(e[t])}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[jt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Pn=!1;if(Nn)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Pn=!0}}),window.addEventListener(`test`,Fn,Fn),window.removeEventListener(`test`,Fn,Fn)}catch{Pn=!1}var In=null,Ln=null,Rn=null;function zn(){if(Rn)return Rn;var e,t=Ln,n=t.length,r,i=`value`in In?In.value:In.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Rn=i.slice(e,1<r?1-r:void 0)}function Bn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vn(){return!0}function Hn(){return!1}function Un(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Vn:Hn,this.isPropagationStopped=Hn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Vn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Vn)},persist:function(){},isPersistent:Vn}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gn=Un(Wn),Kn=S({},Wn,{view:0,detail:0}),qn=Un(Kn),Jn,Yn,Xn,Zn=S({},Kn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Xn&&(Xn&&e.type===`mousemove`?(Jn=e.screenX-Xn.screenX,Yn=e.screenY-Xn.screenY):Yn=Jn=0,Xn=e),Jn)},movementY:function(e){return`movementY`in e?e.movementY:Yn}}),Qn=Un(Zn),$n=Un(S({},Zn,{dataTransfer:0})),er=Un(S({},Kn,{relatedTarget:0})),tr=Un(S({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0})),nr=Un(S({},Wn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),rr=Un(S({},Wn,{data:0})),ir={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ar={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},or={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function sr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=or[e])?!!t[e]:!1}function cr(){return sr}var lr=Un(S({},Kn,{key:function(e){if(e.key){var t=ir[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Bn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ar[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cr,charCode:function(e){return e.type===`keypress`?Bn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Bn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ur=Un(S({},Zn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),dr=Un(S({},Wn,{submitter:0})),fr=Un(S({},Kn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cr})),pr=Un(S({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0})),mr=Un(S({},Zn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),hr=Un(S({},Wn,{newState:0,oldState:0,source:0})),gr=[9,13,27,32],_r=Nn&&`CompositionEvent`in window,vr=null;Nn&&`documentMode`in document&&(vr=document.documentMode);var yr=Nn&&`TextEvent`in window&&!vr,br=Nn&&(!_r||vr&&8<vr&&11>=vr),xr=` `,Sr=!1;function Cr(e,t){switch(e){case`keyup`:return gr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function wr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Tr=!1;function Er(e,t){switch(e){case`compositionend`:return wr(t);case`keypress`:return t.which===32?(Sr=!0,xr):null;case`textInput`:return e=t.data,e===xr&&Sr?null:e;default:return null}}function Dr(e,t){if(Tr)return e===`compositionend`||!_r&&Cr(e,t)?(e=zn(),Rn=Ln=In=null,Tr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return br&&t.locale!==`ko`?null:t.data;default:return null}}var Or={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Or[e.type]:t===`textarea`}function Ar(e,t,n,r){Dn?On?On.push(r):On=[r]:Dn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Gn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var jr=null,Mr=null;function Nr(e){Vf(e,0)}function Pr(e){if(sn(Ht(e)))return e}function Fr(e,t){if(e===`change`)return t}var Ir=!1;if(Nn){var Lr;if(Nn){var Rr=`oninput`in document;if(!Rr){var zr=document.createElement(`div`);zr.setAttribute(`oninput`,`return;`),Rr=typeof zr.oninput==`function`}Lr=Rr}else Lr=!1;Ir=Lr&&(!document.documentMode||9<document.documentMode)}function Br(){jr&&(jr.detachEvent(`onpropertychange`,Vr),Mr=jr=null)}function Vr(e){if(e.propertyName===`value`&&Pr(Mr)){var t=[];Ar(t,Mr,e,En(e)),jn(Nr,t)}}function Hr(e,t,n){e===`focusin`?(Br(),jr=t,Mr=n,jr.attachEvent(`onpropertychange`,Vr)):e===`focusout`&&Br()}function Ur(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Pr(Mr)}function Wr(e,t){if(e===`click`)return Pr(t)}function Gr(e,t){if(e===`input`||e===`change`)return Pr(t)}function Kr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var qr=typeof Object.is==`function`?Object.is:Kr;function Jr(e,t){if(qr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ke.call(t,i)||!qr(e[i],t[i]))return!1}return!0}function Yr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Xr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zr(e,t){var n=Xr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Xr(n)}}function Qr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $r(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Yr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Yr(e.document)}return t}function ei(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ti=Nn&&`documentMode`in document&&11>=document.documentMode,ni=null,ri=null,ii=null,ai=!1;function oi(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ai||ni==null||ni!==Yr(r)||(r=ni,`selectionStart`in r&&ei(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ii&&Jr(ii,r)||(ii=r,r=Jf(ri,`onSelect`),0<r.length&&(t=new Gn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ni)))}function si(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ci={animationend:si(`Animation`,`AnimationEnd`),animationiteration:si(`Animation`,`AnimationIteration`),animationstart:si(`Animation`,`AnimationStart`),transitionrun:si(`Transition`,`TransitionRun`),transitionstart:si(`Transition`,`TransitionStart`),transitioncancel:si(`Transition`,`TransitionCancel`),transitionend:si(`Transition`,`TransitionEnd`)},li={},ui={};Nn&&(ui=document.createElement(`div`).style,`AnimationEvent`in window||(delete ci.animationend.animation,delete ci.animationiteration.animation,delete ci.animationstart.animation),`TransitionEvent`in window||delete ci.transitionend.transition);function di(e){if(li[e])return li[e];if(!ci[e])return e;var t=ci[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ui)return li[e]=t[n];return e}var fi=di(`animationend`),pi=di(`animationiteration`),mi=di(`animationstart`),hi=di(`transitionrun`),gi=di(`transitionstart`),_i=di(`transitioncancel`),vi=di(`transitionend`),yi=new Map,bi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);bi.push(`scrollEnd`);function xi(e,t){yi.set(e,t),qt(t,[e])}var Si=0;function Ci(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Si++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function wi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ti(e,t){return e=wi(e),t=wi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ei=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Di=[],Oi=0,ki=0;function Ai(){for(var e=Oi,t=ki=Oi=0;t<e;){var n=Di[t];Di[t++]=null;var r=Di[t];Di[t++]=null;var i=Di[t];Di[t++]=null;var a=Di[t];if(Di[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Pi(n,i,a)}}function ji(e,t,n,r){Di[Oi++]=e,Di[Oi++]=t,Di[Oi++]=n,Di[Oi++]=r,ki|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Mi(e,t,n,r){return ji(e,t,n,r),Fi(e)}function Ni(e,t){return ji(e,null,null,t),Fi(e)}function Pi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ct(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Fi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ii={};function Li(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ri(e,t,n,r){return new Li(e,t,n,r)}function zi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bi(e,t){var n=e.alternate;return n===null?(n=Ri(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Vi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Hi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)zi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,je.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=Ri(31,n,t,a),e.elementType=ge,e.lanes=o,e;case ce:return Ui(n.children,a,o,t);case le:s=8,a|=24;break;case ue:return e=Ri(12,n,t,a|2),e.elementType=ue,e.lanes=o,e;case w:return e=Ri(13,n,t,a),e.elementType=w,e.lanes=o,e;case pe:return e=Ri(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=Ri(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case C:s=10;break e;case de:s=9;break e;case fe:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ri(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ui(e,t,n,r){return e=Ri(7,e,r,t),e.lanes=n,e}function Wi(e,t,n){return e=Ri(6,e,null,t),e.lanes=n,e}function Gi(e){var t=Ri(18,null,null,0);return t.stateNode=e,t}function Ki(e,t,n){return t=Ri(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qi=new WeakMap;function Ji(e,t){if(typeof e==`object`&&e){var n=qi.get(e);return n===void 0?(t={value:e,source:t,stack:Ge(t)},qi.set(e,t),t):n}return{value:e,source:t,stack:Ge(t)}}var Yi=[],Xi=0,Zi=null,Qi=0,$i=[],ea=0,ta=null,na=1,ra=``;function ia(e,t){Yi[Xi++]=Qi,Yi[Xi++]=Zi,Zi=e,Qi=t}function aa(e,t,n){$i[ea++]=na,$i[ea++]=ra,$i[ea++]=ta,ta=e;var r=na;e=ra;var i=32-ct(r)-1;r&=~(1<<i),n+=1;var a=32-ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,na=1<<32-ct(t)+i|n<<i|r,ra=a+e}else na=1<<a|n<<i|r,ra=e}function oa(e){e.return!==null&&(ia(e,1),aa(e,1,0))}function sa(e){for(;e===Zi;)Zi=Yi[--Xi],Yi[Xi]=null,Qi=Yi[--Xi],Yi[Xi]=null;for(;e===ta;)ta=$i[--ea],$i[ea]=null,ra=$i[--ea],$i[ea]=null,na=$i[--ea],$i[ea]=null}function ca(e,t){$i[ea++]=na,$i[ea++]=ra,$i[ea++]=ta,na=t.id,ra=t.overflow,ta=e}var la=null,P=null,F=!1,ua=null,da=!1,fa=Error(i(519));function pa(e){throw ya(Ji(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),fa}function ma(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[A]=e,t[jt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),dn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),hn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=wn),t=!0):t=!1,t||pa(e,!0)}function ha(e){for(la=e.return;la;)switch(la.tag){case 5:case 31:case 13:da=!1;return;case 27:case 3:da=!0;return;default:la=la.return}}function ga(e){if(e!==la)return!1;if(!F)return ha(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&P&&pa(e),ha(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=dm(e)}else t===27?(t=P,Sp(e.type)?(e=um,um=null,P=e):P=t):P=la?lm(e.stateNode.nextSibling):null;return!0}function _a(){P=la=null,F=!1}function va(){var e=ua;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ua=null),e}function ya(e){ua===null?ua=[e]:ua.push(e)}var ba=ke(null),xa=null,Sa=null;function Ca(e,t,n){D(ba,t._currentValue),t._currentValue=n}function wa(e){e._currentValue=ba.current,Ae(ba)}function Ta(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ea(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ta(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ta(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Ta(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Da(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;qr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Pe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Ea(t,e,n,r),t.flags|=262144,e!==null}function Oa(e){for(e=e.firstContext;e!==null;){if(!qr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ka(e){xa=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Aa(e){return Ma(xa,e)}function ja(e,t){return xa===null&&ka(e),Ma(e,t)}function Ma(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Sa===null){if(e===null)throw Error(i(308));Sa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Sa=Sa.next=t;return n}var Na=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Pa=t.unstable_scheduleCallback,Fa=t.unstable_NormalPriority,Ia={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function La(){return{controller:new Na,data:new Map,refCount:0}}function Ra(e){e.refCount--,e.refCount===0&&Pa(Fa,function(){e.controller.abort()})}function za(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ba=null;function Va(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ha=null,Ua=0,Wa=0,Ga=null;function Ka(e,t){if(Ha===null){var n=Ha=[];Ua=0,Wa=Pf(),Ga={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ua++,t.then(qa,qa),t}function qa(){if(--Ua===0&&(Ba=null,Ha!==null)){Ga!==null&&(Ga.status=`fulfilled`);var e=Ha;Ha=null,Wa=0,Ga=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ja(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ya=T.S;T.S=function(e,t){if(gd=Ze(),typeof t==`object`&&t&&typeof t.then==`function`&&Ka(e,t),Ba!==null)for(var n=bf;n!==null;)za(n,Ba),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)za(r,n),r=r.next;if(Wa!==0){r=Ba,r===null&&(r=Ba=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ya!==null&&Ya(e,t)};var Xa=ke(null);function Za(){var e=Xa.current;return e===null?G.pooledCache:e}function Qa(e,t){t===null?D(Xa,Xa.current):D(Xa,t.pool)}function $a(){var e=Za();return e===null?null:{parent:Ia._currentValue,pool:e}}var eo=Error(i(460)),to=Error(i(474)),no=Error(i(542)),ro={then:function(){}};function io(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ao(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(wn,wn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,lo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(wn,wn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,lo(e),e}throw so=t,eo}}function oo(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(so=e,eo):e}}var so=null;function co(){if(so===null)throw Error(i(459));var e=so;return so=null,e}function lo(e){if(e===eo||e===no)throw Error(i(483))}var uo=null,fo=0;function po(e){var t=fo;return fo+=1,uo===null&&(uo=[]),ao(uo,e,t)}function mo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ho(e,t){throw t.$$typeof===ae?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function go(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Bi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Wi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ce?(e=d(e,t,n.props.children,r,n.key),mo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&oo(i)===t.type)?(t=a(t,n.props),mo(t,n),t.return=e,t):(t=Hi(n.type,n.key,n.props,null,e.mode,r),mo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ki(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ui(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Wi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case oe:return n=Hi(t.type,t.key,t.props,null,e.mode,n),mo(n,t),n.return=e,n;case se:return t=Ki(t,e.mode,n),t.return=e,t;case he:return t=oo(t),f(e,t,n)}if(Te(t)||Se(t))return t=Ui(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,po(t),n);if(t.$$typeof===C)return f(e,ja(e,t),n);ho(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case oe:return n.key===i?l(e,t,n,r):null;case se:return n.key===i?u(e,t,n,r):null;case he:return n=oo(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,po(n),r);if(n.$$typeof===C)return p(e,t,ja(e,n),r);ho(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case oe:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case se:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=oo(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,po(r),i);if(r.$$typeof===C)return m(e,t,n,ja(t,r),i);ho(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&ia(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&ia(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&ia(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),F&&ia(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&ia(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),F&&ia(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ce&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case oe:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ce){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),mo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&oo(l)===r.type){n(e,r.sibling),c=a(r,o.props),mo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ce?(c=Ui(o.props.children,e.mode,c,o.key),mo(c,o),c.return=e,e=c):(c=Hi(o.type,o.key,o.props,null,e.mode,c),mo(c,o),c.return=e,e=c)}return s(e);case se:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ki(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=oo(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(l=Se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,po(o),c);if(o.$$typeof===C)return _(e,r,ja(e,o),c);ho(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Wi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{fo=0;var i=_(e,t,n,r);return uo=null,i}catch(t){if(t===eo||t===no)throw t;var a=Ri(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var _o=go(!0),vo=go(!1),yo=!1;function bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function So(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Fi(e),Pi(e,null,n),t}return ji(e,r,t,n),Fi(e)}function wo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,k(e,n)}}function To(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Eo=!1;function Do(){if(Eo){var e=Ga;if(e!==null)throw e}}function Oo(e,t,n,r){Eo=!1;var i=e.updateQueue;yo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Wa&&(Eo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=S({},d,f);break e;case 2:yo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function ko(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Ao(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ko(n[e],t)}var jo=ke(null),Mo=ke(0);function No(e,t){e=od,D(Mo,e),D(jo,t),od=e|t.baseLanes}function Po(){D(Mo,od),D(jo,jo.current)}function Fo(){od=Mo.current,Ae(jo),Ae(Mo)}var Io=ke(null),Lo=null;function Ro(e){var t=e.alternate;D(Uo,Uo.current&1),D(Io,e),Lo===null&&(t===null||jo.current!==null||t.memoizedState!==null)&&(Lo=e)}function zo(e){D(Uo,Uo.current),D(Io,e),Lo===null&&(Lo=e)}function Bo(e){e.tag===22?(D(Uo,Uo.current),D(Io,e),Lo===null&&(Lo=e)):Vo()}function Vo(){D(Uo,Uo.current),D(Io,Io.current)}function Ho(e){Ae(Io),Lo===e&&(Lo=null),Ae(Uo)}var Uo=ke(0);function Wo(e,t){D(Io,Io.current),D(Uo,t)}function Go(e){Ae(Uo),Ae(Io),Lo===e&&(Lo=null)}function Ko(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var qo=0,I=null,L=null,Jo=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(i(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!qr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return qo=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){T.H=vc;var t=L!==null&&L.next!==null;if(qo=0,Jo=L=I=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||B||(e=e.dependencies,e!==null&&Oa(e)&&(B=!0))}function as(e,t,n,r){I=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,Jo=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=xc,o=t(n,r)}while(Xo);return o}function os(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}qo=0,Jo=L=I=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jo===null?I.memoizedState=Jo=e:Jo=Jo.next=e,Jo}function z(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=Jo===null?I.memoizedState:Jo.next;if(t!==null)Jo=t,L=e;else{if(e===null)throw I.alternate===null?Error(i(467)):Error(i(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},Jo===null?I.memoizedState=Jo=e:Jo=Jo.next=e}return Jo}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=ao(es,e,t),t=I,(Jo===null?t.memoizedState:Jo.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===be)return;if(e.$$typeof===C)return Aa(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),L,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(qo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Wa&&(d=!0);else if((qo&p)===p){u=u.next,p===Wa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,sd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!qr(o,e.memoizedState)&&(B=!0,d&&(n=Ga,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);qr(o,t.memoizedState)||(B=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=I,a=z(),o=F;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!qr((L||a).memoizedState,n);if(s&&(a.memoizedState=n,B=!0),a=a.queue,Ws(Ss.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Jo!==null&&!!(Jo.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||qo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=ds(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!qr(e,n)}catch{return!0}}function ws(e){var t=Ni(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){st(!0);try{n()}finally{st(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,L,typeof r==`function`?r:hs)}function Ds(e,t,n,r,a){if(hc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Os(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(F){var n=G.formState;if(n!==null){e:{var r=I;if(F){if(P){t:{for(var i=P,a=da;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=lm(i.nextSibling),r=i.data===`F!`;break e}}pa(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,I,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,I,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),L,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===eo?no:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=L;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=I.updateQueue,t===null&&(t=ds(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();I.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&ns(r,L.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(I.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=ds(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||qo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),I.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return qr(n,t)?n:jo.current===null?!(qo&106)||qo&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),I.lanes|=e,sd|=e,t):(e=ec(e,n,r),qr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,mc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ja(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(i(476));nc(e,ac(e).queue,t,Ee,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Aa(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=So(n);var r=Co(t,e,n);r!==null&&(Pd(r,t,n),wo(r,t,n)),t={cache:La()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Mi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,qr(s,o))return ji(e,t,i,0),G===null&&Ai(),!1}catch{}if(n=Mi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(i(479))}else t=Mi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===I||t!==null&&t===I}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,k(e,n)}}var vc={readContext:Aa,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Aa,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Aa,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){st(!0);try{n(t)}finally{st(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,I,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,a=us();if(F){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||bs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Us(Ss.bind(null,r,o,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(F){var n=ra,r=na;n=(r&~(1<<32-ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,I)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Aa,use:ps,useCallback:Qs,useContext:Aa,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),L.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),L,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Aa,use:ps,useCallback:Qs,useContext:Aa,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return L===null?ec(n,e,t):tc(n,L.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,L,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=So(r);i.payload=t,n!=null&&(i.callback=n),t=Co(e,i,r),t!==null&&(Pd(t,e,r),wo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=So(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Co(e,i,r),t!==null&&(Pd(t,e,r),wo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=So(n);r.tag=2,t!=null&&(r.callback=t),t=Co(e,r,n),t!==null&&(Pd(t,e,n),wo(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Jr(n,r)||!Jr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){Ei(e)}function Oc(e){console.error(e)}function kc(e){Ei(e)}function Ac(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=So(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=So(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Da(t,n,a,!0),n=Io.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Lo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===ro?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===ro?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(F)return t=Io.current,t===null?(r!==fa&&(t=Error(i(423),{cause:r}),ya(Ji(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ji(r,n),a=Mc(e.stateNode,r,a),To(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==fa&&(e=Error(i(422),{cause:r}),ya(Ji(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ji(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Ji(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Mc(n.stateNode,r,e),To(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Nc(a),Pc(a,e,n,r),To(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(i(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?vo(t,null,n,r):_o(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ka(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(F&&s&&oa(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!zi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Hi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Jr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Bi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Jr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qa(t,a===null?null:a.cachePool),a===null?Po():No(t,a),Bo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Qa(t,null),Po(),Vo()):(Qa(t,a.cachePool),No(t,a),Vo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Za();return a=a===null?null:{parent:Ia._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Qa(t,null),Po(),Bo(t),e!==null&&Da(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return _o(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Ho(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(zo(t),(e=P)?(e=am(e,da),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ta===null?null:{id:na,overflow:ra},retryLane:536870912,hydrationErrors:null},n=Gi(e),n.return=t,t.child=n,la=t,P=null)):e=null,e===null)throw pa(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(zo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(B||Da(e,t,n,!1),a=(n&e.childLanes)!==0,B||a){if(jo.current===null){if(r=G,r!==null&&(s=Tt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ni(e,s),Pd(r,e,s),Ic;Kd()}t=Gc(e,t,n)}else e=o.treeContext,P=lm(s.nextSibling),la=t,F=!0,ua=null,da=!1,e!==null&&ca(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Bi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ka(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(F&&r&&oa(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ka(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(F&&r&&oa(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ka(t),t.stateNode===null){var a=Ii,o=n.contextType;typeof o==`object`&&o&&(a=Aa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},bo(t),o=n.contextType,a.context=typeof o==`object`&&o?Aa(o):Ii,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),Oo(t,r,a,i),Do(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ii,typeof u==`object`&&u&&(o=Aa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),yo=!1;var f=t.memoizedState;a.state=f,Oo(t,r,a,i),Do(),l=t.memoizedState,s||f!==l||yo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=yo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,xo(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ii,typeof l==`object`&&l&&(c=Aa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),yo=!1,f=t.memoizedState,a.state=f,Oo(t,r,a,i),Do();var p=t.memoizedState;o!==d||f!==p||yo||e!==null&&e.dependencies!==null&&Oa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=yo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Oa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=_o(t,e.child,null,i),t.child=_o(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return _a(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:$a()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Uo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(i?Ro(t):Vo(),(e=P)?(e=am(e,da),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ta===null?null:{id:na,overflow:ra},retryLane:536870912,hydrationErrors:null},n=Gi(e),n.return=t,t.child=n,la=t,P=null)):e=null,e===null)throw pa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Vo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Ui(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Ro(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Vo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Bi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ui(i,a,n,null),i.flags|=2):i=Bi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=$a():(s=Ia._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Ro(t),n=e.child,e=n.sibling,n=Bi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Ri(22,e,null,t),e.lanes=0,e}function il(e,t,n){return _o(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Ro(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Vo(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Ui(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,_o(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(Vo(),t.child=e.child,t.flags|=128,null);if(Ro(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ya({value:a,source:null,stack:null})),il(e,t,c)}if(B||Da(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(jo.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=Tt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ni(e,a),Pd(r,e,a),Ic;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,P=lm(o.nextSibling),la=t,F=!0,ua=null,da=!1,e!==null&&ca(t,e),t=nl(t,a.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ta(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ko(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Uo.current;if(t.flags&128)return Wo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Wo(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=F?Qi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ko(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ca(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Da(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Bi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Oa(e)))}function ml(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Ca(t,Ia,e.memoizedState.cache),_a();break;case 27:case 5:Le(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Ca(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,zo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ro(t),t.flags|=128,null;r=Da(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Ro(t),e=fl(e,t,n),e===null?null:e.sibling)}Ro(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Da(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Wo(t,Uo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ca(t,Ia,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,F&&t.flags&1048576&&aa(t,Qi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=oo(t.elementType),t.type=e,typeof e==`function`)zi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===fe){t.tag=11,t=Rc(null,t,e,r,n);break e}if(a===me){t.tag=14,t=zc(null,t,e,r,n);break e}if(a===C){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ec(r,t.pendingProps),Xc(e,t,r,a,n);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,xo(e,t),Oo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ca(t,Ia,r),r!==o.cache&&Ea(t,[Ia],n,!0),Do(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==a){a=Ji(Error(i(424)),t),ya(a),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,P=lm(e.firstChild),la=t,F=!0,ua=null,da=!0,n=vo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(_a(),r===a){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(t.stateNode=fp(t.type,t.pendingProps,Ne.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Le(t),e===null&&F&&(r=t.stateNode=hm(t.type,t.pendingProps,Ne.current),la=t,da=!0,a=P,Sp(t.type)?(um=a,P=lm(r.firstChild)):P=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((a=r=P)&&(r=rm(r,t.type,t.pendingProps,da),r===null?a=!1:(t.stateNode=r,la=t,P=lm(r.firstChild),da=!1,a=!0)),a||pa(t)),Le(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=rs(e,t,os,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&(n=im(n,t.pendingProps,da),n===null?e=!1:(t.stateNode=n,la=t,P=null,e=!0)),e||pa(t)),null;case 13:return tl(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=_o(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ka(t),a=Aa(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ka(t),r=Aa(Ia),e===null?(a=Za(),a===null&&(a=G,o=La(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},bo(t),Ca(t,Ia,a)):((e.lanes&n)!==0&&(xo(e,t),Oo(t,null,null,n),Do()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ca(t,Ia,r),r!==a.cache&&Ea(t,[Ia],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ca(t,Ia,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:F&&oa(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw so=ro,to}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw so=ro,to}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:bt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!F)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(sa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),wa(Ia),Ie(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ga(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,va())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Re(t),n=Ne.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=je.current,ga(t)?ma(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Re(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=je.current,ga(t))ma(t,o);else{var s=lp(Ne.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[A]=t,o[jt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ne.current,ga(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=la,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[A]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||pa(t,!0)}else e=lp(e).createTextNode(r),e[A]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ga(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[A]=t}else _a(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=va(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ho(t),t):(Ho(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ga(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[A]=t}else _a(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=va(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ho(t),t):(Ho(t),null)}return Ho(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Ie(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return wa(t.type),V(t),null;case 19:if(Go(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ko(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Vi(n,e),n=n.sibling;return Wo(t,Uo.current&1|2),F&&ia(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ze()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ko(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!F)return V(t),null}else 2*Ze()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ze(),e.sibling=null,o=Uo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||F?Wo(t,o):(n=o,D(Io,t),D(Uo,n),Lo===null&&(Lo=t)),F&&ia(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Ho(t),Fo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ae(Xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),wa(Ia),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(sa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return wa(Ia),Ie(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Re(t),null;case 31:if(t.memoizedState!==null){if(Ho(t),t.alternate===null)throw Error(i(340));_a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ho(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));_a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Go(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ie(),null;case 10:return wa(t.type),null;case 22:case 23:return Ho(t),Fo(),e!==null&&Ae(Xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return wa(Ia),null;default:return null}}function Cl(e,t){switch(sa(t),t.tag){case 3:wa(Ia),Ie();break;case 26:case 27:case 5:Re(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&Ho(t);break;case 13:Ho(t);break;case 19:Go(t);break;case 10:wa(t.type);break;case 22:case 23:Ho(t),Fo(),e!==null&&Ae(Xa);break;case 24:wa(Ia)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ao(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ci(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[jt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wn)),Al(e,r),M=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),M=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[A]=e,t[jt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ti(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ci(r,n),a=Ti(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ti(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ci(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Ti(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ci(t,e.stateNode);t=Ti(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ci(n,r),a=Ti(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=$r(e),ei(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Ec(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ci(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ti(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Ao(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,M=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&zt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(O&&typeof O.onCommitFiberUnmount==`function`)try{O.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),M=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),M=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Lt]||r[A]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[A]=e,Wt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[A]=e,Wt(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{gn(t,``),M=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,M=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(M=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),M=!1;break;case 4:a=cu,cu=su,r=$t(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,M&&pu&&(mu=!0),M=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ze()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=$t(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Ti(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&M&&(e.flags|=4),pu=o,M=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(gn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ci(a,o),o=Ci(n.memoizedProps,o);var s=Ti(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ko(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ra(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ra(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ra(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ra(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Aa(Ia),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Aa(Ia).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:T.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(q&536870912)||F){var e=pt;pt<<=1,!(pt&3932160)&&(pt=262144),ud=e}else ud=536870912}return e=Io.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ci(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),St(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_t(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Ze(),10<a)){if(Rd(r,t,ud,!rd),gt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ze():(a&4194048)===a?gd-Ze():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!qr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=vt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&wt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,Sa=xa=null,ls(e),uo=null,fo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Bi(e.current,null),q=t,J=0,nd=null,rd=!1,id=_t(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=vt(e,t),Ai(),n}function Hd(e,t){I=null,T.H=vc,t===eo||t===no?(t=co(),J=3):t===to?(t=co(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Ji(t,e.current)))}function Ud(){var e=Io.current;return e===null?!0:(q&4194048)===q?Lo===null:(q&62914560)===q||q&536870912?e===Lo:!1}function Wd(){var e=T.H;return T.H=vc,e===null?vc:e}function Gd(){var e=T.A;return T.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Io.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Io.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Sa=xa=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Ai()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=Ze()+500,Vd(e,t)):id=_t(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(io(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:io(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Sa=xa=null,T.H=r,T.A=a,W=n,K===null?(G=null,q=0,Ai(),Y):0}function Xd(){for(;K!==null&&!Ye();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===la&&(F?(ha(r),r.tag===5&&r.stateNode!=null&&(P=r.stateNode)):(ha(r),F=!0));default:Cl(n,t),t=K=Vi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){Sa=xa=null,ls(t),uo=null,fo=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Ji(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Ji(n,e.current)),K=null;return}t.flags&32768?(F||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Io.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ki,Ct(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Va(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(tt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=$r(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Qr(s.ownerDocument.documentElement,s)){if(c!==null&&ei(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Zr(s,h),v=Zr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Xe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,O&&typeof O.onCommitFiberRoot==`function`)try{O.onCommitFiberRoot(ot,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ra(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),O&&typeof O.onPostCommitFiberRoot==`function`)try{O.onPostCommitFiberRoot(ot,o)}catch{}return!0}finally{E.p=a,T.T=r,uf(e,t)}}function pf(e,t,n){t=Ji(n,t),t=Mc(e.stateNode,t,2),e=Co(e,t,2),e!==null&&(St(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Ji(n,e),n=Nc(2),r=Co(t,n,2),r!==null&&(Pc(n,r,t,e),St(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ze()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=bt()),e=Ni(e,t),e!==null&&(St(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return qe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ct(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=gt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||_t(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=gt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_t(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Je(r),Dt(n)){case 2:case 8:n=et;break;case 32:n=tt;break;case 268435456:n=rt;break;default:n=tt}return r=jf.bind(null,e),n=qe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=gt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?qe($e,Of):kf()})}function Pf(){if(Tf===0){var e=Wa;e===0&&(e=ft,ft<<=1,!(ft&261888)&&(ft=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Cn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[jt]||null).action),o=r.submitter;o&&(t=(t=o[jt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Gn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<bi.length;Lf++){var Rf=bi[Lf];xi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}xi(fi,`onAnimationEnd`),xi(pi,`onAnimationIteration`),xi(mi,`onAnimationStart`),xi(`dblclick`,`onDoubleClick`),xi(`focusin`,`onFocus`),xi(`focusout`,`onBlur`),xi(hi,`onTransitionRun`),xi(gi,`onTransitionStart`),xi(_i,`onTransitionCancel`),xi(vi,`onTransitionEnd`),Jt(`onMouseEnter`,[`mouseout`,`mouseover`]),Jt(`onMouseLeave`,[`mouseout`,`mouseover`]),Jt(`onPointerEnter`,[`pointerout`,`pointerover`]),Jt(`onPointerLeave`,[`pointerout`,`pointerover`]),qt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),qt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),qt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),qt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),qt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),qt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ei(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ei(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Nt];n===void 0&&(n=t[Nt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Gt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Pn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Bt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}jn(function(){var r=a,i=En(n),s=[];e:{var c=yi.get(e);if(c!==void 0){var l=Gn,u=e;switch(e){case`keypress`:if(Bn(n)===0)break e;case`keydown`:case`keyup`:l=lr;break;case`focusin`:u=`focus`,l=er;break;case`focusout`:u=`blur`,l=er;break;case`beforeblur`:case`afterblur`:l=er;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Qn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=$n;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=fr;break;case fi:case pi:case mi:l=tr;break;case vi:l=pr;break;case`scroll`:case`scrollend`:l=qn;break;case`wheel`:l=mr;break;case`copy`:case`cut`:case`paste`:l=nr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ur;break;case`submit`:l=dr;break;case`toggle`:case`beforetoggle`:l=hr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Mn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Tn&&(u=n.relatedTarget||n.fromElement)&&(Bt(u)||u[Mt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Bt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Qn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ur,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ht(c),h=l==null?u:Ht(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Bt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ie(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Ht(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Fr;else if(kr(c)){if(Ir)_=Gr;else{_=Ur;var v=Hr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&bn(r.elementType)&&(_=Fr):_=Wr;if(_&&=_(e,r)){Ar(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Ht(r):window,e){case`focusin`:(kr(v)||v.contentEditable===`true`)&&(ni=v,ri=r,ii=null);break;case`focusout`:ii=ri=ni=null;break;case`mousedown`:ai=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ai=!1,oi(s,n,i);break;case`selectionchange`:if(ti)break;case`keydown`:case`keyup`:oi(s,n,i)}var y;if(_r)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Tr?Cr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(br&&n.locale!==`ko`&&(Tr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Tr&&(y=zn()):(In=i,Ln=`value`in In?In.value:In.textContent,Tr=!0)),v=Jf(r,b),0<v.length&&(b=new rr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=wr(n),y!==null&&(b.data=y)))),(y=yr?Er(e,n):Dr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new rr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Mn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Mn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Mn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Mn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&gn(e,``+r);else return;break;case`className`:N(e,`class`,r);break;case`tabIndex`:N(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:N(e,n,r);break;case`style`:yn(e,r,o);return;case`data`:if(t!==`object`){N(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=wn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Cn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),en(e,`popover`,r);break;case`xlinkActuate`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:en(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=xn.get(n)||n,en(e,n,r);else return}M=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:yn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)gn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=wn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Kt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[jt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}M=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):en(e,n,r)}return}M=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}dn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&pn(e,!!r,n,!0):pn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}hn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(bn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(M=!0),o=m;break;case`name`:m!==f&&(M=!0),a=m;break;case`checked`:m!==f&&(M=!0),u=m;break;case`defaultChecked`:m!==f&&(M=!0),d=m;break;case`value`:m!==f&&(M=!0),s=m;break;case`defaultValue`:m!==f&&(M=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}un(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(M=!0),p=o;break;case`defaultValue`:o!==l&&(M=!0),c=o;break;case`multiple`:o!==l&&(M=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?pn(e,!!n,n?[]:``,!1):pn(e,!!n,t,!0)):pn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(M=!0),p=a;break;case`defaultValue`:a!==o&&(M=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}mn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(M=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(bn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[A]=r,n[jt]=t,np(n,e,t),Wt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Lt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Bt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ie(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ie(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),zt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Lt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===wn&&(e.onclick=null),zt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);zt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Vt(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=ln(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Wt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+ln(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ln(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ln(n.imageSizes)+`"]`)):i+=`[href="`+ln(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Rt]=!0,o.onload=o.onerror=function(){j(o)}),Wt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ln(r)+`"][href="`+ln(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Wt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Ut(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Wt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Ut(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Wt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Ut(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Wt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ne.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Ut(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Ut(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Ut(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+ln(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Rt]){r.loading=1;return}}else t=e.createElement(`link`),t[Rt]=!0,t.onload=t.onerror=j.bind(null,t),np(t,`link`,n),Wt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+ln(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ln(n.href)+`"]`);if(r)return t.instance=r,Wt(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Wt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Wt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Wt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Wt(a),a):(r=n,(a=vm.get(o))&&(r=S({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Wt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Lt]||a[A]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Wt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Wt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:C,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xt(0),this.hiddenUpdates=xt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ri(3,null,null,t),e.current=a,a.stateNode=e,t=La(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},bo(a),e}function uh(e){return e?(e=Ii,e):Ii}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=So(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Co(e,r,t),n!==null&&(Pd(n,e,t),wo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ni(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Ni(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Vt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ht(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ct(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ze()+500,Df(0,!1))}}break;case 31:case 13:s=Ni(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=En(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Bt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Qe()){case $e:return 2;case et:return 8;case tt:case nt:return 32;case rt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Vt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Bt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Tn=r,n.target.dispatchEvent(r),Tn=null}else return t=Vt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Vt(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[jt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[jt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Mt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ot=Jh.inject(qh),O=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Dc,s=Oc,c=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Mt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()}))(),_=`modulepreload`,v=function(e){return`/e-Sports_Manual/`+e},y={},b={},ee=function(e){return e.pathname.endsWith(`.css`)},te=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ne=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=v(t,n);let r=s(t),i=ee(r);return te(y,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?b[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete b[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(b[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},re=`true`,x=`false`,ie=re===`true`,S=x===`true`;function ae(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,ie||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await ne(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/e-Sports_Manual/sw.js`,{scope:`/e-Sports_Manual/`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!S){if(ie)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`/e-Sports_Manual/sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var oe=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),se=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),ce=e=>{let t=se(e);return t.charAt(0).toUpperCase()+t.slice(1)},le=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),ue=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},de={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},C=c(f()),fe=(0,C.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,C.createElement)(`svg`,{ref:c,...de,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:le(`lucide`,i),...!a&&!ue(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,C.createElement)(e,t)),...Array.isArray(a)?a:[a]])),w=(e,t)=>{let n=(0,C.forwardRef)(({className:n,...r},i)=>(0,C.createElement)(fe,{ref:i,iconNode:t,className:le(`lucide-${oe(ce(e))}`,`lucide-${e}`,n),...r}));return n.displayName=ce(e),n},pe=w(`book-open`,[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,key:`ruj8y`}]]),me=w(`calendar`,[[`path`,{d:`M8 2v4`,key:`1cmpym`}],[`path`,{d:`M16 2v4`,key:`4m81vk`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`4`,rx:`2`,key:`1hopcy`}],[`path`,{d:`M3 10h18`,key:`8toen8`}]]),he=w(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),ge=w(`circle-alert`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]]),_e=w(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),ve=w(`circle-plus`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M8 12h8`,key:`1wcyev`}],[`path`,{d:`M12 8v8`,key:`napkw2`}]]),ye=w(`clipboard-check`,[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`m9 14 2 2 4-4`,key:`df797q`}]]),be=w(`cloud-upload`,[[`path`,{d:`M12 13v8`,key:`1l5pq0`}],[`path`,{d:`M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242`,key:`1pljnt`}],[`path`,{d:`m8 17 4-4 4 4`,key:`1quai1`}]]),xe=w(`cloud`,[[`path`,{d:`M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z`,key:`p7xjir`}]]),Se=w(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),Ce=w(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),we=w(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),Te=w(`eye-off`,[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,key:`ct8e1f`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]),T=w(`eye`,[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]),E=w(`file-json`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1`,key:`1oajmo`}],[`path`,{d:`M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1`,key:`mpwhp6`}]]),Ee=w(`file-text`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]),De=w(`funnel`,[[`path`,{d:`M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z`,key:`sc7q7i`}]]),Oe=w(`hard-drive`,[[`line`,{x1:`22`,x2:`2`,y1:`12`,y2:`12`,key:`1y58io`}],[`path`,{d:`M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z`,key:`oot6mr`}],[`line`,{x1:`6`,x2:`6.01`,y1:`16`,y2:`16`,key:`sgf278`}],[`line`,{x1:`10`,x2:`10.01`,y1:`16`,y2:`16`,key:`1l4acy`}]]),ke=w(`headphones`,[[`path`,{d:`M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3`,key:`1xhozi`}]]),Ae=w(`key-round`,[[`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,key:`1s6t7t`}],[`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`w0ekpg`}]]),D=w(`laptop`,[[`path`,{d:`M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z`,key:`1pdavp`}],[`path`,{d:`M20.054 15.987H3.946`,key:`14rxg9`}]]),je=w(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),Me=w(`mail`,[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]),Ne=w(`menu`,[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]),Pe=w(`message-square`,[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]),Fe=w(`monitor`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]),Ie=w(`octagon-alert`,[[`path`,{d:`M12 16h.01`,key:`1drbdi`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z`,key:`1fd625`}]]),Le=w(`pen-line`,[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]]),Re=w(`pencil`,[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]),ze=w(`plus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]),Be=w(`printer`,[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]),Ve=w(`refresh-cw`,[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]),He=w(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),Ue=w(`settings-2`,[[`path`,{d:`M14 17H5`,key:`gfn3mx`}],[`path`,{d:`M19 7h-9`,key:`6i9tg`}],[`circle`,{cx:`17`,cy:`17`,r:`3`,key:`18b49y`}],[`circle`,{cx:`7`,cy:`7`,r:`3`,key:`dfmy0x`}]]),We=w(`share`,[[`path`,{d:`M12 2v13`,key:`1km8f5`}],[`path`,{d:`m16 6-4-4-4 4`,key:`13yo43`}],[`path`,{d:`M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8`,key:`1b2hhj`}]]),Ge=w(`shield-alert`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]]),Ke=w(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),qe=w(`smartphone`,[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]),Je=w(`square-check-big`,[[`path`,{d:`M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344`,key:`2acyp4`}],[`path`,{d:`m9 11 3 3L22 4`,key:`1pflzl`}]]),Ye=w(`square`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]),Xe=w(`target`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`6`,key:`1vlfrh`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]),Ze=w(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),Qe=w(`trending-up`,[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]),$e=w(`triangle-alert`,[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]]),et=w(`upload`,[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]),tt=w(`users`,[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]),nt=w(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),rt=[{id:`all`,label:`すべて表示（全9章）`,description:`部の理念から運営・引き継ぎまで全体を通読できます`},{id:`member`,label:`部員向けガイド`,description:`日々の練習姿勢・目標設計・自主練の取り組み方`},{id:`onboarding`,label:`入部準備・Discordマニュアル`,description:`入部前後の準備・ID作成・Discordの基本設定`},{id:`advisor`,label:`顧問・運営引き継ぎガイド`,description:`規律指導・大会手続き・部室機材と体制の引き継ぎ`}],it=[{id:`chapter-1`,number:`第1章`,title:`eスポーツとは？（部の理念と価値）`,shortTitle:`理念と価値`,audiences:[`member`,`advisor`],summary:`遊びではなく競技としての姿勢、そしてリアルで集まり身につく3つの力。`},{id:`chapter-2`,number:`第2章`,title:`入部準備と環境構築`,shortTitle:`入部準備と機材`,audiences:[`member`,`onboarding`],summary:`必須アイテム3点、マイデバイスの選び方、共有PCの交代制運用モデル。`},{id:`chapter-3`,number:`第3章`,title:`【最重要】コンプライアンスとネットリテラシー`,shortTitle:`コンプライアンス`,audiences:[`member`,`onboarding`,`advisor`],summary:`学校・チームの看板を守るためのID・チャット・SNSの厳格なルール。`},{id:`chapter-4`,number:`第4章`,title:`入部後最初に行うべきステップ`,shortTitle:`新入部員ステップ`,audiences:[`member`,`onboarding`],summary:`オリエンテーション、健全な活動名の決定、メインタイトル選択の流れ。`},{id:`chapter-5`,number:`第5章`,title:`年間スケジュールと目標大会`,shortTitle:`年間予定と大会`,audiences:[`member`,`advisor`],summary:`STAGE:0とNASEF全国高校eスポーツ選手権、練成会、顧問確認事項。`},{id:`chapter-6`,number:`第6章`,title:`目標設定のフレームワーク`,shortTitle:`目標とマンダラ`,audiences:[`member`],summary:`目標の階層化と、直接入力して使えるインタラクティブ・マンダラチャート。`},{id:`chapter-7`,number:`第7章`,title:`Discord（ディスコード）完全操作ガイド`,shortTitle:`Discordガイド`,audiences:[`onboarding`,`advisor`],summary:`ユーザー名とサーバーニックネームの違い、チャンネル構築と運用規範。`},{id:`chapter-8`,number:`第8章`,title:`自主練習とレベルアップの4ステップ`,shortTitle:`自主練習の4歩`,audiences:[`member`],summary:`部員同士の試行錯誤と教え合いで強くなり続けるための普遍的な練習サイクル。`},{id:`chapter-9`,number:`第9章`,title:`顧問・部長向け 引き継ぎチェックリスト`,shortTitle:`引き継ぎ確認表`,audiences:[`advisor`],summary:`各校の実情に合わせて項目を編集・追加できる運営引き継ぎ管理台帳。`}],at=[{keys:`Ctrl + C / Ctrl + V`,action:`コピー ＆ 貼り付け`,usage:`大会URLやDiscord連絡文面の転記`},{keys:`Ctrl + Z`,action:`直前の操作を元に戻す`,usage:`書類・戦術メモ作成時のミス修正`},{keys:`Alt + Tab`,action:`ウィンドウの素早い切り替え`,usage:`ゲーム画面とDiscord・作戦メモの往復`},{keys:`Win + Shift + S`,action:`画面の任意範囲をスクリーンショット`,usage:`大会リザルト記録・エラー画面の顧問共有`},{keys:`Ctrl + Shift + Esc`,action:`タスクマネージャー起動`,usage:`フリーズ時の確認・負荷の高い常駐ソフト停止`}],ot=[{day:`パターンA：メインタイトル集中日`,focus:`チーム戦・公式戦に向けた連携練習`,operation:`共有PCをチーム練習組（例：5対5の紅白戦や大会メンバー練習）に割り当てます。部員数がPC台数を上回る場合は、1試合または一定時間ごとの交代制とし、待機組は後ろで画面観戦・コール練習・フィードバック役を担当します。`},{day:`パターンB：基礎練習・複数タイトル交流日`,focus:`個人スキル強化・他タイトル・体験活動`,operation:`PCをタイトル別または練習目的別のブロックに分けて運用します。複数の採用タイトルを掛け持ち・体験する期間や、個人操作・エイム・戦術知識の研究、顧問の先生も交えたレクリエーション交流などに活用します。`}],O=[{category:`ゲームID・プレイヤー名`,ngExamples:`差別的・性的・暴力的なスラング、特定個人や他校を揶揄する名前、本名（フルネーム）`,okStandards:`誰に読まれても恥ずかしくない健全なハンドルネーム。公式配信の実況者が声に出して呼べる表記。`,consequence:`大会運営の事前審査で失格・アカウント停止対象になる場合があります。`},{category:`ゲーム内チャット・VC`,ngExamples:`味方への暴言（トキシック）、相手チームへの煽りチャット・過剰な挑発行為、故意の放置（AFK）`,okStandards:`勝敗に関わらず試合前後の挨拶（GG等）を徹底し、事実ベースの短い報告のみを行う。`,consequence:`録画や通報によって学校の品位を損なう行為と認定され、部活動全体の対外試合自粛につながります。`},{category:`SNS（X・Instagram・TikTok等）`,ngExamples:`対戦相手や審判への不満・誹謗中傷、部室の無断撮影（他人の顔やPC画面の個人情報が映り込む写真）、練習試合の相手校の戦術公開`,okStandards:`「鍵アカウントでもスクリーンショットで拡散される」と認識する。大会結果の報告は部長・顧問の許可後に公式な言葉で行う。`,consequence:`学校へのクレーム・SNS炎上により、大会辞退や部活動停止に直結します。`}],st=[{period:`4月`,phase:`新入生歓迎・オンボーディング`,studentTask:`体験入部、部室オリエンテーション、活動名決定、Discordサーバー設定、各タイトル体験。`,advisorTask:`部員名簿の確定、保護者向け活動方針・連絡網の案内、PCアカウント・利用規約の整理。`},{period:`5月`,phase:`チーム編成・夏の大会準備`,studentTask:`夏の大会向けチーム編成、マンダラチャート作成、週間練習ローテーション開始。`,advisorTask:`STAGE:0等のエントリー要項確認、在学証明書・学校長/保護者同意書の準備開始。`},{period:`6月 〜 8月`,phase:`STAGE:0（夏の全国大会）＆ 練成会`,studentTask:`STAGE:0 出場（初戦突破・目標達成に向けて全力で挑む）。夏休みは専門学校・他校との練成会へ積極参加。`,advisorTask:`大会当日のオンライン/オフライン接続・出欠確認、公欠・活動届手続き、体調管理配慮。`},{period:`9月 〜 10月`,phase:`秋の大会準備・戦術ブラッシュアップ`,studentTask:`夏の大会の録画振り返り、NASEF全日本高校eスポーツ選手権へ向けたメンバー調整・練習。`,advisorTask:`NASEF大会エントリー承認、学校規定に基づく出場許可書類の押印・提出。`},{period:`11月 〜 12月`,phase:`NASEF JAPAN 全日本高校eスポーツ選手権`,studentTask:`予選・本戦への挑戦。次の世代を担うコミュニケーションリーダーの育成。`,advisorTask:`大会結果の学校内共有、期末考査前の活動時間調整（学業との両立徹底）。`},{period:`1月 〜 3月`,phase:`世代交代・環境メンテナンス・次年度準備`,studentTask:`新部長・副部長の選出と引き継ぎ、PC清掃・データ整理、新入生歓迎企画の準備。`,advisorTask:`第9章引き継ぎチェックリストの更新、次年度新入生向け説明資料と備品予算の確認。`}],ct=[{id:`stage0`,label:`見本1：大会初戦突破（チーム目標）`,centerGoal:`全国大会予選
初戦突破`,pillars:[`基礎操作・精度`,`マップ・仕様理解`,`報連相・コール`,`チーム連携・戦術`,`メンタル・礼儀`,`体調・生活リズム`,`PC・環境整備`,`動画・自己分析`],actions:{0:[`練習開始前に15分の基礎ウォームアップを行う`,`練習モードで反復練習を毎日丁寧に行う`,`操作感度を頻繁に変えず自分の基準値を固定する`],1:[`よく使うキャラ・ポジションの定石やセットアップを2つ覚える`,`ミニマップや全体状況を定期的に確認する習慣をつける`,`攻め/守りの基本配置を部員同士で共有する`],2:[`相手の位置・人数・スキル状況を簡潔に声に出す`,`倒された後も「どこで何が起きたか」を即座に伝える`,`否定語を使わず次のプレーの提案をする`],3:[`週複数回のチーム練習で連携パターンを2つ固める`,`味方とタイミングを合わせる動きを練習する`,`不利状況やリソース管理の判断をリーダーに揃える`],4:[`失点してもため息をつかず「ドンマイ・次切り替え」の声出し`,`試合前後の挨拶・対戦相手へのリスペクト徹底`,`SNS・チャットでの言動ルールを毎日意識する`],5:[`睡眠時間を十分に確保して集中力・反応速度を維持`,`部活の合間に水分補給と目の休憩を入れる`,`定期考査前は学業優先スケジュールに切り替える`],6:[`活動前後に自分のマウス・キーボード周りを拭く`,`Windows Updateとグラフィックドライバを事前更新`,`自分の最適なモニター高さ・椅子位置をメモする`],7:[`週1回、自分の試合録画を部員と一緒に見返す`,`上位勢の解説動画を1本見て1つだけ真似してみる`,`負け場面の「初動」が適切だったか言語化する`]}},{id:`personal`,label:`見本2：個人成長・次世代リーダー育成`,centerGoal:`チームを支える
主力メンバーになる`,pillars:[`対応ロール拡大`,`対人戦の勝率`,`状況判断・指揮`,`後輩への指導力`,`時間管理・両立`,`情報収集力`,`リプレイ反省`,`体力・集中力`],actions:{0:[`得意ロール以外のキャラ・役割も週1回は触って仕様を知る`,`新アップデートの調整内容を早めに確認する`,`チームに足りない役割を埋める意識を持つ`],1:[`無理な1対多の勝負を避け味方とタイミングを合わせる`,`基礎的な操作・コンボ・エイムを毎日10分反復する`,`有利ポジションの引き出しを増やす`],2:[`人数有利時は無理せず堅実にリードを守る判断をする`,`味方のリソース状況を画面・声で毎回確認する`,`作戦会議で自分の意見を1つ必ず出す`],3:[`新入生に操作やルールを教えるときはまず褒めてから伝える`,`体験期間の進行役を積極的に引き受ける`,`PC交代ルールを自分から率先して守る`],4:[`課題提出・定期テストの目標点を先に達成する`,`Discordの連絡は当日中に必ずリアクションで応答する`,`欠席時は活動開始前までに必ず連絡する`],5:[`大会ルールブックの重要箇所を自分の目で読む`,`上位プレイヤーの動画から立ち回りの理由をメモする`,`他校との練成会やイベント情報にアンテナを張る`],6:[`ミスした直後の「なぜ負けたか」を短時間で振り返る`,`週1回はDiscord画面共有で他部員に視点を見てもらう`,`良かったプレーのクリップを残して自信につなげる`],7:[`試合中の呼吸を意識して緊張で焦らないようにする`,`姿勢を正してモニターとの距離を一定に保つ`,`連敗したら一度席を立ってリフレッシュする`]}}],lt=[{id:`sample-haruto`,isSample:!0,authorName:`2年_ハルト（部長）`,mainTitle:`VALORANT / チーム全体`,deadline:`2027年 夏のSTAGE:0まで`,centerGoal:`STAGE:0
ブロック決勝進出`,pillars:[`コール・IGL精度`,`定点の完全習得`,`エイム維持`,`後輩育成・雰囲気`,`録画反省の習慣`,`エコ・マネー管理`,`メンタリティ`,`学業・睡眠両立`],completedPillars:[!0,!0,!0,!1,!0,!1,!0,!1],actions:{0:[`ラウンド開始10秒前に基本プランを共有する`,`人数差が出たら即座に攻め/引きをコールする`,`報告の言葉を短く統一する`],1:[`主要マップの攻撃・防衛定点を各2個ずつ覚える`,`カスタムで週1回全員に定点を共有する`,`新パッチ変更点を木曜までに確認`],2:[`練習開始前に射撃場で15分ウォームアップ`,`デスマッチを1日2戦丁寧にこなす`,`感度を固定して微調整を繰り返さない`],3:[`1年生の良かったプレーを毎回1つ言葉にして伝える`,`体験入部・交代ルールの進行役を担当する`,`話し合いが止まったら質問して引き出す`],4:[`週2回目の紅白戦は必ず録画する`,`負けラウンドの初動3つを部員と振り返る`,`振り返りメモをDiscordに残す`],5:[`チーム全員のバイ・エコをラウンド開始時に揃える`,`相手アルティメット状況をTabキーで確認`,`無理な武器購入を避ける判断を徹底`],6:[`連敗しても声のトーンを落とさず切り替えを促す`,`試合前後の挨拶・相手への敬意を徹底`,`SNS投稿前のルール再確認`],7:[`定期考査2週間前は部活時間と勉強を切り替え`,`毎日24時までに就寝して睡眠6.5時間確保`,`部室PCのアップデート管理`]},updatedAt:`2026-11-28`},{id:`sample-ren`,isSample:!0,authorName:`2年_レン`,mainTitle:`Overwatch 2`,deadline:`2027年 秋のNASEF選手権まで`,centerGoal:`安定して勝てる
主力タンクになる`,pillars:[`ウルト管理`,`味方との距離感`,`構成・ピック幅`,`報告の声出し`,`解説動画で研究`,`リプレイ自己分析`,`デバイス整備`,`体調コンディショニング`],completedPillars:[!0,!1,!0,!1,!0,!1,!1,!1],actions:{0:[`相手のアルティメット保持を予測して声に出す`,`味方とウルトを重ねて2個以上吐きすぎない`,`カウンターウルトのタイミングを覚える`],1:[`サポートの射線が通る位置で前線を張る`,`味方が復帰するまで無理に一人で突っ込まない`,`退くタイミングのコールを早めに出す`],2:[`ダイブ系とラッシュ系の両方を扱えるようにする`,`マップごとの相性良いヒーローを3体練習`,`相手のアンチピックに即座に対応する`],3:[`「詰める」「引く」の2つを最初に声出しする`,`フォーカスしたい相手ヒーロー名を呼ぶ`,`味方が倒れた時ほど明るい声でフォロー`],4:[`上位帯のタンク視点解説を週2本見る`,`動画で学んだ立ち回りを1つずつ試す`,`パッチノートを毎回読む`],5:[`週1回デスした原因をリプレイ機能で3つ確認`,`ヒールがもらえなかった場面の遮蔽物位置を見る`,`Discord画面共有で意見をもらう`],6:[`マイマウスのソールとパッドを週1回清掃`,`音の位置が聞き取りやすい音量バランス設定`,`椅子とモニター高さを記録`],7:[`部活前のストレッチと水分補給`,`長時間連続で根詰めず1時間ごとに目を休める`,`提出物の期限厳守`]},updatedAt:`2026-11-29`},{id:`sample-mio`,isSample:!0,authorName:`1年_ミオ`,mainTitle:`VALORANT`,deadline:`2027年 夏休み終了まで`,centerGoal:`大会ベンチ入り＆
ランク安定向上`,pillars:[`キャラ2体習得`,`クロスヘア配置`,`報連相に慣れる`,`定点の暗記`,`PC操作スキル`,`先輩から学ぶ`,`録画を見返す`,`コンプライアンス`],completedPillars:[!0,!1,!1,!1,!0,!1,!1,!1],actions:{0:[`コントローラーとセンチネルを1体ずつ練習`,`スモークの正しい炊き方を覚える`,`練習場でスキルの効果時間を体感する`],1:[`常にヘッドラインの高さに照準を置く意識`,`走り撃ちを減らしストッピングを徹底`,`毎日10分の基礎射撃練習`],2:[`見た敵の人数と場所だけでも声に出す`,`倒された後にすぐ「〇〇に1人」と報告`,`返事（了解・ナイス）を声に出す`],3:[`よく出るマップの簡単な定点をまず2つ覚える`,`先輩に教わった定点をメモ帳にまとめる`,`カスタムで一人でも再現できるようにする`],4:[`Windowsショートカット5種を毎日使う`,`OBS録画の開始・停止を迷わず操作する`,`タイピング練習で入力速度を上げる`],5:[`週2回の練習で先輩の動きを観戦して質問する`,`褒められた点を次の試合でも再現する`,`指示を素直にまず1回試してみる`],6:[`自分の録画を週1回10分だけ見返す`,`無防備に飛び出した場面をチェックする`,`良いプレーをクリップ保存する`],7:[`SNS投稿前の確認ルールを徹底`,`不適切なチャットに絶対反応しない`,`挨拶と時間厳守`]},updatedAt:`2026-11-30`}],ut=[{category:`運営・連絡（全員閲覧）`,channels:[{name:`#お知らせ・連絡事項`,type:`TEXT`,rule:`顧問・部長からの公式連絡専用。確認したら必ずリアクション（👍等）を押す。雑談は禁止。`},{name:`#大会・練成会情報`,type:`TEXT`,rule:`STAGE:0、NASEF、他校との練成会などの要項・エントリー期限を共有する場所。`},{name:`#欠席・遅刻連絡`,type:`TEXT`,rule:`「日付・名前・理由（体調/通院等）」を活動開始前に報告。急な欠席でもメンバー調整がスムーズになります。`}]},{category:`タイトル別・戦術研究`,channels:[{name:`#タイトル別-作戦・研究`,type:`TEXT`,rule:`採用タイトルごとにチャンネルを作成（例：#valorant-作戦 等）。アップデート情報や振り返りメモを投稿。`},{name:`#他タイトル・交流募集`,type:`TEXT`,rule:`サブタイトルの募集や体験入部時の交流、イベントの情報共有を行う場所。`},{name:`#クリップ・反省会動画`,type:`TEXT`,rule:`自己分析用の短い動画リンクや良かった連携プレーを共有し、褒め合い＆改善点を出し合う。`}]},{category:`ボイスチャンネル（VC）`,channels:[{name:`作戦会議・全体ミーティング`,type:`VOICE`,rule:`オリエンテーション、大会前のブリーフィング、合同反省会で使用。画面共有を活用。`},{name:`練習Aチーム / 練習Bチーム`,type:`VOICE`,rule:`紅白戦や大会練習時にチームごとに分かれて通話する部屋。`},{name:`自習・観戦・雑談`,type:`VOICE`,rule:`放課後の自主練習や他部員のプレイ観戦など、気軽に入って交流できる部屋。`}]}],dt=[{step:`01`,title:`まずは触ってみる（恐れず実戦・検証）`,subtitle:`知識の前に「操作感」と「仕様」を体感する`,detail:`新しいキャラクター、武器、マップ、あるいは新しいタイトルに対して「下手だから使わない」は成長を止める一番の原因です。まずは練習モードやカスタムゲームで触ってみましょう。「このスキルは何秒続くか」「どのくらいの距離まで届くか」を自分の指で確かめることが出発点です。`,actionTip:`新アップデートが来たら、まず部室の仲間と15分ほど練習場で新要素を触り合う時間を設けると効率的です。`},{step:`02`,title:`動画学習（正しいセオリーをインプット）`,subtitle:`「我流」を卒業し、上位勢の判断基準を知る`,detail:`闇雲に試合数をこなすだけでは同じミスを繰り返します。YouTubeなどで「基礎講座」「キャラ・戦術解説」「プロ・上位帯の解説付きプレイ動画」を見て、強い人が「なぜそのタイミングで動いたのか」という理由を言語化してインプットしましょう。`,actionTip:`1本の長い動画を見るより、「今日試す1つ」を決めてすぐ実戦で試すのが上達の近道です。`},{step:`03`,title:`録画・配信による自己分析（客観視）`,subtitle:`プレイ中の「つもり」と実際の画面のズレを直す`,detail:`試合中は視野が狭くなり、「自分では完璧に動いたつもり」でも後から見ると立ち位置や判断がズレていることがよくあります。OBS Studio等の録画ソフトや、Discordの画面共有・YouTube限定公開配信を使い、自分の試合を第三者の目線で見返しましょう。`,actionTip:`全部見返す時間がなければ、「自分が最初に崩れた場面」だけ3つ見返すだけで劇的に改善します。`},{step:`04`,title:`仲間とのコーチング練習（アウトプット）`,subtitle:`教え合う環境が、部の全員を強くする`,detail:`先輩から後輩へ、あるいは同級生同士で視点を画面共有しながらアドバイスし合うことで、教える側の言語化能力と戦術理解が一段と深まります。指摘するときは人格ではなく「プレーの事実」に焦点を当て、必ず良い点とセットで伝えましょう。`,actionTip:`「なんでそこに出たの！」ではなく、「今の場面、味方の準備を2秒待てばもっと安全に勝てたね」と言い換えるのがコツです。`}],ft=[{dayLabel:`週1回目（2時間）`,theme:`基礎定着 ＆ 動画セオリー導入デイ`,goal:`「まずは触る（Step 1）」と「動画で学ぶ（Step 2）」を実戦につなげる`,blocks:[{time:`0:00 〜 0:20`,duration:`20分`,activity:`基礎ウォームアップ ＆ 新要素の検証`,steps:`STEP 01`,detail:`練習場やカスタムで操作感を確かめる。新キャラ・新パッチがあれば全員で10〜15分ほど仕様を触って確認します。`},{time:`0:20 〜 0:50`,duration:`30分`,activity:`動画学習 ＆ 今日のテーマ設定`,steps:`STEP 02`,detail:`解説動画や上位勢のプレーを一緒に見て、「今日の実戦で真似すること」を部員ごとに1つだけ決めます。`},{time:`0:50 〜 1:45`,duration:`55分`,activity:`テーマ意識の実戦練習（交代制運用）`,steps:`STEP 01 / 02`,detail:`決めた1つのテーマだけを意識して試合を回します。待機中の部員は後ろで観戦し、テーマを実行できているかチェックします。`},{time:`1:45 〜 2:00`,duration:`15分`,activity:`ミニ振り返り ＆ Discordメモ`,steps:`STEP 04`,detail:`「試せたこと・難しかったこと」を2〜3分で共有し、次回へ向けた一言メモをチャンネルに残して片付けます。`}]},{dayLabel:`週2回目（2時間）`,theme:`チーム連携 ＆ 録画・コーチングデイ`,goal:`「録画分析（Step 3）」と「仲間同士の教え合い（Step 4）」を中心にチーム力を高める`,blocks:[{time:`0:00 〜 0:15`,duration:`15分`,activity:`ウォームアップ ＆ 作戦ブリーフィング`,steps:`STEP 01`,detail:`個人で手を温めた後、今日の紅白戦やチーム練習で試す連携パターンやコール（報連相）のルールを確認します。`},{time:`0:15 〜 1:35`,duration:`80分`,activity:`チーム実戦（録画ON）＆ 観戦フィードバック`,steps:`STEP 03 / 04`,detail:`公式戦形式で試合を行い、各自の画面を録画します。待機メンバーは観戦視点から連携やタイミングをメモし、試合間に共有します。`},{time:`1:35 〜 2:00`,duration:`25分`,activity:`録画ピックアップ反省会（客観視）`,steps:`STEP 03 / 04`,detail:`勝敗が分かれた場面を2〜3シーンだけ見返します。「良かった動き」を必ず褒めたうえで、次の改善策を具体的に出し合います。`}]},{dayLabel:`週3回目（2時間）`,theme:`弱点克服 ＆ 反復チャレンジデイ`,goal:`今週の課題（Step 3）を動画（Step 2）と教え合い（Step 4）で潰し、来週へつなぐ`,blocks:[{time:`0:00 〜 0:30`,duration:`30分`,activity:`週2回目の課題確認 ＆ 解決動画リサーチ`,steps:`STEP 02 / 03`,detail:`前回の反省会で見つかった弱点（撃ち合い・立ち回り・キャラ対策など）を直すための解説動画を調べ、解決策を共有します。`},{time:`0:30 〜 1:10`,duration:`40分`,activity:`ペア／少人数での反復・模擬戦練習`,steps:`STEP 01 / 04`,detail:`カスタム機能を使い、苦手な場面やセットプレーをペア・グループで反復練習。教え合いながら操作やタイミングを体に覚えさせます。`},{time:`1:10 〜 1:50`,duration:`40分`,activity:`実戦チャレンジ（または他タイトル・交流）`,steps:`STEP 01〜04`,detail:`克服した動きを通常試合で試します（複数タイトルを掛け持ちする日や他校との交流・練成会前の調整枠としても活用）。`},{time:`1:50 〜 2:00`,duration:`10分`,activity:`週次まとめ ＆ PCメンテナンス`,steps:`運営管理`,detail:`1週間の成長点を共有し、PCの空き容量チェック・共有デバイスの清掃を行って活動を締めくくります。`}]}],pt=[{id:`pc-1`,category:`PC・機材メンテナンス`,label:`部室PCのWindows Updateおよびゲームクライアント更新の週次確認`,owner:`部長・機材担当`,detail:`大会直前や活動当日に大容量のアップデートが始まると練習時間が削られます。活動前に更新状態を確認するルールを維持してください。`},{id:`pc-2`,category:`PC・機材メンテナンス`,label:`共有デバイス（マウス・キーボード・ヘッドセット等）の清掃と断線チェック`,owner:`部員ローテーション`,detail:`共有機材は除菌シート（液晶画面は専用クリーナー）で週1回拭き上げ。反応が悪い周辺機器や接触不良は早めに顧問へ報告します。`},{id:`pc-3`,category:`PC・機材メンテナンス`,label:`各PCの空き容量チェック（録画データの定期削除）`,owner:`機材担当`,detail:`自己分析用の録画（OBS等）が溜まるとストレージが圧迫され動作が重くなります。月末に不要な動画ファイルを整理してください。`},{id:`discord-1`,category:`Discord・アカウント権限管理`,label:`部公式Discordサーバーの「管理者権限（Admin）」の複数人設定と委譲`,owner:`顧問・旧部長 → 新部長`,detail:`卒業生1人だけがサーバー所有者だと権限が失われます。必ず現役の部長・副部長・顧問アカウントに管理者ロールを付与し、所有権を年度末に引き継ぎます。`},{id:`discord-2`,category:`Discord・アカウント権限管理`,label:`卒業生ロールの整理と新入部員のサーバーニックネーム（「学年_活動名」）確認`,owner:`部長・副部長`,detail:`4月の入部直後にニックネーム設定漏れがないか全員分チェックし、誰がどの学年・メンバーか一目でわかる状態を保ちます。`},{id:`tournament-1`,category:`大会エントリー・学校手続き`,label:`主要大会（STAGE:0・NASEF等）の公式窓口メールアドレスとログイン情報の引き継ぎ`,owner:`顧問・部長`,detail:`学校代表メールアドレスまたは顧問管理の窓口情報を後任の先生へ確実に引き継いでください（個人の卒業アドレスで登録しないこと）。`},{id:`tournament-2`,category:`大会エントリー・学校手続き`,label:`保護者同意書・在学証明書・学校長承諾書テンプレートの保管場所確認`,owner:`顧問教員`,detail:`大会エントリー締切の2〜3週間前から準備できるよう、職員室共有フォルダや紙ファイルの保管場所を明記しておきます。`},{id:`operation-1`,category:`部室運営・リアルコミュニケーション`,label:`共有PCの曜日割り・交代ルールと待機時ルール（観戦・コール練習）の見直し`,owner:`部長・各タイトルリーダー`,detail:`PC台数と部員数に合わせて、全員が公平に活動でき、待機部員も孤立せず一緒に高め合える運用ルールを定期見直しします。`},{id:`operation-2`,category:`部室運営・リアルコミュニケーション`,label:`顧問教員との定期的な活動報告・学校生活との両立確認`,owner:`部長・顧問`,detail:`部内の自主的な取り組みを尊重しつつ、活動状況・体調・大会予定・定期考査とのバランスを顧問の先生と共有し、風通しの良い関係を保ちます。`}],mt=m(),ht={},gt=`hs_esports_gas_url_v1`,_t=`hs_esports_club_passcode_v1`,vt=`hs_esports_edit_key_v1`,yt=`hs_esports_school_label_v1`,bt=(e,t=``)=>{let n=e.trim();if(n&&Object.prototype.hasOwnProperty.call(ht,n)){let e=(ht[n]||``).trim();if(e)return e}return(t||``).trim()},xt=`/**
 * 高校eスポーツ部 活動・運営マニュアル（第6章 マンダラチャート）
 * 複数校分離対応・クラウド同期用 Google Apps Script (コード.gs)
 *
 * 【マルチスクール分離＆セキュリティ方針】
 * - 各校専用の「パスコード」と「スプレッドシートID」を SCHOOL_CONFIG で1対1に紐づけます。
 * - リクエスト内の passcode に一致する学校のスプレッドシートのみを
 *   SpreadsheetApp.openById(spreadsheetId) で開き、他校データの参照・混入を完全に防ぎます。
 * - メールアドレス・本名などの個人情報は一切収集しません（「学年＋活動名」のみ）。
 * - 各部員の「4桁編集キー」が一致した場合のみ上書き更新を許可し、他人のデータ改変を防ぎます。
 */

// ★1. 学校別パスコード ＆ スプレッドシートID 設定（SCHOOL_CONFIG）
// キーに「各校専用のパスコード」、値に「その学校専用スプレッドシートのID」を設定してください。
// ※ スプレッドシートIDはURLの \`https://docs.google.com/spreadsheets/d/【ここがID】/edit\` の部分です。
// ※ 配布校が増えた場合はここに行を追加し、「デプロイを管理 ＞ 新しいバージョン」で反映してください。
const SCHOOL_CONFIG = {
  "aoba-esports-2026": {
    schoolLabel: "A校 eスポーツ部",
    spreadsheetId: "1AbCdEfGhIjKlMnOpQrStUvWxYz_SCHOOL_A_ID"
  },
  "midori-high-2026": {
    schoolLabel: "B校 eスポーツ部",
    spreadsheetId: "1ZyXwVuTsRqPoNmLkJiHgFeDcBa_SCHOOL_B_ID"
  }
};

// 各校スプレッドシート内に自動作成されるタブ名
const SHEET_NAME = "部員目標データ";

const HEADERS = [
  "更新日時",
  "活動名",
  "編集キー",
  "メインタイトル",
  "目標期限",
  "中心目標",
  "8マスJSONデータ",
  "達成数",
  "達成率(%)",
  "シートJSON全体"
];

/**
 * パスコードを照合し、対応する自校設定のみを返却（不一致・未設定時はエラー）
 */
function resolveSchoolConfig_(passcode) {
  const code = passcode ? String(passcode).trim() : "";
  if (!code || !Object.prototype.hasOwnProperty.call(SCHOOL_CONFIG, code)) {
    return {
      ok: false,
      code: "PASSCODE_INVALID",
      error: "入力されたパスコードに一致する学校が見つかりません。自校専用の正しいパスコードを入力してください。"
    };
  }

  const entry = SCHOOL_CONFIG[code];
  const spreadsheetId = entry && entry.spreadsheetId ? String(entry.spreadsheetId).trim() : "";
  if (
    !spreadsheetId ||
    spreadsheetId.indexOf("SCHOOL_") !== -1 ||
    spreadsheetId.indexOf("貼り付け") !== -1
  ) {
    return {
      ok: false,
      code: "SPREADSHEET_NOT_CONFIGURED",
      error: "このパスコードに対応するスプレッドシートIDが未設定です。管理者側でコード.gsの SCHOOL_CONFIG を設定してください。"
    };
  }

  return {
    ok: true,
    schoolLabel: entry && entry.schoolLabel ? String(entry.schoolLabel).trim() : "自校シート",
    spreadsheetId: spreadsheetId
  };
}

/**
 * 指定された学校IDのスプレッドシートと保存先タブを取得
 * （タブがなければ作成し、1行目にヘッダーを自動生成）
 */
function getOrCreateSheet_(spreadsheetId) {
  const ss = SpreadsheetApp.openById(spreadsheetId);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0f172a");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 95);
    sheet.setColumnWidth(4, 180);
    sheet.setColumnWidth(5, 160);
    sheet.setColumnWidth(6, 220);
    sheet.setColumnWidth(7, 260);
    sheet.setColumnWidth(8, 85);
    sheet.setColumnWidth(9, 95);
    sheet.setColumnWidth(10, 260);
  }

  const maxRows = Math.max(sheet.getMaxRows(), 2);
  sheet.getRange(2, 2, maxRows - 1, 2).setNumberFormat("@");

  return sheet;
}

function createJsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatNow_() {
  return Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd HH:mm");
}

function doGet(e) {
  try {
    const passcode = (e && e.parameter && e.parameter.passcode)
      ? String(e.parameter.passcode).trim()
      : "";

    const school = resolveSchoolConfig_(passcode);
    if (!school.ok) {
      return createJsonResponse_({
        ok: false,
        code: school.code,
        error: school.error
      });
    }

    const sheet = getOrCreateSheet_(school.spreadsheetId);
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return createJsonResponse_({
        ok: true,
        schoolLabel: school.schoolLabel,
        sheets: [],
        syncedAt: formatNow_()
      });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const sheets = [];

    for (let i = 0; i < values.length; i++) {
      const row = values[i];
      const updatedAt = row[0] ? String(row[0]) : "";
      const authorName = row[1] ? String(row[1]).trim() : "";
      const mainTitle = row[3] ? String(row[3]) : "";
      const deadline = row[4] ? String(row[4]) : "";
      const centerGoal = row[5] ? String(row[5]) : "";
      const cellsJsonStr = row[6] ? String(row[6]) : "{}";
      const fullJsonStr = row[9] ? String(row[9]) : "";

      if (!authorName) continue;

      let parsedCells = {};
      try {
        parsedCells = JSON.parse(cellsJsonStr);
      } catch (err) {
        parsedCells = {};
      }

      let fullObj = {};
      try {
        if (fullJsonStr) fullObj = JSON.parse(fullJsonStr);
      } catch (err) {
        fullObj = {};
      }

      sheets.push({
        id: fullObj.id || ("cloud-" + authorName),
        authorName: authorName,
        mainTitle: mainTitle,
        deadline: deadline,
        centerGoal: centerGoal,
        pillars: Array.isArray(parsedCells.pillars) ? parsedCells.pillars : (fullObj.pillars || []),
        completedPillars: Array.isArray(parsedCells.completedPillars) ? parsedCells.completedPillars : (fullObj.completedPillars || []),
        actions: parsedCells.actions || fullObj.actions || {},
        updatedAt: updatedAt,
        isSample: false,
        isCloud: true
      });
    }

    sheets.reverse();

    return createJsonResponse_({
      ok: true,
      schoolLabel: school.schoolLabel,
      sheets: sheets,
      syncedAt: formatNow_()
    });
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "一覧データの取得中にエラーが発生しました: " + err.message
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse_({
        ok: false,
        code: "BAD_REQUEST",
        error: "送信データが空です。"
      });
    }

    const body = JSON.parse(e.postData.contents);
    const passcode = body.passcode ? String(body.passcode).trim() : "";

    const school = resolveSchoolConfig_(passcode);
    if (!school.ok) {
      return createJsonResponse_({
        ok: false,
        code: school.code,
        error: school.error
      });
    }

    const authorName = body.authorName ? String(body.authorName).trim() : "";
    const editKey = body.editKey ? String(body.editKey).trim() : "";

    if (!authorName) {
      return createJsonResponse_({
        ok: false,
        code: "MISSING_AUTHOR",
        error: "「学年＋活動名（例：1年_ハル）」を入力してください。"
      });
    }

    if (!/^\\d{4}$/.test(editKey)) {
      return createJsonResponse_({
        ok: false,
        code: "INVALID_EDIT_KEY",
        error: "「4桁編集キー」は半角数字4桁（例：1234）で入力してください。"
      });
    }

    const mainTitle = body.mainTitle ? String(body.mainTitle).trim() : "";
    const deadline = body.deadline ? String(body.deadline).trim() : "";
    const centerGoal = body.centerGoal ? String(body.centerGoal) : "";
    const pillars = Array.isArray(body.pillars) ? body.pillars.slice(0, 8) : [];
    const completedPillars = Array.isArray(body.completedPillars)
      ? body.completedPillars.slice(0, 8).map(Boolean)
      : [false, false, false, false, false, false, false, false];
    const actions = (body.actions && typeof body.actions === "object") ? body.actions : {};

    let completedCount = 0;
    for (let i = 0; i < 8; i++) {
      if (completedPillars[i]) completedCount++;
    }
    const achievementRate = Number(((completedCount / 8) * 100).toFixed(1));

    const cellsJson = JSON.stringify({
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions
    });

    const fullSnapshot = JSON.stringify({
      id: body.id || ("cloud-" + authorName),
      authorName: authorName,
      mainTitle: mainTitle,
      deadline: deadline,
      centerGoal: centerGoal,
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions,
      updatedAt: formatNow_()
    });

    const sheet = getOrCreateSheet_(school.spreadsheetId);
    const lastRow = sheet.getLastRow();
    let targetRowIndex = -1;

    if (lastRow > 1) {
      const existingNamesAndKeys = sheet.getRange(2, 2, lastRow - 1, 2).getDisplayValues();
      for (let i = 0; i < existingNamesAndKeys.length; i++) {
        const rowAuthor = String(existingNamesAndKeys[i][0] || "").trim();
        if (rowAuthor === authorName) {
          const rowKey = String(existingNamesAndKeys[i][1] || "").trim();
          if (rowKey !== editKey) {
            return createJsonResponse_({
              ok: false,
              code: "EDIT_KEY_MISMATCH",
              error: "「" + authorName + "」は既に登録されており、4桁編集キーが一致しません。他人のデータ上書き防止のため保存を中止しました。"
            });
          }
          targetRowIndex = i + 2;
          break;
        }
      }
    }

    const nowStr = formatNow_();
    const rowValues = [
      nowStr,
      authorName,
      editKey,
      mainTitle,
      deadline,
      centerGoal,
      cellsJson,
      completedCount + "/8",
      achievementRate,
      fullSnapshot
    ];

    if (targetRowIndex > 0) {
      const range = sheet.getRange(targetRowIndex, 1, 1, HEADERS.length);
      sheet.getRange(targetRowIndex, 2, 1, 2).setNumberFormat("@");
      range.setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "updated",
        schoolLabel: school.schoolLabel,
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データを" + school.schoolLabel + "のシートに上書き保存しました。"
      });
    } else {
      const nextRow = lastRow + 1;
      sheet.getRange(nextRow, 2, 1, 2).setNumberFormat("@");
      sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "created",
        schoolLabel: school.schoolLabel,
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データを" + school.schoolLabel + "のシートに新規登録しました。"
      });
    }
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "保存処理中にエラーが発生しました: " + err.message
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (e2) {}
  }
}`,St=[{step:`1`,title:`配布校ごとにGoogleスプレッドシートを作成し、IDを控える`,detail:"学校ごとに空のGoogleスプレッドシートを1つずつ作成します（ヘッダーは自動生成されるため空のままでOK）。各シートのURL `https://docs.google.com/spreadsheets/d/【ここがスプレッドシートID】/edit` の `/d/` と `/edit` の間の文字列を控えます。※GASをデプロイする管理者のGoogleアカウントが各シートの編集権限を持つようにしてください。"},{step:`2`,title:`親となるスプレッドシート（またはGASプロジェクト）から Apps Script を開く`,detail:`管理用のスプレッドシート（またはGoogleドライブの新規＞Google Apps Script）を開き、「拡張機能」＞「Apps Script」をクリックします。`},{step:`3`,title:`コード.gs を貼り付けて SCHOOL_CONFIG に各校を設定`,detail:`初期コードをすべて消して「コード.gs」を貼り付け、上部の SCHOOL_CONFIG に「各校専用のパスコード」と「手順1で控えたスプレッドシートID」を1対1で登録して保存（Ctrl+S）します。`},{step:`4`,title:`ウェブアプリとして初回デプロイ（アクセス：全員）`,detail:`右上の「デプロイ」＞「新しいデプロイ」＞種類の選択「ウェブアプリ」を選び、「次のユーザーとして実行：自分」「アクセスできるユーザー：全員」に設定してデプロイ・承認します。`},{step:`5`,title:`発行された共通ウェブアプリURLを設定する`,detail:`表示されたURL（https://script.google.com/macros/s/.../exec）をコピーし、単一HTML内の定数 GAS_WEB_APP_URL に貼り付けるか、上の入力欄から保存します。（※学校ごとに別GAS URLを使う場合は GAS_URL_BY_PASSCODE に登録します）`},{step:`6`,title:`配布校を追加・パスコード変更したときの更新手順`,detail:`SCHOOL_CONFIG を編集しただけでは反映されません。必ず「デプロイ」＞「デプロイを管理」＞右上の編集（鉛筆）アイコン＞バージョンを「新バージョン」に切り替えて「デプロイ」を押してください（ウェブアプリURLは変わらないためHTMLの再配布は不要です）。`}],Ct=e=>{let t=e.replace(/[１]/g,`1`).replace(/[２]/g,`2`).replace(/[３]/g,`3`).trim();return/^1年|1年生|1_/.test(t)||t.includes(`1年`)?`1年`:/^2年|2年生|2_/.test(t)||t.includes(`2年`)?`2年`:/^3年|3年生|3_/.test(t)||t.includes(`3年`)?`3年`:`その他`},wt=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),k=o(((e,t)=>{t.exports=wt()}))(),Tt=`hs_esports_mandala_v2`,Et=`hs_esports_mandala_v1`,Dt=`hs_esports_mandala_roster_v1`,Ot=`hs_esports_mandala_cloud_cache_v1`,kt={0:0,1:1,2:2,3:3,5:4,6:5,7:6,8:7},At=(e=0)=>{let t=ct[e]||ct[0];return{id:`my-sheet-${Date.now()}`,authorName:``,mainTitle:``,deadline:``,centerGoal:t.centerGoal,pillars:[...t.pillars],completedPillars:Array(8).fill(!1),actions:JSON.parse(JSON.stringify(t.actions)),updatedAt:new Date().toISOString().slice(0,10)}},A=(e,t)=>{let n=Array.from({length:8},(t,n)=>typeof e.pillars?.[n]==`string`?e.pillars[n]:`要素 ${n+1}`),r=Array.from({length:8},(t,n)=>!!e.completedPillars?.[n]),i={};for(let t=0;t<8;t++){let n=e.actions?.[t];i[t]=Array.isArray(n)?[String(n[0]??``),String(n[1]??``),String(n[2]??``)]:[``,``,``]}return{id:typeof e.id==`string`&&e.id?e.id:t||`sheet-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,authorName:typeof e.authorName==`string`?e.authorName:``,mainTitle:typeof e.mainTitle==`string`?e.mainTitle:``,deadline:typeof e.deadline==`string`?e.deadline:``,centerGoal:typeof e.centerGoal==`string`?e.centerGoal:`自分の大目標`,pillars:n,completedPillars:r,actions:i,isSample:!!e.isSample,isCloud:!!e.isCloud,updatedAt:typeof e.updatedAt==`string`?e.updatedAt:new Date().toISOString().slice(0,10)}},jt=e=>{let t=e.filter(Boolean).length;return{completed:t,total:8,percent:Number((t/8*100).toFixed(1))}},Mt=e=>(e.trim()||`未設定`).replace(/[\\/:*?"<>|\s]+/g,`_`),Nt=e=>{let t={...e,isSample:!1,isCloud:!1,updatedAt:new Date().toISOString().slice(0,10)},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`目標シート_${Mt(e.authorName)}.json`,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(r)},Pt=e=>{let t=e.trim();return/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec/.test(t)||/^https:\/\/script\.googleusercontent\.com\//.test(t)||/^https:\/\//.test(t)},Ft=()=>{let[e,t]=(0,C.useState)(`editor`),[n,r]=(0,C.useState)(`local`),[i,a]=(0,C.useState)(`local`),[o,s]=(0,C.useState)(()=>{try{let e=localStorage.getItem(Tt);if(e)return A(JSON.parse(e));let t=localStorage.getItem(Et);if(t)return A(JSON.parse(t))}catch{}return At(0)}),[c,l]=(0,C.useState)(()=>{try{let e=localStorage.getItem(Dt);if(e){let t=JSON.parse(e);if(Array.isArray(t))return t.filter(e=>!e?.isCloud).map(e=>A({...e,isCloud:!1}))}}catch{}return lt.map(e=>A({...e,isCloud:!1},e.id))}),[u,d]=(0,C.useState)(()=>{try{let e=localStorage.getItem(Ot);if(e){let t=JSON.parse(e);if(Array.isArray(t))return t.map(e=>A({...e,isCloud:!0,isSample:!1}))}}catch{}return[]}),[f,p]=(0,C.useState)(()=>{try{return localStorage.getItem(`hs_esports_gas_url_v1`)||``}catch{return``}}),m=Object.keys(ht).length>0,h=f.trim(),[g,_]=(0,C.useState)(()=>{try{return localStorage.getItem(`hs_esports_club_passcode_v1`)||``}catch{return``}}),[v,y]=(0,C.useState)(()=>{try{return localStorage.getItem(`hs_esports_club_passcode_v1`)||``}catch{return``}}),[b,ee]=(0,C.useState)(()=>{try{return localStorage.getItem(`hs_esports_school_label_v1`)||``}catch{return``}}),[te,ne]=(0,C.useState)(()=>{try{return!!localStorage.getItem(_t)}catch{return!1}}),[re,x]=(0,C.useState)(()=>{try{return localStorage.getItem(`hs_esports_edit_key_v1`)||``}catch{return``}}),[ie,S]=(0,C.useState)(!1),[ae,oe]=(0,C.useState)(!1),[se,ce]=(0,C.useState)(!1),[le,ue]=(0,C.useState)(!1),[de,fe]=(0,C.useState)(``),[w,pe]=(0,C.useState)(!1),[me,_e]=(0,C.useState)(f),[ye,we]=(0,C.useState)(!1),[Ee,ke]=(0,C.useState)(`all`),[D,Me]=(0,C.useState)(`all`),[Ne,Pe]=(0,C.useState)(0),[Fe,Ie]=(0,C.useState)(!1),[Re,ze]=(0,C.useState)(null),[We,Ge]=(0,C.useState)(!1),[qe,Xe]=(0,C.useState)(null),[Qe,$e]=(0,C.useState)(0),[rt,it]=(0,C.useState)(null),at=(0,C.useRef)(null),ot=(0,C.useRef)(null);(0,C.useEffect)(()=>{try{localStorage.setItem(Tt,JSON.stringify(o))}catch{}},[o]),(0,C.useEffect)(()=>{try{localStorage.setItem(Dt,JSON.stringify(c))}catch{}},[c]),(0,C.useEffect)(()=>{try{localStorage.setItem(Ot,JSON.stringify(u))}catch{}},[u]),(0,C.useEffect)(()=>{try{localStorage.setItem(vt,re)}catch{}},[re]);let O=(0,C.useCallback)((e,t)=>{ze({type:e,text:t}),setTimeout(()=>{ze(e=>e?.text===t?null:e)},5e3)},[]),st=(0,C.useCallback)((e,t=``)=>{let n=e.trim(),r=t.trim();try{n?(localStorage.setItem(_t,n),r?localStorage.setItem(yt,r):localStorage.removeItem(yt),ne(!0),y(n),ee(r)):(localStorage.removeItem(_t),localStorage.removeItem(yt),ne(!1),y(``),ee(``))}catch{}},[]),ut=(0,C.useCallback)((e=!1)=>{st(``),d([]),fe(``),e&&_(``)},[st]),dt=(0,C.useCallback)(async(e=!1)=>{let t=g.trim();if(!t){e||O(`error`,`「自校専用のパスコード」を入力してください。`);return}let n=bt(t,f);if(!n||!Pt(n))m?(ut(!1),e||O(`error`,`入力されたパスコードに対応する接続先が見つかりません。自校専用のパスコードを確認してください。`)):e||O(`error`,`GASのウェブアプリURLが未設定です。「GAS連携設定・コード.gs」からURLを設定してください。`);else{ue(!0);try{let r=`${n}${n.includes(`?`)?`&`:`?`}action=list&passcode=${encodeURIComponent(t)}&_ts=${Date.now()}`,i=await fetch(r,{method:`GET`}),a=await i.json();if(!i.ok||!a.ok){(a?.code===`PASSCODE_INVALID`||a?.code===`SPREADSHEET_NOT_CONFIGURED`)&&ut(!1),O(`error`,a?.error||`クラウドからのデータ取得に失敗しました。`);return}let o=typeof a.schoolLabel==`string`?a.schoolLabel:``;st(t,o);let s=Array.isArray(a.sheets)?a.sheets.map(e=>A({...e,isCloud:!0,isSample:!1})):[];d(s),fe(a.syncedAt||new Date().toLocaleTimeString(`ja-JP`,{hour:`2-digit`,minute:`2-digit`})),e||O(`success`,`${o?`【${o}】から`:`クラウドから`}${s.length}名分の最新データを取得しました。`)}catch{e||O(`error`,`通信エラーまたはオフラインのため、クラウドから最新データを取得できませんでした。`)}finally{ue(!1)}}},[ut,g,f,m,st,O]),ft=async()=>{let e=g.trim();if(!e){O(`error`,`「自校専用のパスコード」を入力してください。`);return}let t=bt(e,f);if(!t||!Pt(t)){m?(ut(!1),O(`error`,`入力されたパスコードに対応する接続先が見つかりません。自校専用のパスコードを確認してください。`)):O(`error`,`GASのウェブアプリURLが未設定です。「GAS連携設定・コード.gs」からURLを設定してください。`);return}let n=o.authorName.trim();if(!n){O(`error`,`「学年＋活動名（例：1年_ハル）」を入力してください。本名は使わないでください。`);return}let r=re.trim();if(!/^\d{4}$/.test(r))O(`error`,`上書き防止用の「4桁編集キー」を半角数字4桁（例：1234）で入力してください。`);else{ce(!0);try{let i=jt(o.completedPillars),a={id:o.id,passcode:e,authorName:n,editKey:r,mainTitle:o.mainTitle.trim(),deadline:o.deadline.trim(),centerGoal:o.centerGoal,pillars:o.pillars,completedPillars:o.completedPillars,actions:o.actions,completedCount:`${i.completed}/${i.total}`,achievementRate:i.percent,updatedAt:new Date().toISOString().slice(0,10)},c=await fetch(t,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(a)}),l=await c.json();if(!c.ok||!l.ok){(l?.code===`PASSCODE_INVALID`||l?.code===`SPREADSHEET_NOT_CONFIGURED`)&&ut(!1),O(`error`,l?.error||`クラウド保存に失敗しました。入力内容を確認してください。`);return}v&&v!==e&&(d([]),fe(``));let u=typeof l.schoolLabel==`string`?l.schoolLabel:``;st(e,u),l.updatedAt&&s(e=>({...e,updatedAt:String(l.updatedAt)})),O(`success`,l.message||`「${n}」の目標をクラウドに保存しました。`)}catch{O(`error`,`通信エラーが発生しました。インターネット接続やGASの公開設定（全員）を確認してください。`)}finally{ce(!1)}}},pt=e=>{a(e),Me(`all`),e===`cloud`&&g.trim()&&(h||m)&&dt(!0)},wt=()=>{t(`board`),i===`cloud`&&g.trim()&&(h||m)&&dt(!0)},Mt=e=>{it(e),document.body.classList.add(`print-mandala-poster`);let t=document.getElementById(`dynamic-mandala-page-style`);t||(t=document.createElement(`style`),t.id=`dynamic-mandala-page-style`,document.head.appendChild(t)),t.textContent=`@media print { @page { size: A4 landscape; margin: 8mm 10mm; } }`;let n=()=>{document.body.classList.remove(`print-mandala-poster`);let e=document.getElementById(`dynamic-mandala-page-style`);e&&e.remove(),window.removeEventListener(`afterprint`,n)};window.addEventListener(`afterprint`,n),setTimeout(()=>{window.print(),setTimeout(n,1200)},80)},Ft=e=>{let t=ct[e]||ct[0];s(e=>({...e,centerGoal:t.centerGoal,pillars:[...t.pillars],completedPillars:Array(8).fill(!1),actions:JSON.parse(JSON.stringify(t.actions))})),O(`success`,`${e===0?`大会初戦突破`:`個人成長`}の見本を読み込みました。`)},It=()=>{s({id:`my-sheet-${Date.now()}`,authorName:``,mainTitle:``,deadline:``,centerGoal:`自分の大目標を入力`,pillars:[`要素 1`,`要素 2`,`要素 3`,`要素 4`,`要素 5`,`要素 6`,`要素 7`,`要素 8`],completedPillars:Array(8).fill(!1),actions:{0:[``,``,``],1:[``,``,``],2:[``,``,``],3:[``,``,``],4:[``,``,``],5:[``,``,``],6:[``,``,``],7:[``,``,``]},updatedAt:new Date().toISOString().slice(0,10)})},Lt=(e,t)=>{s(n=>{let r=[...n.pillars];return r[e]=t,{...n,pillars:r}})},Rt=e=>{s(t=>{let n=[...t.completedPillars];return n[e]=!n[e],{...t,completedPillars:n}})},zt=(e,t,n)=>{s(r=>{let i=r.actions[e]?[...r.actions[e]]:[``,``,``];return i[t]=n,{...r,actions:{...r.actions,[e]:i}}})},Bt=async()=>{let e=jt(o.completedPillars),t=[`【eスポーツ部 目標マンダラチャート】`,`活動名：${o.authorName||`未記入`} ／ タイトル：${o.mainTitle||`未記入`} ／ 目標期限：${o.deadline||`未記入`}`,`達成状況：${e.completed}/${e.total} 達成（${e.percent}%）`,`■ 大目標：${o.centerGoal.replace(/\n/g,` `)}`,``,...o.pillars.map((e,t)=>{let n=o.completedPillars[t]?`[達成]`:`[進行中]`,r=(o.actions[t]||[]).filter(e=>e.trim().length>0),i=r.length>0?r.map(e=>`   ・${e}`).join(`
`):`   （具体的な行動を記入）`;return`${t+1}. ${n} ${e||`要素${t+1}`}\n${i}`})];try{await navigator.clipboard.writeText(t.join(`
`)),Ie(!0),setTimeout(()=>Ie(!1),2e3)}catch{}},Vt=async e=>{let t=e.target.files?.[0];if(e.target.value=``,t)try{let e=await t.text(),n=JSON.parse(e);if(!n||typeof n!=`object`||!Array.isArray(n.pillars))throw Error(`Invalid mandala JSON`);let r=A(n);r.isSample=!1,r.isCloud=!1,s(r),O(`success`,`「${r.authorName||t.name}」のデータを読み込みました。`)}catch{O(`error`,`JSONファイルの形式が正しくありません。マンダラチャートで保存したファイルを選択してください。`)}},Ht=async e=>{if(!e||e.length===0)return;let t=[],n=0;for(let r of Array.from(e))try{let e=await r.text(),i=JSON.parse(e);if(i&&typeof i==`object`&&Array.isArray(i.pillars)){let e=A(i,`imported-${Date.now()}-${Math.random().toString(36).slice(2,7)}`);e.authorName||=r.name.replace(/\.json$/i,``),e.isSample=!1,e.isCloud=!1,t.push(e)}else n++}catch{n++}t.length>0?(l(e=>{let n=new Map;return e.forEach(e=>n.set(e.id,e)),t.forEach(e=>n.set(e.id,e)),Array.from(n.values())}),O(`success`,`${t.length}名分のJSONファイルをローカル一覧に読み込みました。${n>0?`（${n}件は形式不正のためスキップ）`:``}`)):n>0&&O(`error`,`読み込める目標データ（JSON）が見つかりませんでした。`)},Ut=()=>{let e={...A(o),id:o.id||`member-${Date.now()}`,authorName:o.authorName.trim()||`自分の目標シート`,mainTitle:o.mainTitle.trim()||`タイトル未設定`,deadline:o.deadline.trim()||`期限未設定`,isSample:!1,isCloud:!1,updatedAt:new Date().toISOString().slice(0,10)};l(t=>{let n=t.filter(t=>t.id!==e.id);return[e,...n]}),a(`local`),t(`board`),O(`success`,`「${e.authorName}」をローカル一覧へ保存しました。`)},Wt=()=>{l(e=>e.filter(e=>!e.isSample)),O(`success`,`サンプルデータを消去しました。`)},j=()=>{l(e=>{let t=e.filter(e=>!e.isSample);return[...lt.map(e=>A({...e,isCloud:!1},e.id)),...t]}),O(`success`,`サンプルデータ（3名分）を再表示しました。`)},Gt=(e,t)=>{e===`local`?l(e=>e.filter(e=>e.id!==t)):d(e=>e.filter(e=>e.id!==t)),qe?.id===t&&qe?.mode===e&&Xe(null)},Kt=(e,t,n)=>{let r=e=>e.map(e=>{if(e.id!==t)return e;let r=[...e.completedPillars];return r[n]=!r[n],{...e,completedPillars:r,updatedAt:new Date().toISOString().slice(0,10)}});e===`local`?l(r):d(r)},qt=async()=>{try{await navigator.clipboard.writeText(xt),we(!0),setTimeout(()=>we(!1),2500)}catch{}},Jt=()=>{let e=new Blob([xt],{type:`text/plain;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`コード.gs`,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(t)},Yt=()=>{let e=me.trim();if(e&&!Pt(e))O(`error`,`URLは https://script.google.com/macros/s/.../exec 形式で入力してください。`);else{try{e?localStorage.setItem(gt,e):localStorage.removeItem(gt)}catch{}p(e),pe(!1),O(`success`,e?`GASウェブアプリURLを保存しました。クラウド同期が利用できます。`:`GAS URL設定をクリアしました。`)}},Xt=i===`local`?c:u,Zt=(0,C.useMemo)(()=>{let e=new Set;return Xt.forEach(t=>{let n=(t.mainTitle||``).trim();n&&e.add(n)}),Array.from(e)},[Xt]),Qt=(0,C.useMemo)(()=>Xt.filter(e=>!(Ee!==`all`&&Ct(e.authorName)!==Ee||D!==`all`&&(e.mainTitle||``).trim()!==D)),[Xt,Ee,D]),M=jt(o.completedPillars),$t=o.actions[Ne]||[``,``,``],en=c.some(e=>e.isSample),N=qe&&(qe.mode===`local`?c:u).find(e=>e.id===qe.id)||null;return(0,k.jsxs)(`div`,{className:`mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-6`,children:[(0,k.jsxs)(`div`,{className:`no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-200 pb-4`,children:[(0,k.jsxs)(`div`,{className:`grid grid-cols-2 sm:inline-flex p-1 rounded-lg bg-slate-200/80 gap-1`,role:`tablist`,"aria-label":`マンダラチャート機能切り替え`,children:[(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":e===`editor`,onClick:()=>t(`editor`),className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${e===`editor`?`bg-white text-slate-900 shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:[(0,k.jsx)(Le,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`自分のシートを作成・編集`})]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":e===`board`,onClick:wt,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${e===`board`?`bg-white text-slate-900 shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:[(0,k.jsx)(tt,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`部内みんなの目標・進捗一覧`})]})]}),(0,k.jsx)(`div`,{className:`flex flex-wrap items-center justify-between lg:justify-end gap-2`,children:(0,k.jsxs)(`button`,{type:`button`,onClick:()=>{_e(f),pe(!0)},className:`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(Ue,{className:`w-3.5 h-3.5 text-cyan-700`,"aria-hidden":`true`}),`GAS連携設定・コード.gs`]})})]}),Re&&(0,k.jsxs)(`div`,{role:`status`,className:`no-print mt-4 flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-medium border ${Re.type===`success`?`bg-emerald-50 text-emerald-900 border-emerald-200`:`bg-red-50 text-red-900 border-red-200`}`,children:[Re.type===`success`?(0,k.jsx)(he,{className:`w-4 h-4 text-emerald-700 shrink-0`,"aria-hidden":`true`}):(0,k.jsx)(ge,{className:`w-4 h-4 text-red-700 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:Re.text})]}),e===`editor`&&(0,k.jsxs)(`div`,{className:`mt-5 space-y-5`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-4 space-y-3.5`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:`1. 基本情報の入力（共通）`}),(0,k.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 text-xs text-slate-600`,children:[(0,k.jsx)(Ke,{className:`w-4 h-4 text-emerald-700 shrink-0`,"aria-hidden":`true`}),`本名・メール不要（ニックネームのみ）`]})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-3 gap-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`mandala-author`,className:`block text-xs font-semibold text-slate-700 mb-1`,children:`学年＋活動名（ニックネーム）`}),(0,k.jsx)(`input`,{id:`mandala-author`,type:`text`,value:o.authorName,onChange:e=>s(t=>({...t,authorName:e.target.value})),placeholder:`例：1年_ハル`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`mandala-title`,className:`block text-xs font-semibold text-slate-700 mb-1`,children:`メインタイトル`}),(0,k.jsx)(`input`,{id:`mandala-title`,type:`text`,value:o.mainTitle,onChange:e=>s(t=>({...t,mainTitle:e.target.value})),placeholder:`例：VALORANT / チーム全体`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`mandala-deadline`,className:`block text-xs font-semibold text-slate-700 mb-1`,children:`目標期限`}),(0,k.jsx)(`input`,{id:`mandala-deadline`,type:`text`,value:o.deadline,onChange:e=>s(t=>({...t,deadline:e.target.value})),placeholder:`例：2027年 夏のSTAGE:0まで`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`})]})]})]}),(0,k.jsxs)(`div`,{className:`no-print rounded-xl border border-slate-200 bg-white p-4 space-y-4`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-3.5`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:`2. 保存・書き出し方法を選択`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`端末・JSONファイルで扱うか、Googleスプレッドシートへクラウド保存するかを選びます`})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-2 sm:inline-flex p-1 rounded-lg bg-slate-100 border border-slate-200 gap-1`,role:`tablist`,"aria-label":`保存方法の切り替え`,children:[(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":n===`local`,onClick:()=>r(`local`),className:`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${n===`local`?`bg-slate-900 text-white shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:[(0,k.jsx)(Oe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`ローカル保存`})]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":n===`cloud`,onClick:()=>r(`cloud`),className:`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${n===`cloud`?`bg-emerald-600 text-white shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:[(0,k.jsx)(xe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`クラウド保存`})]})]})]}),n===`local`&&(0,k.jsxs)(`div`,{className:`space-y-3`,children:[(0,k.jsx)(`p`,{className:`text-xs text-slate-600`,children:`入力内容は自動保存されます。下のボタンから「ローカル一覧」への登録や、JSONファイルとしての書き出し・再読み込みができます。`}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:Ut,className:`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(ve,{className:`w-4 h-4`,"aria-hidden":`true`}),`ローカル一覧へ保存`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>Nt(o),className:`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(Ce,{className:`w-4 h-4`,"aria-hidden":`true`}),`JSON形式で書き出す`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>at.current?.click(),className:`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(et,{className:`w-4 h-4`,"aria-hidden":`true`}),`JSONを読み込んで編集`]}),(0,k.jsx)(`input`,{ref:at,type:`file`,accept:`.json,application/json`,onChange:Vt,className:`hidden`})]})]}),n===`cloud`&&(0,k.jsxs)(`div`,{className:`space-y-3`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,k.jsx)(`p`,{className:`text-xs text-slate-600`,children:`「4桁編集キー（他人の上書き防止）」と「自校専用のパスコード」を入力して、自校スプレッドシートへ保存します（他校データは混ざりません）。`}),!h&&!m&&(0,k.jsx)(`button`,{type:`button`,onClick:()=>{_e(f),pe(!0)},className:`text-xs font-semibold text-cyan-700 hover:underline text-left shrink-0`,children:`※GAS URLが未設定です（設定を開く）`})]}),te&&b&&(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900`,children:[(0,k.jsxs)(`span`,{children:[`接続中の学校：`,(0,k.jsx)(`strong`,{children:b}),`（パスコードは端末に記憶済み）`]}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>{ut(!0),O(`success`,`パスコードと接続先情報を解除しました。`)},className:`font-semibold text-emerald-800 hover:text-red-700 underline`,children:`パスコード変更・解除`})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-12 gap-3 items-end`,children:[(0,k.jsxs)(`div`,{className:`md:col-span-4`,children:[(0,k.jsxs)(`label`,{htmlFor:`mandala-edit-key`,className:`flex items-center gap-1 text-xs font-semibold text-slate-700 mb-1`,children:[(0,k.jsx)(Ae,{className:`w-3.5 h-3.5 text-emerald-700`,"aria-hidden":`true`}),`4桁編集キー（上書き防止用）`]}),(0,k.jsxs)(`div`,{className:`relative`,children:[(0,k.jsx)(`input`,{id:`mandala-edit-key`,type:ae?`text`:`password`,inputMode:`numeric`,maxLength:4,value:re,onChange:e=>x(e.target.value.replace(/[^0-9]/g,``).slice(0,4)),placeholder:`半角数字4桁（例：1234）`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-3 pr-10 py-2 text-base sm:text-sm font-mono-tabular text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>oe(e=>!e),"aria-label":ae?`編集キーを隠す`:`編集キーを表示`,className:`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800`,children:ae?(0,k.jsx)(Te,{className:`w-4 h-4`}):(0,k.jsx)(T,{className:`w-4 h-4`})})]})]}),(0,k.jsxs)(`div`,{className:`md:col-span-4`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between mb-1`,children:[(0,k.jsxs)(`label`,{htmlFor:`mandala-passcode`,className:`flex items-center gap-1 text-xs font-semibold text-slate-700`,children:[(0,k.jsx)(je,{className:`w-3.5 h-3.5 text-emerald-700`,"aria-hidden":`true`}),`自校専用のパスコード`]}),te&&(0,k.jsx)(`button`,{type:`button`,onClick:()=>{ut(!0),O(`success`,`端末に記憶していたパスコードを解除しました。`)},className:`text-[11px] text-slate-500 hover:text-red-600 underline`,children:`記憶を解除`})]}),(0,k.jsxs)(`div`,{className:`relative`,children:[(0,k.jsx)(`input`,{id:`mandala-passcode`,type:ie?`text`:`password`,value:g,onChange:e=>_(e.target.value),placeholder:te?`記憶済み（変更時は再入力）`:`各校専用のパスコード`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white pl-3 pr-10 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>S(e=>!e),"aria-label":ie?`パスコードを隠す`:`パスコードを表示`,className:`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800`,children:ie?(0,k.jsx)(Te,{className:`w-4 h-4`}):(0,k.jsx)(T,{className:`w-4 h-4`})})]})]}),(0,k.jsx)(`div`,{className:`md:col-span-4`,children:(0,k.jsx)(`button`,{type:`button`,disabled:se,onClick:ft,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-emerald-600 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors`,children:se?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ve,{className:`w-4 h-4 animate-spin`,"aria-hidden":`true`}),`クラウド保存中...`]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(be,{className:`w-4 h-4`,"aria-hidden":`true`}),`クラウドに保存する`]})})})]})]})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-4 space-y-4`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,k.jsxs)(`div`,{className:`flex items-baseline gap-2`,children:[(0,k.jsx)(`span`,{className:`text-xs font-semibold text-slate-600`,children:`現在の達成率`}),(0,k.jsxs)(`span`,{className:`text-lg font-bold font-mono-tabular text-emerald-700`,children:[M.completed,`/`,M.total,` 達成 - `,M.percent,`%`]})]}),(0,k.jsx)(`span`,{className:`text-xs text-slate-500`,children:`周囲8マスの「達成」チェックを入れると自動で進捗が更新されます`})]}),(0,k.jsx)(`div`,{className:`h-2.5 w-full rounded-full bg-slate-200 overflow-hidden`,role:`progressbar`,"aria-valuenow":M.percent,"aria-valuemin":0,"aria-valuemax":100,children:(0,k.jsx)(`div`,{className:`h-full bg-emerald-600 transition-all duration-300`,style:{width:`${M.percent}%`}})}),(0,k.jsxs)(`div`,{className:`no-print pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>Mt(o),className:`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0`,children:[(0,k.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`このシートを掲示用に印刷（PDF保存）`]}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5 ml-auto`,children:[ct.map((e,t)=>(0,k.jsx)(`button`,{type:`button`,onClick:()=>Ft(t),className:`px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0`,children:t===0?`見本：大会初戦突破`:`見本：個人成長`},e.id)),(0,k.jsxs)(`button`,{type:`button`,onClick:It,className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0`,children:[(0,k.jsx)(He,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`白紙にする`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:Bt,className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0`,children:[Fe?(0,k.jsx)(he,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,k.jsx)(Se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Fe?`コピー済`:`テキストコピー`]})]})]})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start`,children:[(0,k.jsx)(`div`,{className:`lg:col-span-7`,children:(0,k.jsx)(`div`,{className:`grid grid-cols-3 gap-1.5 sm:gap-3`,children:Array.from({length:9}).map((e,t)=>{if(t===4)return(0,k.jsxs)(`div`,{className:`rounded-lg bg-slate-900 text-white p-2 sm:p-3 flex flex-col justify-between min-h-[116px] sm:min-h-[138px] border border-slate-900`,children:[(0,k.jsx)(`span`,{className:`text-[10px] sm:text-[11px] font-medium text-cyan-300 tracking-wide`,children:`大目標（核）`}),(0,k.jsx)(`textarea`,{"aria-label":`マンダラチャートの大目標`,value:o.centerGoal,onChange:e=>s(t=>({...t,centerGoal:e.target.value})),rows:3,className:`mt-1 w-full resize-none bg-transparent text-center text-xs sm:text-sm font-bold text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 rounded p-0.5 sm:p-1`}),(0,k.jsxs)(`span`,{className:`text-[10px] text-slate-400 text-center font-mono-tabular`,children:[M.completed,`/`,M.total,` 達成`]})]},`center`);let n=kt[t],r=Ne===n,i=!!o.completedPillars[n],a=(o.actions[n]||[]).filter(e=>e.trim().length>0).length;return(0,k.jsxs)(`div`,{onClick:()=>Pe(n),className:`cursor-pointer rounded-lg p-2 sm:p-3 flex flex-col justify-between min-h-[116px] sm:min-h-[138px] border transition-colors ${i?r?`bg-emerald-100/90 border-emerald-600 ring-2 ring-emerald-500/40`:`bg-emerald-50 border-emerald-400 hover:border-emerald-500`:r?`bg-cyan-50/70 border-cyan-600 ring-1 ring-cyan-600`:`bg-white border-slate-200 hover:border-slate-300`}`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-1 text-[10px] sm:text-[11px] font-mono-tabular`,children:[(0,k.jsxs)(`span`,{className:i?`text-emerald-800 font-semibold`:`text-slate-500`,children:[`要素`,n+1,` · `,a,`/3`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:e=>{e.stopPropagation(),Rt(n)},"aria-label":`要素 ${n+1} の達成状態を切り替え`,"aria-pressed":i,className:`no-print inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] sm:text-[11px] font-semibold transition-colors ${i?`bg-emerald-600 text-white hover:bg-emerald-700`:`bg-slate-100 text-slate-600 hover:bg-slate-200`}`,children:[i?(0,k.jsx)(Je,{className:`w-3 h-3 shrink-0`,"aria-hidden":`true`}):(0,k.jsx)(Ye,{className:`w-3 h-3 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`hidden sm:inline`,children:i?`達成`:`未達`})]})]}),(0,k.jsx)(`textarea`,{"aria-label":`要素 ${n+1}`,value:o.pillars[n]||``,onChange:e=>Lt(n,e.target.value),onFocus:()=>Pe(n),rows:2,className:`mt-1 w-full resize-none bg-transparent text-[11px] sm:text-sm leading-snug font-semibold placeholder:text-slate-400 focus:outline-none ${i?`text-emerald-950`:`text-slate-900`}`}),(0,k.jsxs)(`div`,{className:`flex items-center justify-between text-[10px] sm:text-[11px] no-print`,children:[(0,k.jsx)(`span`,{className:i?`text-emerald-700 font-semibold`:`text-cyan-700 font-medium`,children:r?`編集中`:`詳細`}),i&&(0,k.jsx)(`span`,{className:`sm:hidden text-emerald-700 font-semibold`,children:`達成済み`})]})]},t)})})}),(0,k.jsxs)(`div`,{className:`lg:col-span-5 rounded-lg border border-slate-200 bg-white p-4 sm:p-5`,children:[(0,k.jsxs)(`div`,{className:`flex items-start justify-between gap-3 border-b border-slate-100 pb-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`p`,{className:`text-xs font-mono-tabular text-cyan-700 font-medium`,children:[`要素 `,Ne+1,` の具体アクション`]}),(0,k.jsx)(`h5`,{className:`text-base font-bold text-slate-900 mt-0.5`,children:o.pillars[Ne]||`要素 ${Ne+1}`})]}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>Rt(Ne),className:`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${o.completedPillars[Ne]?`bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700`:`bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100`}`,children:o.completedPillars[Ne]?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Je,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`達成済み`]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ye,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`達成にする`]})})]}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mt-3 leading-relaxed`,children:`選んだ要素を達成するために、日々の部活や自宅で実行できる「具体的な数値・頻度が入った行動」を3つ設定しましょう。`}),(0,k.jsx)(`div`,{className:`mt-4 space-y-3`,children:[0,1,2].map(e=>(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{htmlFor:`mandala-action-${Ne}-${e}`,className:`block text-xs font-medium text-slate-700 mb-1`,children:[`行動アクション `,e+1]}),(0,k.jsx)(`input`,{id:`mandala-action-${Ne}-${e}`,type:`text`,value:$t[e]||``,onChange:t=>zt(Ne,e,t.target.value),placeholder:`例：練習開始前に15分の基礎ウォームアップ`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`})]},e))})]})]})]}),e===`board`&&(0,k.jsxs)(`div`,{className:`mt-5 space-y-4`,children:[(0,k.jsxs)(`div`,{className:`no-print rounded-xl border border-slate-200 bg-white p-4 space-y-4`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-3.5`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:`一覧の表示・管理ソースを切り替え`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`端末内のJSONファイル管理と、Googleスプレッドシートのクラウド一覧を切り替えます`})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-2 sm:inline-flex p-1 rounded-lg bg-slate-100 border border-slate-200 gap-1`,role:`tablist`,"aria-label":`一覧ソースの切り替え`,children:[(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":i===`local`,onClick:()=>pt(`local`),className:`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${i===`local`?`bg-slate-900 text-white shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:[(0,k.jsx)(Oe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsxs)(`span`,{children:[`ローカル一覧（`,c.length,`）`]})]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":i===`cloud`,onClick:()=>pt(`cloud`),className:`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors ${i===`cloud`?`bg-emerald-600 text-white shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:[(0,k.jsx)(xe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsxs)(`span`,{children:[`クラウド一覧（`,u.length,`）`]})]})]})]}),i===`local`&&(0,k.jsx)(`div`,{onDragOver:e=>{e.preventDefault(),Ge(!0)},onDragLeave:()=>Ge(!1),onDrop:e=>{e.preventDefault(),Ge(!1),Ht(e.dataTransfer.files)},className:`rounded-xl border-2 border-dashed p-4 transition-colors ${We?`border-cyan-600 bg-cyan-50/70`:`border-slate-300 bg-slate-50/60`}`,children:(0,k.jsxs)(`div`,{className:`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`,children:[(0,k.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,k.jsx)(`div`,{className:`rounded-lg bg-white border border-slate-200 p-2.5 shrink-0`,children:(0,k.jsx)(E,{className:`w-5 h-5 text-cyan-700`,"aria-hidden":`true`})}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h5`,{className:`text-sm font-bold text-slate-900`,children:`JSONファイルのインポート（複数選択・ドラッグ＆ドロップ対応）`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mt-0.5 leading-relaxed`,children:`Discord等で集めた部員のJSONファイルを複数まとめて読み込み、ローカル一覧として管理・印刷できます。`})]})]}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 shrink-0`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>ot.current?.click(),className:`inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(et,{className:`w-4 h-4`,"aria-hidden":`true`}),`JSONファイルをインポート`]}),(0,k.jsx)(`input`,{ref:ot,type:`file`,multiple:!0,accept:`.json,application/json`,onChange:e=>{Ht(e.target.files),e.target.value=``},className:`hidden`}),en?(0,k.jsxs)(`button`,{type:`button`,onClick:Wt,className:`inline-flex items-center gap-1.5 px-3 py-2 min-h-[42px] text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(Ze,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`サンプルをクリア`]}):(0,k.jsxs)(`button`,{type:`button`,onClick:j,className:`inline-flex items-center gap-1.5 px-3 py-2 min-h-[42px] text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(He,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`サンプルを再表示`]})]})]})}),i===`cloud`&&(0,k.jsxs)(`div`,{className:`rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3`,children:[(0,k.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,k.jsx)(`div`,{className:`rounded-lg bg-white border border-emerald-200 p-2.5 shrink-0`,children:(0,k.jsx)(xe,{className:`w-5 h-5 text-emerald-700`,"aria-hidden":`true`})}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,k.jsx)(`h5`,{className:`text-sm font-bold text-slate-900`,children:`クラウド同期（自校スプレッドシート限定）`}),b&&te&&(0,k.jsxs)(`span`,{className:`text-xs font-semibold text-emerald-800 bg-emerald-100 border border-emerald-200 rounded px-2 py-0.5`,children:[`接続先：`,b]})]}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mt-0.5 leading-relaxed`,children:h||m?`自校専用のパスコードを入力して「同期を更新」を押すと、自校のシートのみを取得します（他校データは表示されません）。${de?`（最終同期：${de}）`:``}`:`GASのウェブアプリURLが未設定です。右上の「GAS連携設定・コード.gs」からURLを設定してください。`})]})]}),(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0`,children:[(0,k.jsxs)(`div`,{className:`relative`,children:[(0,k.jsx)(`input`,{type:ie?`text`:`password`,"aria-label":`クラウド一覧取得用の自校専用パスコード`,value:g,onChange:e=>_(e.target.value),placeholder:te?`パスコード（記憶済み）`:`自校専用のパスコード`,className:`w-full sm:w-52 min-h-[42px] rounded-lg border border-slate-300 bg-white pl-3 pr-9 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>S(e=>!e),"aria-label":ie?`パスコードを隠す`:`パスコードを表示`,className:`absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800`,children:ie?(0,k.jsx)(Te,{className:`w-4 h-4`}):(0,k.jsx)(T,{className:`w-4 h-4`})})]}),(0,k.jsxs)(`button`,{type:`button`,disabled:le,onClick:()=>dt(!1),className:`inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] text-xs sm:text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-60 transition-colors whitespace-nowrap`,children:[(0,k.jsx)(Ve,{className:`w-4 h-4 ${le?`animate-spin`:``}`,"aria-hidden":`true`}),le?`同期中...`:`同期を更新`]}),te&&(0,k.jsx)(`button`,{type:`button`,onClick:()=>{ut(!0),O(`success`,`パスコードと一覧キャッシュを解除しました。別校のパスコードを入力できます。`)},className:`inline-flex items-center justify-center px-3 py-2 min-h-[42px] text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap`,children:`パスコード変更・解除`})]})]}),v&&g.trim()!==v&&(0,k.jsx)(`p`,{className:`text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2`,children:`パスコードが変更されています。「同期を更新」を押すと新しい学校のシート一覧へ切り替わります。`})]})]}),(0,k.jsxs)(`div`,{className:`no-print rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3`,children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,k.jsxs)(`span`,{className:`inline-flex items-center gap-1 text-xs font-semibold text-slate-600 mr-1`,children:[(0,k.jsx)(De,{className:`w-3.5 h-3.5 text-cyan-700`,"aria-hidden":`true`}),`学年：`]}),[`all`,`1年`,`2年`,`3年`,`その他`].map(e=>(0,k.jsx)(`button`,{type:`button`,onClick:()=>ke(e),className:`px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${Ee===e?`bg-slate-900 text-white border-slate-900`:`bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100`}`,children:e===`all`?`すべて`:e},e))]}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,k.jsx)(`label`,{htmlFor:`board-title-select`,className:`text-xs font-semibold text-slate-600 whitespace-nowrap`,children:`タイトル：`}),(0,k.jsxs)(`select`,{id:`board-title-select`,value:D,onChange:e=>Me(e.target.value),className:`min-h-[36px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-cyan-600 focus:outline-none`,children:[(0,k.jsx)(`option`,{value:`all`,children:`すべてのタイトル`}),Zt.map(e=>(0,k.jsx)(`option`,{value:e,children:e},e))]}),(0,k.jsxs)(`span`,{className:`text-xs font-mono-tabular text-slate-500 ml-1`,children:[`表示 `,Qt.length,` / `,Xt.length,`件`]})]})]}),Qt.length===0?(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-8 text-center`,children:[(0,k.jsx)(`p`,{className:`text-sm font-semibold text-slate-800`,children:i===`cloud`&&u.length===0?`クラウド一覧にまだデータがありません`:`条件に一致する目標シートはありません`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-500 mt-1`,children:i===`cloud`?`上の欄に「部内共通パスコード」を入力して「同期を更新」を押してください。`:`「JSONファイルをインポート」または「サンプルを再表示」、絞り込みの解除をお試しください。`})]}):(0,k.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4`,children:Qt.map(e=>{let t=jt(e.completedPillars);return(0,k.jsxs)(`div`,{onClick:()=>{Xe({mode:i,id:e.id}),$e(0)},role:`button`,tabIndex:0,onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),Xe({mode:i,id:e.id}),$e(0))},className:`group cursor-pointer rounded-xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-cyan-500 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`div`,{className:`flex items-start justify-between gap-2`,children:[(0,k.jsxs)(`div`,{className:`min-w-0`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-1.5 text-xs text-slate-500`,children:[(0,k.jsx)(`span`,{className:`truncate font-medium text-cyan-700`,children:e.mainTitle||`タイトル未設定`}),e.isSample&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{className:`text-slate-400`,children:`サンプル`})]})]}),(0,k.jsx)(`h4`,{className:`mt-1 text-base font-bold text-slate-900 truncate`,children:e.authorName||`名前未設定`}),(0,k.jsxs)(`p`,{className:`text-xs text-slate-500 mt-0.5 truncate`,children:[`目標期限：`,e.deadline||`未設定`]})]}),(0,k.jsx)(`button`,{type:`button`,onClick:t=>{t.stopPropagation(),Gt(i,e.id)},"aria-label":`${e.authorName}を一覧表示から削除`,className:`no-print p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0`,children:(0,k.jsx)(Ze,{className:`w-4 h-4`})})]}),(0,k.jsxs)(`div`,{className:`mt-4 flex items-center gap-3.5 rounded-lg border border-slate-100 bg-slate-50/80 p-3`,children:[(0,k.jsx)(`div`,{className:`grid grid-cols-3 gap-1 shrink-0 w-16 h-16 p-1 rounded-md bg-white border border-slate-200`,"aria-label":`8マスの達成状況ミニマップ`,children:Array.from({length:9}).map((t,n)=>{if(n===4)return(0,k.jsx)(`div`,{className:`rounded-[2px] bg-slate-900`,title:e.centerGoal},`m-center`);let r=kt[n],i=!!e.completedPillars[r];return(0,k.jsx)(`div`,{title:`${e.pillars[r]||`要素${r+1}`}：${i?`達成`:`未達成`}`,className:`rounded-[2px] ${i?`bg-emerald-500`:`bg-slate-200`}`},n)})}),(0,k.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,k.jsx)(`p`,{className:`text-[11px] font-medium text-slate-500`,children:`中心の大目標`}),(0,k.jsx)(`p`,{className:`text-sm font-bold text-slate-900 line-clamp-2 whitespace-pre-line leading-snug mt-0.5`,children:e.centerGoal})]})]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,k.jsxs)(`span`,{className:`font-mono-tabular font-semibold text-emerald-700`,children:[t.completed,`/`,t.total,` 達成 - `,t.percent,`%`]}),(0,k.jsx)(`span`,{className:`text-cyan-700 font-medium group-hover:underline`,children:`詳細・印刷`})]}),(0,k.jsx)(`div`,{className:`h-2 w-full rounded-full bg-slate-200 overflow-hidden`,children:(0,k.jsx)(`div`,{className:`h-full bg-emerald-600 transition-all duration-300`,style:{width:`${t.percent}%`}})})]})]},e.id)})})]}),N&&qe&&(0,k.jsx)(`div`,{className:`no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-6`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`modal-sheet-title`,onClick:()=>Xe(null),children:(0,k.jsxs)(`div`,{className:`w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-4 sm:p-6`,onClick:e=>e.stopPropagation(),children:[(0,k.jsxs)(`div`,{className:`flex items-start justify-between gap-4 border-b border-slate-200 pb-4`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-2 text-xs text-cyan-700 font-medium`,children:[(0,k.jsx)(`span`,{children:N.mainTitle||`タイトル未設定`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsxs)(`span`,{children:[`期限：`,N.deadline||`未設定`]}),N.updatedAt&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsxs)(`span`,{className:`text-slate-500`,children:[`更新：`,N.updatedAt]})]})]}),(0,k.jsxs)(`h4`,{id:`modal-sheet-title`,className:`text-lg sm:text-xl font-bold text-slate-900 mt-1`,children:[N.authorName||`名前未設定`,` の目標マンダラチャート`]})]}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>Xe(null),"aria-label":`モーダルを閉じる`,className:`p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors`,children:(0,k.jsx)(nt,{className:`w-5 h-5`})})]}),(()=>{let e=jt(N.completedPillars);return(0,k.jsxs)(`div`,{className:`mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4 space-y-3`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,k.jsxs)(`span`,{className:`text-sm font-bold font-mono-tabular text-emerald-700`,children:[`現在の達成率：`,e.completed,`/`,e.total,` 達成 - `,e.percent,`%`]}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>Mt(N),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors`,children:[(0,k.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`このシートを掲示用に印刷（PDF保存）`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>Nt(N),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors`,children:[(0,k.jsx)(Ce,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`JSON保存`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>{s(A(N)),r(qe.mode),t(`editor`),Xe(null),O(`success`,`「${N.authorName}」のシートを編集画面へ読み込みました。`)},className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors`,children:[(0,k.jsx)(Le,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`編集画面に読み込む`]})]})]}),(0,k.jsx)(`div`,{className:`h-2.5 w-full rounded-full bg-slate-200 overflow-hidden`,children:(0,k.jsx)(`div`,{className:`h-full bg-emerald-600 transition-all duration-300`,style:{width:`${e.percent}%`}})})]})})(),(0,k.jsxs)(`div`,{className:`mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start`,children:[(0,k.jsx)(`div`,{className:`lg:col-span-7 grid grid-cols-3 gap-2`,children:Array.from({length:9}).map((e,t)=>{if(t===4)return(0,k.jsxs)(`div`,{className:`rounded-lg bg-slate-900 text-white p-2.5 sm:p-3 flex flex-col justify-center items-center text-center min-h-[104px]`,children:[(0,k.jsx)(`span`,{className:`text-[10px] text-cyan-300 font-medium`,children:`大目標`}),(0,k.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm font-bold whitespace-pre-line leading-snug`,children:N.centerGoal})]},`m-center`);let n=kt[t],r=!!N.completedPillars[n],i=Qe===n;return(0,k.jsxs)(`div`,{onClick:()=>$e(n),className:`cursor-pointer rounded-lg p-2.5 flex flex-col justify-between min-h-[104px] border transition-colors ${r?i?`bg-emerald-100 border-emerald-600 ring-1 ring-emerald-600`:`bg-emerald-50 border-emerald-400`:i?`bg-cyan-50 border-cyan-600 ring-1 ring-cyan-600`:`bg-white border-slate-200 hover:border-slate-300`}`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-1 text-[10px] font-mono-tabular`,children:[(0,k.jsxs)(`span`,{className:`text-slate-500`,children:[`要素`,n+1]}),(0,k.jsxs)(`button`,{type:`button`,onClick:e=>{e.stopPropagation(),Kt(qe.mode,N.id,n)},className:`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-semibold ${r?`bg-emerald-600 text-white`:`bg-slate-100 text-slate-600 hover:bg-slate-200`}`,children:[r?(0,k.jsx)(Je,{className:`w-3 h-3`,"aria-hidden":`true`}):(0,k.jsx)(Ye,{className:`w-3 h-3`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:r?`達成`:`未達`})]})]}),(0,k.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm font-semibold text-slate-900 leading-snug`,children:N.pillars[n]}),(0,k.jsx)(`span`,{className:`text-[10px] text-cyan-700 font-medium`,children:i?`詳細表示中`:`アクションを見る`})]},t)})}),(0,k.jsxs)(`div`,{className:`lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4`,children:[(0,k.jsxs)(`p`,{className:`text-xs font-mono-tabular text-cyan-700 font-semibold`,children:[`要素 `,Qe+1,` の行動アクション`]}),(0,k.jsx)(`h5`,{className:`text-base font-bold text-slate-900 mt-0.5`,children:N.pillars[Qe]}),(0,k.jsx)(`ul`,{className:`mt-3 space-y-2 text-sm text-slate-700`,children:(N.actions[Qe]||[]).map((e,t)=>(0,k.jsxs)(`li`,{className:`rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm`,children:[(0,k.jsxs)(`span`,{className:`font-mono-tabular text-slate-400 mr-1.5`,children:[t+1,`.`]}),e.trim()||`（未記入）`]},t))})]})]})]})}),w&&(0,k.jsx)(`div`,{className:`no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-6`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`gas-guide-title`,onClick:()=>pe(!1),children:(0,k.jsxs)(`div`,{className:`w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-4 sm:p-6 space-y-5`,onClick:e=>e.stopPropagation(),children:[(0,k.jsxs)(`div`,{className:`flex items-start justify-between gap-4 border-b border-slate-200 pb-4`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-xs font-semibold text-cyan-700`,children:`Googleスプレッドシート クラウド連携`}),(0,k.jsx)(`h4`,{id:`gas-guide-title`,className:`text-lg font-bold text-slate-900 mt-0.5`,children:`GAS設定手順 ＆ コード.gs`})]}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>pe(!1),"aria-label":`閉じる`,className:`p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900`,children:(0,k.jsx)(nt,{className:`w-5 h-5`})})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-cyan-200 bg-cyan-50/40 p-4 space-y-2.5`,children:[(0,k.jsx)(`label`,{htmlFor:`gas-url-input`,className:`block text-xs font-bold text-slate-800`,children:`ウェブアプリURL設定（単一HTML内の定数 GAS_WEB_APP_URL に貼り付けるか、ここからテスト設定）`}),(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row gap-2`,children:[(0,k.jsx)(`input`,{id:`gas-url-input`,type:`url`,value:me,onChange:e=>_e(e.target.value),placeholder:`https://script.google.com/macros/s/.../exec`,className:`flex-1 min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none`}),(0,k.jsx)(`button`,{type:`button`,onClick:Yt,className:`px-4 py-2 min-h-[42px] rounded-lg bg-cyan-600 text-white text-xs sm:text-sm font-semibold hover:bg-cyan-500 whitespace-nowrap`,children:`URLを保存`})]})]}),(0,k.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,k.jsxs)(`h5`,{className:`text-sm font-bold text-slate-900`,children:[`複数校分離の導入手順（`,St.length,`ステップ）`]}),St.map(e=>(0,k.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm`,children:[(0,k.jsxs)(`p`,{className:`font-bold text-slate-900`,children:[(0,k.jsxs)(`span`,{className:`font-mono-tabular text-cyan-700 mr-1.5`,children:[`STEP `,e.step,`.`]}),e.title]}),(0,k.jsx)(`p`,{className:`text-slate-600 mt-1 leading-relaxed`,children:e.detail})]},e.step))]}),(0,k.jsxs)(`div`,{className:`space-y-2`,children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,k.jsx)(`h5`,{className:`text-sm font-bold text-slate-900`,children:`GAS用ソースコード（コード.gs）`}),(0,k.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:qt,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800`,children:[ye?(0,k.jsx)(he,{className:`w-3.5 h-3.5 text-emerald-400`}):(0,k.jsx)(Se,{className:`w-3.5 h-3.5`}),ye?`コピー完了`:`コードをコピー`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:Jt,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100`,children:[(0,k.jsx)(Ce,{className:`w-3.5 h-3.5`}),`コード.gs 保存`]})]})]}),(0,k.jsx)(`pre`,{className:`max-h-64 overflow-auto rounded-xl bg-slate-900 text-slate-100 p-4 text-[11px] leading-relaxed font-mono`,children:`/**
 * 高校eスポーツ部 活動・運営マニュアル（第6章 マンダラチャート）
 * 複数校分離対応・クラウド同期用 Google Apps Script (コード.gs)
 *
 * 【マルチスクール分離＆セキュリティ方針】
 * - 各校専用の「パスコード」と「スプレッドシートID」を SCHOOL_CONFIG で1対1に紐づけます。
 * - リクエスト内の passcode に一致する学校のスプレッドシートのみを
 *   SpreadsheetApp.openById(spreadsheetId) で開き、他校データの参照・混入を完全に防ぎます。
 * - メールアドレス・本名などの個人情報は一切収集しません（「学年＋活動名」のみ）。
 * - 各部員の「4桁編集キー」が一致した場合のみ上書き更新を許可し、他人のデータ改変を防ぎます。
 */

// ★1. 学校別パスコード ＆ スプレッドシートID 設定（SCHOOL_CONFIG）
// キーに「各校専用のパスコード」、値に「その学校専用スプレッドシートのID」を設定してください。
// ※ スプレッドシートIDはURLの \`https://docs.google.com/spreadsheets/d/【ここがID】/edit\` の部分です。
// ※ 配布校が増えた場合はここに行を追加し、「デプロイを管理 ＞ 新しいバージョン」で反映してください。
const SCHOOL_CONFIG = {
  "aoba-esports-2026": {
    schoolLabel: "A校 eスポーツ部",
    spreadsheetId: "1AbCdEfGhIjKlMnOpQrStUvWxYz_SCHOOL_A_ID"
  },
  "midori-high-2026": {
    schoolLabel: "B校 eスポーツ部",
    spreadsheetId: "1ZyXwVuTsRqPoNmLkJiHgFeDcBa_SCHOOL_B_ID"
  }
};

// 各校スプレッドシート内に自動作成されるタブ名
const SHEET_NAME = "部員目標データ";

const HEADERS = [
  "更新日時",
  "活動名",
  "編集キー",
  "メインタイトル",
  "目標期限",
  "中心目標",
  "8マスJSONデータ",
  "達成数",
  "達成率(%)",
  "シートJSON全体"
];

/**
 * パスコードを照合し、対応する自校設定のみを返却（不一致・未設定時はエラー）
 */
function resolveSchoolConfig_(passcode) {
  const code = passcode ? String(passcode).trim() : "";
  if (!code || !Object.prototype.hasOwnProperty.call(SCHOOL_CONFIG, code)) {
    return {
      ok: false,
      code: "PASSCODE_INVALID",
      error: "入力されたパスコードに一致する学校が見つかりません。自校専用の正しいパスコードを入力してください。"
    };
  }

  const entry = SCHOOL_CONFIG[code];
  const spreadsheetId = entry && entry.spreadsheetId ? String(entry.spreadsheetId).trim() : "";
  if (
    !spreadsheetId ||
    spreadsheetId.indexOf("SCHOOL_") !== -1 ||
    spreadsheetId.indexOf("貼り付け") !== -1
  ) {
    return {
      ok: false,
      code: "SPREADSHEET_NOT_CONFIGURED",
      error: "このパスコードに対応するスプレッドシートIDが未設定です。管理者側でコード.gsの SCHOOL_CONFIG を設定してください。"
    };
  }

  return {
    ok: true,
    schoolLabel: entry && entry.schoolLabel ? String(entry.schoolLabel).trim() : "自校シート",
    spreadsheetId: spreadsheetId
  };
}

/**
 * 指定された学校IDのスプレッドシートと保存先タブを取得
 * （タブがなければ作成し、1行目にヘッダーを自動生成）
 */
function getOrCreateSheet_(spreadsheetId) {
  const ss = SpreadsheetApp.openById(spreadsheetId);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0f172a");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 95);
    sheet.setColumnWidth(4, 180);
    sheet.setColumnWidth(5, 160);
    sheet.setColumnWidth(6, 220);
    sheet.setColumnWidth(7, 260);
    sheet.setColumnWidth(8, 85);
    sheet.setColumnWidth(9, 95);
    sheet.setColumnWidth(10, 260);
  }

  const maxRows = Math.max(sheet.getMaxRows(), 2);
  sheet.getRange(2, 2, maxRows - 1, 2).setNumberFormat("@");

  return sheet;
}

function createJsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatNow_() {
  return Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd HH:mm");
}

function doGet(e) {
  try {
    const passcode = (e && e.parameter && e.parameter.passcode)
      ? String(e.parameter.passcode).trim()
      : "";

    const school = resolveSchoolConfig_(passcode);
    if (!school.ok) {
      return createJsonResponse_({
        ok: false,
        code: school.code,
        error: school.error
      });
    }

    const sheet = getOrCreateSheet_(school.spreadsheetId);
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return createJsonResponse_({
        ok: true,
        schoolLabel: school.schoolLabel,
        sheets: [],
        syncedAt: formatNow_()
      });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const sheets = [];

    for (let i = 0; i < values.length; i++) {
      const row = values[i];
      const updatedAt = row[0] ? String(row[0]) : "";
      const authorName = row[1] ? String(row[1]).trim() : "";
      const mainTitle = row[3] ? String(row[3]) : "";
      const deadline = row[4] ? String(row[4]) : "";
      const centerGoal = row[5] ? String(row[5]) : "";
      const cellsJsonStr = row[6] ? String(row[6]) : "{}";
      const fullJsonStr = row[9] ? String(row[9]) : "";

      if (!authorName) continue;

      let parsedCells = {};
      try {
        parsedCells = JSON.parse(cellsJsonStr);
      } catch (err) {
        parsedCells = {};
      }

      let fullObj = {};
      try {
        if (fullJsonStr) fullObj = JSON.parse(fullJsonStr);
      } catch (err) {
        fullObj = {};
      }

      sheets.push({
        id: fullObj.id || ("cloud-" + authorName),
        authorName: authorName,
        mainTitle: mainTitle,
        deadline: deadline,
        centerGoal: centerGoal,
        pillars: Array.isArray(parsedCells.pillars) ? parsedCells.pillars : (fullObj.pillars || []),
        completedPillars: Array.isArray(parsedCells.completedPillars) ? parsedCells.completedPillars : (fullObj.completedPillars || []),
        actions: parsedCells.actions || fullObj.actions || {},
        updatedAt: updatedAt,
        isSample: false,
        isCloud: true
      });
    }

    sheets.reverse();

    return createJsonResponse_({
      ok: true,
      schoolLabel: school.schoolLabel,
      sheets: sheets,
      syncedAt: formatNow_()
    });
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "一覧データの取得中にエラーが発生しました: " + err.message
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse_({
        ok: false,
        code: "BAD_REQUEST",
        error: "送信データが空です。"
      });
    }

    const body = JSON.parse(e.postData.contents);
    const passcode = body.passcode ? String(body.passcode).trim() : "";

    const school = resolveSchoolConfig_(passcode);
    if (!school.ok) {
      return createJsonResponse_({
        ok: false,
        code: school.code,
        error: school.error
      });
    }

    const authorName = body.authorName ? String(body.authorName).trim() : "";
    const editKey = body.editKey ? String(body.editKey).trim() : "";

    if (!authorName) {
      return createJsonResponse_({
        ok: false,
        code: "MISSING_AUTHOR",
        error: "「学年＋活動名（例：1年_ハル）」を入力してください。"
      });
    }

    if (!/^\\d{4}$/.test(editKey)) {
      return createJsonResponse_({
        ok: false,
        code: "INVALID_EDIT_KEY",
        error: "「4桁編集キー」は半角数字4桁（例：1234）で入力してください。"
      });
    }

    const mainTitle = body.mainTitle ? String(body.mainTitle).trim() : "";
    const deadline = body.deadline ? String(body.deadline).trim() : "";
    const centerGoal = body.centerGoal ? String(body.centerGoal) : "";
    const pillars = Array.isArray(body.pillars) ? body.pillars.slice(0, 8) : [];
    const completedPillars = Array.isArray(body.completedPillars)
      ? body.completedPillars.slice(0, 8).map(Boolean)
      : [false, false, false, false, false, false, false, false];
    const actions = (body.actions && typeof body.actions === "object") ? body.actions : {};

    let completedCount = 0;
    for (let i = 0; i < 8; i++) {
      if (completedPillars[i]) completedCount++;
    }
    const achievementRate = Number(((completedCount / 8) * 100).toFixed(1));

    const cellsJson = JSON.stringify({
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions
    });

    const fullSnapshot = JSON.stringify({
      id: body.id || ("cloud-" + authorName),
      authorName: authorName,
      mainTitle: mainTitle,
      deadline: deadline,
      centerGoal: centerGoal,
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions,
      updatedAt: formatNow_()
    });

    const sheet = getOrCreateSheet_(school.spreadsheetId);
    const lastRow = sheet.getLastRow();
    let targetRowIndex = -1;

    if (lastRow > 1) {
      const existingNamesAndKeys = sheet.getRange(2, 2, lastRow - 1, 2).getDisplayValues();
      for (let i = 0; i < existingNamesAndKeys.length; i++) {
        const rowAuthor = String(existingNamesAndKeys[i][0] || "").trim();
        if (rowAuthor === authorName) {
          const rowKey = String(existingNamesAndKeys[i][1] || "").trim();
          if (rowKey !== editKey) {
            return createJsonResponse_({
              ok: false,
              code: "EDIT_KEY_MISMATCH",
              error: "「" + authorName + "」は既に登録されており、4桁編集キーが一致しません。他人のデータ上書き防止のため保存を中止しました。"
            });
          }
          targetRowIndex = i + 2;
          break;
        }
      }
    }

    const nowStr = formatNow_();
    const rowValues = [
      nowStr,
      authorName,
      editKey,
      mainTitle,
      deadline,
      centerGoal,
      cellsJson,
      completedCount + "/8",
      achievementRate,
      fullSnapshot
    ];

    if (targetRowIndex > 0) {
      const range = sheet.getRange(targetRowIndex, 1, 1, HEADERS.length);
      sheet.getRange(targetRowIndex, 2, 1, 2).setNumberFormat("@");
      range.setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "updated",
        schoolLabel: school.schoolLabel,
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データを" + school.schoolLabel + "のシートに上書き保存しました。"
      });
    } else {
      const nextRow = lastRow + 1;
      sheet.getRange(nextRow, 2, 1, 2).setNumberFormat("@");
      sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "created",
        schoolLabel: school.schoolLabel,
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データを" + school.schoolLabel + "のシートに新規登録しました。"
      });
    }
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "保存処理中にエラーが発生しました: " + err.message
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (e2) {}
  }
}`})]})]})}),typeof document<`u`&&rt&&(0,mt.createPortal)((0,k.jsx)(`div`,{id:`mandala-poster-print`,children:(()=>{let e=jt(rt.completedPillars);return(0,k.jsxs)(`div`,{className:`w-full text-slate-900 bg-white`,children:[(0,k.jsxs)(`div`,{className:`flex items-end justify-between border-b-2 border-slate-900 pb-2 mb-2.5`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-[9pt] font-semibold text-cyan-800 tracking-wide`,children:`高校eスポーツ部 目標設定シート（部室掲示用）`}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-x-5 gap-y-1 mt-0.5`,children:[(0,k.jsxs)(`h1`,{className:`text-[16pt] font-bold text-slate-900`,children:[`活動名：`,rt.authorName||`_______________________`]}),(0,k.jsxs)(`p`,{className:`text-[11pt] font-semibold text-slate-800`,children:[`タイトル：`,rt.mainTitle||`__________________`]}),(0,k.jsxs)(`p`,{className:`text-[11pt] font-semibold text-slate-800`,children:[`目標期限：`,rt.deadline||`__________________`]})]})]}),(0,k.jsxs)(`div`,{className:`text-right shrink-0`,children:[(0,k.jsxs)(`p`,{className:`text-[9pt] text-slate-500`,children:[`作成・更新日：`,rt.updatedAt||`____-__-__`]}),(0,k.jsxs)(`p`,{className:`text-[11pt] font-bold font-mono-tabular text-emerald-800`,children:[`達成状況：`,e.completed,`/`,e.total,` 達成（`,e.percent,`%）`]})]})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-3 gap-2`,children:Array.from({length:9}).map((e,t)=>{if(t===4)return(0,k.jsxs)(`div`,{className:`rounded-lg border-2 border-slate-900 bg-slate-900 text-white p-3 flex flex-col justify-center items-center text-center min-h-[126px]`,children:[(0,k.jsx)(`span`,{className:`text-[8.5pt] font-semibold text-cyan-300 tracking-wider`,children:`大目標（コアゴール）`}),(0,k.jsx)(`p`,{className:`mt-1.5 text-[14pt] font-bold whitespace-pre-line leading-snug`,children:rt.centerGoal})]},`poster-center`);let n=kt[t],r=!!rt.completedPillars[n],i=rt.actions[n]||[``,``,``];return(0,k.jsx)(`div`,{className:`rounded-lg border p-2.5 flex flex-col justify-between min-h-[126px] ${r?`border-emerald-600 bg-emerald-50/70`:`border-slate-400 bg-white`}`,children:(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-2 border-b border-slate-200 pb-1 mb-1`,children:[(0,k.jsxs)(`span`,{className:`text-[10pt] font-bold text-slate-900 leading-tight`,children:[n+1,`. `,rt.pillars[n]||`要素 ${n+1}`]}),(0,k.jsx)(`span`,{className:`text-[10pt] font-mono-tabular font-bold shrink-0`,children:r?`☑ 達成`:`□ 達成`})]}),(0,k.jsx)(`ul`,{className:`space-y-1 text-[8.5pt] text-slate-800 leading-snug`,children:[0,1,2].map(e=>{let t=(i[e]||``).trim();return(0,k.jsxs)(`li`,{className:`flex items-start gap-1`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular shrink-0`,children:`□`}),t?(0,k.jsx)(`span`,{children:t}):(0,k.jsx)(`span`,{className:`flex-1 border-b border-dotted border-slate-400 h-3.5 inline-block`})]},e)})})]})},t)})}),(0,k.jsxs)(`div`,{className:`mt-2.5 rounded-lg border border-slate-500 p-2.5 bg-white`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between text-[9.5pt] font-bold text-slate-800 mb-1.5`,children:[(0,k.jsx)(`span`,{children:`手書きメモ・振り返り・コーチや仲間からのコメント欄`}),(0,k.jsx)(`span`,{className:`text-[8pt] font-normal text-slate-500`,children:`壁に貼った後もペンで直接記入・更新できます`})]}),(0,k.jsxs)(`div`,{className:`space-y-3.5 pt-1`,children:[(0,k.jsx)(`div`,{className:`border-b border-dashed border-slate-400 h-3`}),(0,k.jsx)(`div`,{className:`border-b border-dashed border-slate-400 h-3`}),(0,k.jsx)(`div`,{className:`border-b border-dashed border-slate-400 h-3`})]})]})]})})()}),document.body)]})},It=`hs_esports_handover_items_v1`,Lt=`hs_esports_handover_checks_v1`,Rt=`hs_esports_handover_notes_v1`,zt=`【学校・部の固有情報 引き継ぎメモ欄】
・部室PCの設定・管理情報の保管場所：
・公式Discordサーバー管理者アカウント保有者：
・大会エントリー窓口メールアドレス・書類保管場所：`,Bt=()=>{let[e,t]=(0,C.useState)(()=>{try{let e=localStorage.getItem(It);if(e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}return pt}),[n,r]=(0,C.useState)(()=>{try{let e=localStorage.getItem(Lt);return e?JSON.parse(e):{}}catch{return{}}}),[i,a]=(0,C.useState)(()=>{try{return localStorage.getItem(Rt)??zt}catch{return zt}}),[o,s]=(0,C.useState)(!1),[c,l]=(0,C.useState)(`PC・機材メンテナンス`),[u,d]=(0,C.useState)(``),[f,p]=(0,C.useState)(``),[m,h]=(0,C.useState)(``),[g,_]=(0,C.useState)(``),[v,y]=(0,C.useState)(null),[b,ee]=(0,C.useState)({category:``,label:``,owner:``,detail:``});(0,C.useEffect)(()=>{try{localStorage.setItem(It,JSON.stringify(e))}catch{}},[e]),(0,C.useEffect)(()=>{try{localStorage.setItem(Lt,JSON.stringify(n))}catch{}},[n]),(0,C.useEffect)(()=>{try{localStorage.setItem(Rt,i)}catch{}},[i]);let te=e=>{v!==e&&r(t=>({...t,[e]:!t[e]}))},ne=()=>{r({})},re=()=>{t(pt),r({}),y(null),s(!1)},x=e=>{e.preventDefault();let n=f.trim();if(!n)return;let r=c===`__custom__`?u.trim()||`学校独自の確認項目`:c,i={id:`custom-${Date.now()}`,category:r,label:n,owner:m.trim()||`部長・顧問`,detail:g.trim()||`自校の運用ルールに合わせて確認してください。`};t(e=>[...e,i]),p(``),h(``),_(``),d(``),s(!1)},ie=e=>{y(e.id),ee({category:e.category,label:e.label,owner:e.owner,detail:e.detail})},S=e=>{b.label.trim()&&(t(t=>t.map(t=>t.id===e?{...t,category:b.category.trim()||t.category,label:b.label.trim(),owner:b.owner.trim()||`未設定`,detail:b.detail.trim()}:t)),y(null))},ae=e=>{t(t=>t.filter(t=>t.id!==e)),r(t=>{let n={...t};return delete n[e],n}),v===e&&y(null)},oe=e.filter(e=>n[e.id]).length,se=e.length,ce=se>0?Math.round(oe/se*100):0,le=Array.from(new Set(e.map(e=>e.category)));return(0,k.jsxs)(`div`,{className:`mt-6 space-y-6`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-xs font-medium text-slate-600`,children:`引き継ぎ・定例点検の完了状況（項目の追加・編集・削除が可能）`}),(0,k.jsxs)(`div`,{className:`flex items-baseline gap-2 mt-1`,children:[(0,k.jsxs)(`span`,{className:`text-2xl font-bold font-mono-tabular text-slate-900`,children:[oe,` / `,se]}),(0,k.jsxs)(`span`,{className:`text-sm font-medium text-emerald-700 font-mono-tabular`,children:[`（達成率 `,ce,`%）`]})]})]}),(0,k.jsxs)(`div`,{className:`no-print flex flex-wrap items-center gap-2`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>s(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0`,children:[(0,k.jsx)(ze,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`項目を追加する`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:ne,className:`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0`,children:[(0,k.jsx)(He,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`チェック解除`]}),(0,k.jsx)(`button`,{type:`button`,onClick:re,className:`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0`,children:`標準項目に戻す`})]})]}),(0,k.jsx)(`div`,{className:`mt-3 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden`,role:`progressbar`,"aria-valuenow":ce,"aria-valuemin":0,"aria-valuemax":100,children:(0,k.jsx)(`div`,{className:`h-full bg-emerald-600 transition-all duration-300`,style:{width:`${ce}%`}})})]}),o&&(0,k.jsxs)(`form`,{onSubmit:x,className:`no-print rounded-xl border border-cyan-300 bg-cyan-50/40 p-4 sm:p-5 space-y-4`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:`新しい引き継ぎ項目を追加`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>s(!1),className:`text-slate-500 hover:text-slate-800 p-1`,"aria-label":`追加フォームを閉じる`,children:(0,k.jsx)(nt,{className:`w-4 h-4`})})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`new-check-category`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`カテゴリ`}),(0,k.jsxs)(`select`,{id:`new-check-category`,value:c,onChange:e=>l(e.target.value),className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-600 focus:outline-none`,children:[Array.from(new Set([...le,`学校独自の確認項目`])).map(e=>(0,k.jsx)(`option`,{value:e,children:e},e)),(0,k.jsx)(`option`,{value:`__custom__`,children:`＋ 新しいカテゴリ名を入力`})]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`new-check-owner`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`担当（例：顧問教員・部長）`}),(0,k.jsx)(`input`,{id:`new-check-owner`,type:`text`,value:m,onChange:e=>h(e.target.value),placeholder:`例：部長・副部長`,className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-600 focus:outline-none`})]})]}),c===`__custom__`&&(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`new-check-custom-cat`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`新しいカテゴリ名`}),(0,k.jsx)(`input`,{id:`new-check-custom-cat`,type:`text`,value:u,onChange:e=>d(e.target.value),placeholder:`例：文化祭・イベント運営`,className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-600 focus:outline-none`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`new-check-label`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`確認項目名（必須）`}),(0,k.jsx)(`input`,{id:`new-check-label`,type:`text`,required:!0,value:f,onChange:e=>p(e.target.value),placeholder:`例：活動教室の鍵の返却ルールと施錠担当の確認`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{htmlFor:`new-check-detail`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`補足説明・手順メモ`}),(0,k.jsx)(`textarea`,{id:`new-check-detail`,rows:2,value:g,onChange:e=>_(e.target.value),placeholder:`具体的な引き継ぎ手順や確認場所を記入してください`,className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none`})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-end gap-2`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>s(!1),className:`px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100`,children:`キャンセル`}),(0,k.jsx)(`button`,{type:`submit`,className:`px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800`,children:`リストに追加`})]})]}),e.length===0?(0,k.jsx)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600`,children:`チェック項目がありません。「項目を追加する」または「標準項目に戻す」から項目を設定してください。`}):(0,k.jsx)(`div`,{className:`space-y-6`,children:le.map(t=>{let r=e.filter(e=>e.category===t);return(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white overflow-hidden print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`border-b border-slate-200 bg-slate-50/80 px-4 py-3 sm:px-5 flex items-center justify-between`,children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:t}),(0,k.jsxs)(`span`,{className:`text-xs font-mono-tabular text-slate-500`,children:[r.filter(e=>n[e.id]).length,` / `,r.length,` 完了`]})]}),(0,k.jsx)(`ul`,{className:`divide-y divide-slate-100`,children:r.map(e=>{let t=!!n[e.id];return v===e.id?(0,k.jsxs)(`li`,{className:`p-4 sm:p-5 bg-cyan-50/30 space-y-3`,children:[(0,k.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{className:`block text-xs font-medium text-slate-700 mb-1`,children:`カテゴリ`}),(0,k.jsx)(`input`,{type:`text`,value:b.category,onChange:e=>ee(t=>({...t,category:e.target.value})),className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{className:`block text-xs font-medium text-slate-700 mb-1`,children:`担当`}),(0,k.jsx)(`input`,{type:`text`,value:b.owner,onChange:e=>ee(t=>({...t,owner:e.target.value})),className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900`})]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{className:`block text-xs font-medium text-slate-700 mb-1`,children:`確認項目`}),(0,k.jsx)(`input`,{type:`text`,value:b.label,onChange:e=>ee(t=>({...t,label:e.target.value})),className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{className:`block text-xs font-medium text-slate-700 mb-1`,children:`補足説明`}),(0,k.jsx)(`textarea`,{rows:2,value:b.detail,onChange:e=>ee(t=>({...t,detail:e.target.value})),className:`w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900`})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-end gap-2`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>y(null),className:`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100`,children:[(0,k.jsx)(nt,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`取消`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>S(e.id),className:`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500`,children:[(0,k.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`保存`]})]})]},e.id):(0,k.jsxs)(`li`,{className:`flex items-start gap-2 px-4 py-3.5 sm:px-5 transition-colors ${t?`bg-emerald-50/40`:`hover:bg-slate-50`}`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>te(e.id),className:`flex-1 min-w-0 text-left flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 rounded`,children:[(0,k.jsx)(`span`,{className:`mt-0.5 shrink-0 text-slate-400`,children:t?(0,k.jsx)(Je,{className:`w-5 h-5 text-emerald-600`,"aria-hidden":`true`}):(0,k.jsx)(Ye,{className:`w-5 h-5 text-slate-400`,"aria-hidden":`true`})}),(0,k.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-2 gap-y-1`,children:[(0,k.jsx)(`span`,{className:`text-sm font-semibold ${t?`line-through text-slate-500`:`text-slate-900`}`,children:e.label}),(0,k.jsxs)(`span`,{className:`text-xs text-slate-500`,children:[`担当：`,e.owner]})]}),e.detail&&(0,k.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed`,children:e.detail})]})]}),(0,k.jsxs)(`div`,{className:`no-print flex items-center gap-1 shrink-0 ml-2`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>ie(e),"aria-label":`「${e.label}」を編集`,className:`p-2 rounded-lg text-slate-400 hover:text-cyan-700 hover:bg-cyan-50 transition-colors`,children:(0,k.jsx)(Re,{className:`w-4 h-4`})}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>ae(e.id),"aria-label":`「${e.label}」を削除`,className:`p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors`,children:(0,k.jsx)(Ze,{className:`w-4 h-4`})})]})]},e.id)})})]},t)})}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 mb-2`,children:[(0,k.jsx)(Ee,{className:`w-4 h-4 text-cyan-700`,"aria-hidden":`true`}),(0,k.jsx)(`label`,{htmlFor:`handover-memo`,className:`text-sm font-bold text-slate-900`,children:`顧問・部長 引き継ぎメモ（保管場所・連絡窓口の記録）`})]}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mb-3`,children:`顧問の先生の異動や世代交代時に必要な自校固有の情報（書類の保管場所・PC設定・連絡窓口など）を自由に記録し、印刷して職員室や部室ファイルに保管できます。`}),(0,k.jsx)(`textarea`,{id:`handover-memo`,rows:5,value:i,onChange:e=>a(e.target.value),className:`w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 text-base sm:text-sm text-slate-800 leading-relaxed focus:border-cyan-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600/20`})]})]})},Vt={ios:{label:`iPhone / iPad（App Store）`,url:`https://apps.apple.com/jp/app/discord-talk-chat-hang-out/id985746746`,note:`iOS公式アプリストアへ移動します`},android:{label:`Android（Google Play）`,url:`https://play.google.com/store/apps/details?id=com.discord`,note:`Google Playストアへ移動します`},pc:{label:`PC版（公式ダウンロードページ）`,url:`https://discord.com/download`,note:`Windows / Mac用インストーラーを取得できます`}},Ht=()=>{let[e,t]=(0,C.useState)(`pc`);(0,C.useEffect)(()=>{let e=navigator.userAgent||``;/iPhone|iPad|iPod/i.test(e)?t(`ios`):/Android/i.test(e)?t(`android`):t(`pc`)},[]);let n=Vt[e];return(0,k.jsxs)(`div`,{className:`rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-4 sm:p-6 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`,children:[(0,k.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,k.jsx)(`p`,{className:`text-xs font-semibold text-cyan-700`,children:`まずはここから · 連絡・活動ツールの準備`}),(0,k.jsx)(`h2`,{className:`mt-1 text-base sm:text-lg font-bold text-slate-900`,children:`Discord（ディスコード）公式ダウンロード`}),(0,k.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed`,children:`部内の連絡、出欠報告、作戦会議には「Discord」を使用します。まだインストールしていない場合は、お使いの端末に合わせて公式ページ・各ストアから入手してください。`})]}),(0,k.jsxs)(`div`,{className:`no-print shrink-0`,children:[(0,k.jsxs)(`a`,{href:n.url,target:`_blank`,rel:`noopener noreferrer`,className:`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-500 transition-colors`,children:[e===`pc`?(0,k.jsx)(Fe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}):(0,k.jsx)(qe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`この端末用にダウンロード`}),(0,k.jsx)(we,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`})]}),(0,k.jsxs)(`p`,{className:`mt-1.5 text-[11px] text-slate-500 text-center sm:text-left`,children:[`自動判定：`,n.label]})]})]}),(0,k.jsxs)(`div`,{className:`hidden print:block mt-3 text-xs text-slate-700 space-y-1`,children:[(0,k.jsx)(`p`,{children:`PC版公式：https://discord.com/download`}),(0,k.jsx)(`p`,{children:`iOS（App Store）：https://apps.apple.com/jp/app/discord-talk-chat-hang-out/id985746746`}),(0,k.jsx)(`p`,{children:`Android（Google Play）：https://play.google.com/store/apps/details?id=com.discord`})]})]})},Ut=()=>{let[e,t]=(0,C.useState)(``),[n,r]=(0,C.useState)({noRealName:!1,readable:!1,cleanMeaning:!1,shortEnough:!1}),i=e.trim(),a=i.length===0,o=i.length>=2&&i.length<=14,s=n.noRealName&&n.readable&&n.cleanMeaning&&n.shortEnough&&!a;return(0,k.jsxs)(`div`,{className:`mt-5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-5 print-avoid-break`,children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:`活動名（プレイヤーネーム）決定セルフチェック`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mt-1`,children:`候補の名前を入力して、大会公式配信や他校との交流で使っても安全・適切か確認しましょう。`}),(0,k.jsxs)(`div`,{className:`mt-3 flex flex-col sm:flex-row gap-2.5 sm:gap-3 items-stretch sm:items-center`,children:[(0,k.jsx)(`input`,{type:`text`,value:e,onChange:e=>t(e.target.value),placeholder:`候補を入力（例：Sora / Kaito / Haru）`,"aria-label":`プレイヤーネーム候補`,className:`flex-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`}),(0,k.jsxs)(`div`,{className:`text-xs font-mono-tabular px-3 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 whitespace-nowrap`,children:[`文字数：`,i.length,`文字 `,!a&&(o?`（適正）`:`（2〜14文字推奨）`)]})]}),(0,k.jsx)(`div`,{className:`mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm`,children:[{key:`noRealName`,label:`本名（フルネーム・個人特定できる番号）を含んでいない`},{key:`readable`,label:`実況・解説者や初対面の部員が声に出して読みやすい`},{key:`cleanMeaning`,label:`差別語・攻撃的表現・不適切なスラングを含まない`},{key:`shortEnough`,label:`英語・日本語とも入力しやすく、コール時に呼びやすい`}].map(e=>(0,k.jsxs)(`label`,{className:`flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3 min-h-[44px] cursor-pointer hover:bg-slate-50 transition-colors`,children:[(0,k.jsx)(`input`,{type:`checkbox`,checked:n[e.key],onChange:t=>r(n=>({...n,[e.key]:t.target.checked})),className:`mt-0.5 h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-600 shrink-0`}),(0,k.jsx)(`span`,{className:`text-slate-700 leading-snug`,children:e.label})]},e.key))}),i.length>0&&(0,k.jsx)(`div`,{className:`mt-3 flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium ${s?`bg-emerald-50 text-emerald-800 border border-emerald-200`:`bg-amber-50 text-amber-900 border border-amber-200`}`,children:s?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(Ke,{className:`w-4 h-4 text-emerald-700 shrink-0`,"aria-hidden":`true`}),(0,k.jsxs)(`span`,{children:[`「`,i,`」はすべての安全基準を満たしています。先輩・顧問に共有して確定しましょう。`]})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)($e,{className:`w-4 h-4 text-amber-700 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`4つのチェック項目すべてを確認してから活動名として登録してください。`})]})})]})},Wt=()=>{let[e,t]=(0,C.useState)(`1年`),[n,r]=(0,C.useState)(`タロウ`),[i,a]=(0,C.useState)(!1),o=`${e}_${n.trim()||`活動名`}`;return(0,k.jsxs)(`div`,{className:`mt-5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-5 print-avoid-break`,children:[(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:`サーバーニックネーム生成・確認ツール`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mt-1`,children:`部のDiscordサーバーに入ったら、以下のルール通りに「サーバーニックネーム」を変更してください。`}),(0,k.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end`,children:[(0,k.jsxs)(`div`,{className:`sm:col-span-3`,children:[(0,k.jsx)(`label`,{htmlFor:`discord-grade`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`学年・立場`}),(0,k.jsxs)(`select`,{id:`discord-grade`,value:e,onChange:e=>t(e.target.value),className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`,children:[(0,k.jsx)(`option`,{value:`1年`,children:`1年`}),(0,k.jsx)(`option`,{value:`2年`,children:`2年`}),(0,k.jsx)(`option`,{value:`3年`,children:`3年`}),(0,k.jsx)(`option`,{value:`顧問`,children:`顧問`})]})]}),(0,k.jsxs)(`div`,{className:`sm:col-span-5`,children:[(0,k.jsx)(`label`,{htmlFor:`discord-actname`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`活動名（プレイヤーネーム）`}),(0,k.jsx)(`input`,{id:`discord-actname`,type:`text`,value:n,onChange:e=>r(e.target.value),placeholder:`例：タロウ`,className:`w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20`})]}),(0,k.jsxs)(`div`,{className:`sm:col-span-4 flex items-center justify-between gap-2 rounded-lg border border-cyan-600/40 bg-white px-3.5 py-2 min-h-[44px]`,children:[(0,k.jsxs)(`div`,{className:`min-w-0`,children:[(0,k.jsx)(`span`,{className:`block text-[11px] text-slate-500`,children:`設定する表示名`}),(0,k.jsx)(`span`,{className:`block truncate text-sm font-bold font-mono-tabular text-slate-900`,children:o})]}),(0,k.jsxs)(`button`,{type:`button`,onClick:async()=>{try{await navigator.clipboard.writeText(o),a(!0),setTimeout(()=>a(!1),2e3)}catch{}},className:`no-print inline-flex items-center gap-1 px-3 py-2 min-h-[36px] text-xs font-medium rounded-md bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0`,children:[i?(0,k.jsx)(he,{className:`w-3.5 h-3.5 text-emerald-400`,"aria-hidden":`true`}):(0,k.jsx)(Se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),i?`完了`:`コピー`]})]})]})]})},j=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`);function Gt(){let e=Kt(),t=new Blob([e],{type:`text/html;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`esports-club-manual.html`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n)}function Kt(){let e=pt;try{let t=localStorage.getItem(`hs_esports_handover_items_v1`);if(t){let n=JSON.parse(t);Array.isArray(n)&&n.length>0&&(e=n)}}catch{}let t=it.map(e=>`
      <a href="#${e.id}" class="toc-link" data-audiences="${e.audiences.join(`,`)}">
        <span class="toc-num">${j(e.number)}</span>
        <span class="toc-title">${j(e.shortTitle)}</span>
      </a>`).join(`
`),n=at.map(e=>`
      <tr>
        <td class="mono"><strong>${j(e.keys)}</strong></td>
        <td>${j(e.action)}</td>
        <td>${j(e.usage)}</td>
      </tr>`).join(`
`),r=ot.map(e=>`
      <div class="subcard">
        <div class="meta-line"><strong class="mono">${j(e.day)}</strong> · ${j(e.focus)}</div>
        <p>${j(e.operation)}</p>
      </div>`).join(`
`),i=O.map(e=>`
      <div class="subcard">
        <h4>${j(e.category)}</h4>
        <div class="rule-grid">
          <div>
            <div class="label-ng">禁止事項（NG例）</div>
            <p>${j(e.ngExamples)}</p>
          </div>
          <div>
            <div class="label-ok">部としての基準（OK例）</div>
            <p>${j(e.okStandards)}</p>
          </div>
        </div>
        <p class="rule-impact"><strong>違反時の影響：</strong>${j(e.consequence)}</p>
      </div>`).join(`
`),a=st.map(e=>`
      <tr>
        <td class="mono"><strong>${j(e.period)}</strong></td>
        <td><strong>${j(e.phase)}</strong></td>
        <td>${j(e.studentTask)}</td>
        <td>${j(e.advisorTask)}</td>
      </tr>`).join(`
`),o=ut.map(e=>`
      <div class="subcard">
        <h4>${j(e.category)}</h4>
        <table>
          <thead><tr><th>チャンネル名</th><th>種別</th><th>運用ルール</th></tr></thead>
          <tbody>
            ${e.channels.map(e=>`<tr><td class="mono"><strong>${j(e.name)}</strong></td><td class="mono">${j(e.type)}</td><td>${j(e.rule)}</td></tr>`).join(``)}
          </tbody>
        </table>
      </div>`).join(`
`),s=dt.map(e=>`
      <div class="subcard">
        <div class="meta-line"><span class="mono">STEP ${j(e.step)}</span> · ${j(e.subtitle)}</div>
        <h4>${j(e.title)}</h4>
        <p>${j(e.detail)}</p>
        <p class="tip"><strong>実践のポイント：</strong>${j(e.actionTip)}</p>
      </div>`).join(`
`),c=ft.map(e=>`
      <div class="subcard" style="padding:0;overflow:hidden;">
        <div style="background:#0f172a;color:#fff;padding:12px 16px;">
          <div class="mono" style="font-size:12px;color:#67e8f9;font-weight:700;">${j(e.dayLabel)} · ${j(e.theme)}</div>
          <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">${j(e.goal)}</div>
        </div>
        <div class="table-wrap">
          <table style="margin:0;">
            <thead><tr><th>時間</th><th>対応ステップ</th><th>内容・進め方</th></tr></thead>
            <tbody>
              ${e.blocks.map(e=>`<tr>
                    <td class="mono" style="white-space:nowrap;"><strong>${j(e.time)}</strong><br><span class="muted">${j(e.duration)}</span></td>
                    <td class="mono" style="white-space:nowrap;color:#0891b2;font-weight:700;">${j(e.steps)}</td>
                    <td><strong>${j(e.activity)}</strong><br>${j(e.detail)}</td>
                  </tr>`).join(``)}
            </tbody>
          </table>
        </div>
      </div>`).join(`
`),l=JSON.stringify(e).replace(/</g,`\\u003c`),u=JSON.stringify(ct).replace(/</g,`\\u003c`),d=JSON.stringify(lt).replace(/</g,`\\u003c`),f=JSON.stringify(xt).replace(/</g,`\\u003c`),p=JSON.stringify(St).replace(/</g,`\\u003c`);return`<!doctype html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>高校eスポーツ部 活動・運営マニュアル（保存版）</title>
  <style>
    :root {
      --navy: #0f172a;
      --slate-800: #1e293b;
      --slate-600: #475569;
      --slate-500: #64748b;
      --border: #e2e8f0;
      --bg: #f8fafc;
      --white: #ffffff;
      --cyan: #0891b2;
      --emerald: #059669;
      --red: #dc2626;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", -apple-system, sans-serif;
      background: var(--bg);
      color: var(--navy);
      line-height: 1.7;
    }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; }
    header.topbar {
      position: sticky; top: 0; z-index: 30;
      background: var(--navy); color: var(--white);
      border-bottom: 1px solid var(--slate-800);
      padding: 12px 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 24px;
    }
    .brand { font-weight: 700; font-size: 16px; white-space: nowrap; }
    .topnav { display: flex; gap: 20px; font-size: 13px; }
    .topnav a { color: #cbd5e1; text-decoration: none; white-space: nowrap; }
    .topnav a:hover { color: #ffffff; text-decoration: underline; }
    .btn-primary {
      background: var(--cyan); color: #ffffff; border: none; border-radius: 8px;
      padding: 8px 14px; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; min-height: 40px;
    }
    .btn-dark {
      background: var(--navy); color: #ffffff; border: none; border-radius: 8px;
      padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; min-height: 40px;
    }
    .btn-emerald {
      background: #ecfdf5; color: #065f46; border: 1px solid #6ee7b7; border-radius: 8px;
      padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; min-height: 40px;
    }
    .btn-secondary {
      background: var(--white); color: var(--navy); border: 1px solid #cbd5e1; border-radius: 8px;
      padding: 7px 12px; font-size: 12px; font-weight: 600; cursor: pointer; min-height: 36px;
    }
    .hero {
      background: var(--navy); color: var(--white); padding: 36px 24px 32px;
    }
    .hero-inner { max-width: 1180px; margin: 0 auto; }
    .hero-meta { font-size: 12px; color: #67e8f9; margin-bottom: 10px; }
    .hero h1 { margin: 0 0 12px; font-size: clamp(24px, 3.6vw, 38px); line-height: 1.25; }
    .hero p { margin: 0; color: #cbd5e1; max-width: 760px; font-size: 15px; }
    .discord-banner {
      background: var(--white); border: 1px solid #a5f3fc; border-radius: 14px; padding: 20px 24px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
    }
    .discord-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 11px 18px; border-radius: 8px; border: 1px solid var(--border);
      background: #f8fafc; color: var(--navy); text-decoration: none; font-size: 13px; font-weight: 600;
      min-height: 44px; text-align: center; white-space: nowrap;
    }
    .discord-btn.primary { background: var(--cyan); color: #ffffff; border-color: var(--cyan); }
    .table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .filter-bar {
      max-width: 1180px; margin: 20px auto 0; padding: 0 24px;
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    }
    .filter-btn {
      padding: 8px 14px; border-radius: 8px; border: 1px solid var(--border);
      background: var(--white); color: var(--slate-600); font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .filter-btn.active {
      background: var(--navy); color: var(--white); border-color: var(--navy);
    }
    .layout {
      max-width: 1180px; margin: 24px auto 64px; padding: 0 24px;
      display: grid; grid-template-columns: 260px 1fr; gap: 28px; align-items: start;
    }
    aside.sidebar {
      position: sticky; top: 72px; background: var(--white);
      border: 1px solid var(--border); border-radius: 12px; padding: 16px;
    }
    .sidebar-title { font-size: 12px; font-weight: 700; color: var(--slate-500); margin: 0 0 10px; }
    .toc-link {
      display: flex; gap: 8px; padding: 7px 10px; border-radius: 6px;
      text-decoration: none; color: var(--slate-800); font-size: 13px;
    }
    .toc-link:hover { background: var(--bg); color: var(--cyan); }
    .toc-num { font-weight: 700; color: var(--cyan); min-width: 44px; }
    main { display: flex; flex-direction: column; gap: 28px; min-width: 0; }
    section.chapter {
      background: var(--white); border: 1px solid var(--border);
      border-radius: 14px; padding: 28px 32px;
    }
    section.chapter.hidden { display: none; }
    .chapter-kicker { font-size: 12px; color: var(--cyan); font-weight: 600; margin-bottom: 6px; }
    section.chapter h2 { margin: 0 0 16px; font-size: 22px; border-bottom: 1px solid var(--border); padding-bottom: 12px; }
    section.chapter h3 { margin: 24px 0 10px; font-size: 17px; color: var(--navy); }
    section.chapter h4 { margin: 0 0 8px; font-size: 15px; color: var(--navy); }
    p { margin: 0 0 12px; font-size: 15px; color: #334155; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 16px 0; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 16px 0; }
    .subcard {
      border: 1px solid var(--border); border-radius: 10px; padding: 16px; background: #fbfdff; margin-bottom: 12px;
    }
    .meta-line { font-size: 12px; color: var(--cyan); font-weight: 600; margin-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13.5px; }
    th, td { border: 1px solid var(--border); padding: 10px 12px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; font-weight: 700; color: var(--navy); }
    .rule-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px; }
    .label-ng { font-size: 12px; font-weight: 700; color: var(--red); margin-bottom: 4px; }
    .label-ok { font-size: 12px; font-weight: 700; color: var(--emerald); margin-bottom: 4px; }
    .rule-impact { font-size: 13px; background: #fef2f2; border: 1px solid #fecaca; padding: 8px 12px; border-radius: 6px; color: #991b1b; }
    .tip { font-size: 13.5px; background: #ecfeff; border: 1px solid #a5f3fc; padding: 8px 12px; border-radius: 6px; color: #155e75; }
    .advisor-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 10px; padding: 16px 20px; margin-top: 16px; }

    /* Enhanced Mandala Workspace */
    .m-shell { border: 1px solid var(--border); border-radius: 12px; background: #f8fafc; padding: 16px; margin-top: 16px; }
    .m-tabs { display: inline-flex; background: #e2e8f0; border-radius: 8px; padding: 4px; gap: 4px; flex-wrap: wrap; }
    .m-tab { border: none; background: transparent; padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; color: var(--slate-600); cursor: pointer; min-height: 40px; }
    .m-tab.active { background: var(--white); color: var(--navy); box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    .m-toast { margin-top: 12px; padding: 10px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; display: none; }
    .m-toast.ok { display: block; background: #ecfdf5; border: 1px solid #6ee7b7; color: #065f46; }
    .m-toast.err { display: block; background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
    .m-meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 14px; }
    .m-label { display: block; font-size: 12px; font-weight: 700; color: var(--slate-800); margin-bottom: 4px; }
    .m-input { width: 100%; border: 1px solid #cbd5e1; border-radius: 8px; padding: 9px 11px; font-family: inherit; font-size: 14px; min-height: 42px; }
    .m-progress-box { background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 12px; }
    .m-bar-bg { width: 100%; height: 10px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-top: 8px; }
    .m-bar-fill { height: 100%; background: var(--emerald); transition: width 0.25s; }
    .m-toolbar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid #f1f5f9; align-items: center; }
    .m-workspace { display: grid; grid-template-columns: 7fr 5fr; gap: 16px; margin-top: 14px; align-items: start; }
    .mandala-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .mandala-cell { border: 1px solid var(--border); border-radius: 8px; padding: 10px; background: var(--white); min-height: 118px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; }
    .mandala-cell.selected { border-color: var(--cyan); background: #ecfeff; box-shadow: 0 0 0 1px var(--cyan); }
    .mandala-cell.done { border-color: #10b981; background: #ecfdf5; }
    .mandala-cell.done.selected { border-color: #059669; background: #d1fae5; box-shadow: 0 0 0 1px #059669; }
    .mandala-center { background: var(--navy); color: var(--white); border-color: var(--navy); cursor: default; }
    .mandala-cell textarea {
      width: 100%; border: none; background: transparent; resize: none;
      font-family: inherit; font-size: 13px; font-weight: 600; color: inherit; outline: none; margin-top: 4px;
    }
    .cell-top { display: flex; align-items: center; justify-content: space-between; gap: 4px; font-size: 11px; }
    .cell-check-btn { border: 1px solid #cbd5e1; background: #f1f5f9; color: #334155; border-radius: 5px; padding: 2px 7px; font-size: 11px; font-weight: 700; cursor: pointer; }
    .cell-check-btn.done { background: var(--emerald); color: #fff; border-color: var(--emerald); }
    .m-detail-panel { background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 16px; }

    /* Team Progress Board */
    .cloud-box { border: 1px solid #a5f3fc; border-radius: 12px; background: var(--white); padding: 14px 16px; margin-top: 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .filter-strip { border: 1px solid var(--border); border-radius: 12px; background: var(--white); padding: 12px 14px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .grade-chip { padding: 6px 10px; border-radius: 6px; border: 1px solid var(--border); background: #f8fafc; color: #334155; font-size: 12px; font-weight: 600; cursor: pointer; }
    .grade-chip.active { background: var(--navy); color: #fff; border-color: var(--navy); }
    .dropzone { border: 2px dashed #cbd5e1; border-radius: 12px; background: var(--white); padding: 18px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .dropzone.drag { border-color: var(--cyan); background: #ecfeff; }
    .board-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 14px; }
    .board-card { border: 1px solid var(--border); border-radius: 12px; background: var(--white); padding: 16px; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
    .board-card:hover { border-color: var(--cyan); }
    .minimap { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; width: 60px; height: 60px; padding: 4px; border: 1px solid var(--border); border-radius: 6px; background: var(--white); flex-shrink: 0; }
    .mini-sq { border-radius: 2px; background: #e2e8f0; }
    .mini-sq.done { background: #10b981; }
    .mini-sq.center { background: var(--navy); }
    .privacy-note { background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 8px 12px; font-size: 12px; color: #334155; margin-top: 14px; }
    .panel-card { background: var(--white); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin-top: 12px; }
    .mode-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: #f1f5f9; border: 1px solid var(--border); border-radius: 10px; padding: 4px; margin-top: 8px; }
    .mode-btn { border: none; background: transparent; border-radius: 8px; padding: 10px 12px; text-align: left; cursor: pointer; min-height: 44px; color: var(--slate-600); transition: background 0.15s, color 0.15s; }
    .mode-btn strong { display: block; font-size: 13px; color: inherit; }
    .mode-btn span { display: block; font-size: 11px; opacity: 0.85; margin-top: 2px; }
    .mode-btn.active-local { background: var(--navy); color: var(--white); box-shadow: 0 1px 2px rgba(15,23,42,0.12); }
    .mode-btn.active-cloud { background: var(--emerald); color: var(--white); box-shadow: 0 1px 2px rgba(5,150,105,0.16); }
    .mode-subpanel { border-radius: 10px; padding: 14px; margin-top: 12px; }
    .mode-subpanel.local { background: #f8fafc; border: 1px solid var(--border); }
    .mode-subpanel.cloud { background: #ecfdf5; border: 1px solid #a7f3d0; }
    .m-auth-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 10px; align-items: end; }
    .m-auth-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; }
    .btn-sync { background: var(--emerald); color: #fff; border: none; border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 700; cursor: pointer; min-height: 42px; }
    .btn-sync:disabled { opacity: 0.6; cursor: not-allowed; }
    pre.gas-pre { background: #0f172a; color: #f1f5f9; border-radius: 10px; padding: 14px; overflow: auto; max-height: 260px; font-size: 11px; line-height: 1.5; }

    /* Modal */
    .modal-backdrop { position: fixed; inset: 0; z-index: 60; background: rgba(15,23,42,0.6); display: none; align-items: center; justify-content: center; padding: 16px; }
    .modal-backdrop.open { display: flex; }
    .modal-box { background: var(--white); border-radius: 14px; max-width: 900px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 22px; }

    /* Poster Print Container */
    #mandala-poster-print { display: none; }

    .check-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .check-item {
      display: flex; gap: 12px; align-items: flex-start; justify-content: space-between; padding: 12px;
      border: 1px solid var(--border); border-radius: 8px; background: var(--white); margin-bottom: 8px;
    }
    .check-main { display: flex; gap: 10px; align-items: flex-start; flex: 1; cursor: pointer; }
    .check-title { font-weight: 600; font-size: 14px; }
    .check-detail { font-size: 13px; color: var(--slate-600); margin-top: 2px; }
    .check-actions { display: flex; gap: 6px; flex-shrink: 0; }
    .add-form { border: 1px solid #67e8f9; background: #ecfeff; border-radius: 10px; padding: 14px; margin-bottom: 14px; display: none; }
    .add-form.open { display: block; }
    .field { width: 100%; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 10px; font-family: inherit; font-size: 13px; margin-bottom: 8px; }
    .muted { font-weight: 400; color: var(--slate-500); font-size: 12px; }
    textarea.memo { width: 100%; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; font-family: inherit; font-size: 14px; }
    @media (max-width: 900px) {
      .layout { grid-template-columns: 1fr; padding: 0 14px; margin: 16px auto 48px; }
      aside.sidebar { position: static; }
      .grid-3, .grid-2, .rule-grid, .m-meta-grid, .m-auth-grid, .m-auth-grid-2, .mode-switch, .m-workspace, .board-grid { grid-template-columns: 1fr; }
      .topnav { display: none; }
      header.topbar { padding: 10px 14px; gap: 10px; }
      .brand { font-size: 14px; overflow: hidden; text-overflow: ellipsis; }
      .hero { padding: 24px 14px; }
      .filter-bar { padding: 0 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .filter-btn { padding: 10px 8px; font-size: 12px; text-align: center; }
      section.chapter { padding: 18px 16px; border-radius: 12px; }
      .discord-banner { padding: 16px; }
      .m-shell { padding: 12px; }
      .mandala-cell { min-height: 98px; padding: 8px; }
    }
    @media print {
      @page { size: A4; margin: 14mm; }
      body { background: #fff; font-size: 10.5pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      header.topbar, aside.sidebar, .filter-bar, .no-print, .check-actions { display: none !important; }
      .layout { display: block; max-width: 100%; margin: 0; padding: 0; }
      section.chapter { display: block !important; border: 1px solid #cbd5e1; margin-bottom: 16px; padding: 18px; }
      .subcard, .check-item { break-inside: avoid; }
      #mandala-poster-print { display: none !important; }
      body.print-mandala-poster .app-shell { display: none !important; }
      body.print-mandala-poster #mandala-poster-print { display: block !important; }
    }
  </style>
</head>
<body>
  <div class="app-shell">
  <header class="topbar">
    <div class="brand">高校eスポーツ部 運営・活動マニュアル</div>
    <nav class="topnav">
      <a href="#chapter-1">理念と規律</a>
      <a href="#chapter-4">入部・Discord</a>
      <a href="#chapter-5">大会・目標</a>
      <a href="#chapter-8">練習・引継ぎ</a>
    </nav>
    <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
      <a href="#chapter-6" class="btn-emerald" style="display:inline-flex;align-items:center;text-decoration:none;background:#059669;color:#fff;border-color:#059669;">マンダラ作成</a>
      <button class="btn-primary" onclick="window.print()">印刷 / PDF保存</button>
    </div>
  </header>

  <div class="hero">
    <div class="hero-inner">
      <div class="hero-meta">部員・新入生・顧問教員 共通ハンドブック · 自主運営＆引き継ぎ対応</div>
      <h1>高校eスポーツ部<br />活動・運営マニュアル</h1>
      <p>入部準備からコンプライアンス規範、全国大会に向けた目標設計、顧問の先生や部長が交代しても各校でスムーズに運用・引き継ぎできる標準ガイドです。</p>
    </div>
  </div>

  <div class="filter-bar no-print">
    <button class="filter-btn active" data-filter="all">すべて表示（全9章）</button>
    <button class="filter-btn" data-filter="member">部員向けガイド</button>
    <button class="filter-btn" data-filter="onboarding">入部準備・Discordマニュアル</button>
    <button class="filter-btn" data-filter="advisor">顧問・運営引き継ぎガイド</button>
  </div>

  <div class="layout">
    <aside class="sidebar">
      <p class="sidebar-title">目次（全9章）</p>
      ${t}
    </aside>

    <main>
      <div class="discord-banner">
        <div style="max-width:620px;">
          <div class="chapter-kicker">まずはここから · 連絡・活動ツールの準備</div>
          <h2 style="margin:0 0 8px;font-size:18px;border:none;padding:0;">Discord（ディスコード）公式ダウンロード</h2>
          <p style="margin:0;">部内の連絡、出欠報告、作戦会議には「Discord」を使用します。お使いの端末に合わせて公式ページ・各ストアから入手してください。</p>
        </div>
        <div class="no-print" style="flex-shrink:0;">
          <a id="discord-auto-dl" class="discord-btn primary" href="https://discord.com/download" target="_blank" rel="noopener noreferrer">この端末用にダウンロード</a>
          <div id="discord-auto-label" class="muted" style="margin-top:6px;text-align:center;">自動判定：PC版（公式ダウンロードページ）</div>
        </div>
      </div>

      <section id="chapter-1" class="chapter" data-audiences="member,advisor">
        <div class="chapter-kicker">第1章 · 理念と価値</div>
        <h2>eスポーツとは？（部の理念と価値）</h2>
        <p>eスポーツ（エレクトロニック・スポーツ）は、単なる「暇つぶしの遊び」ではありません。明確なルールと礼儀（スポーツマンシップ）のもとで勝敗を競い、仲間とリアルで顔を合わせて作戦を練り、高め合う立派な部活動です。私たちが最も大切にしているのは、画面の向こうのスコアだけでなく<strong>「部室に集まり、声を掛け合い、礼儀と協調性を持って活動する姿」</strong>そのものです。</p>
        <h3>eスポーツ部で得られる3つの力</h3>
        <div class="grid-3">
          <div class="subcard">
            <h4>1. ITリテラシーと関心</h4>
            <p>PCのハードウェア構成、ネットワーク通信、アカウントセキュリティなど、現代社会で不可欠なIT知識へ自然に関心を持ち、トラブルを自分で調べる力が身につきます。</p>
          </div>
          <div class="subcard">
            <h4>2. 実践的なPCスキル</h4>
            <p>Windowsの基本操作、ブラインドタッチ、ショートカットキーの活用など、大学進学や就職後のデスクワークに直結する実践スキルが毎日の活動で身につきます。</p>
          </div>
          <div class="subcard">
            <h4>3. 高度なコミュニケーション能力</h4>
            <p>一瞬の状況を簡潔に伝える「報連相（コール）」、感情をコントロールする力、意見が異なる仲間と擦り合わせる協調性が実践を通じて磨かれます。</p>
          </div>
        </div>
        <h3>部室で覚える必須Windowsショートカット</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>キー操作</th><th>機能</th><th>部活での活用例</th></tr></thead>
            <tbody>${n}</tbody>
          </table>
        </div>
      </section>

      <section id="chapter-2" class="chapter" data-audiences="member,onboarding">
        <div class="chapter-kicker">第2章 · 入部準備と機材</div>
        <h2>入部準備と環境構築</h2>
        <h3>入部時に予め用意すべき必須アイテム（3点）</h3>
        <div class="grid-3">
          <div class="subcard"><h4>スマートフォン</h4><p>Discord連絡、大会エントリー時の2段階認証（SMS/認証アプリ）に必須です。</p></div>
          <div class="subcard"><h4>個人用メールアドレス</h4><p>フリーメール（Gmail等）を推奨。学校の共有アドレスや保護者のアドレスではなく、卒業後も使える個人アドレスを用意します。</p></div>
          <div class="subcard"><h4>Discordアカウント</h4><p>部の連絡網・VC・画面共有の基盤です。第7章の手順でサーバーニックネームを設定します。</p></div>
        </div>
        <h3>マイデバイス（ステップアップ用）の選び方</h3>
        <p>部室のPCに事務用マウス・キーボードが備え付けられている場合、入部直後は購入不要です。競技性を高めたくなったら、持ち運びやすい有線ゲーミングマウス、大型マウスパッド、定位感の良い有線ヘッドセット（またはイヤホン）、コンパクトなキーボードを順に検討しましょう。</p>
        <h3>共有PCを複数部員で使う交代制運用モデル</h3>
        <div class="grid-2">${r}</div>
      </section>

      <section id="chapter-3" class="chapter" data-audiences="member,onboarding,advisor">
        <div class="chapter-kicker">第3章 · コンプライアンス</div>
        <h2>【最重要】コンプライアンスとネットリテラシー</h2>
        <p>不適切なゲームIDやSNSでの軽率な発言は、個人の失敗では終わりません。<strong>「チーム全体の大会出場停止・失格」「学校全体の信用失墜」</strong>に直結するため、技術練習よりも優先して全員が徹底遵守します。</p>
        ${i}
      </section>

      <section id="chapter-4" class="chapter" data-audiences="member,onboarding">
        <div class="chapter-kicker">第4章 · 新入部員ステップ</div>
        <h2>入部後最初に行うべきステップ</h2>
        <div class="grid-3">
          <div class="subcard"><h4>Step 1：オリエンテーション</h4><p>自己紹介や簡単なアイスブレイクを通じて、学年を超えたつながりを作ります。部室PCの起動・片付け手順もここで確認します。</p></div>
          <div class="subcard"><h4>Step 2：活動名の決定</h4><p>本名を使わず、ネット上で安全かつ公式配信の実況に読み上げられても恥ずかしくない健全なプレイヤーネームを決めます。</p></div>
          <div class="subcard"><h4>Step 3：メインタイトル選択</h4><p>最初の体験期間で部内にある複数タイトルに触れ、自分が本気で取り組みたいメインタイトルとPC交代ルールを共有します。</p></div>
        </div>
      </section>

      <section id="chapter-5" class="chapter" data-audiences="member,advisor">
        <div class="chapter-kicker">第5章 · 年間予定と大会</div>
        <h2>年間スケジュールと目標大会</h2>
        <p>高校eスポーツの2大全国大会である<strong>夏の「STAGE:0（6〜8月）」</strong>および<strong>秋の「NASEF JAPAN 全日本高校eスポーツ選手権（10〜12月）」</strong>での初戦突破・上位進出を目標にします。また、eスポーツ専門学校や他校との合同練習試合（練成会）へ積極的に参加し、実戦経験と礼儀を学びます。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>時期</th><th>フェーズ</th><th>部員の主な動き</th><th>顧問確認事項</th></tr></thead>
            <tbody>${a}</tbody>
          </table>
        </div>
        <div class="advisor-box">
          <h4>顧問の先生向け リマインダー</h4>
          <p>大会エントリー時は「保護者同意書」「在学証明書」「学校長承諾書」等の提出が求められる場合があります。締切の2〜3週間前から部長と日程を確認し、定期考査や学校行事との重複がないか調整してください。</p>
        </div>
      </section>

      <section id="chapter-6" class="chapter" data-audiences="member">
        <div class="chapter-kicker">第6章 · 目標設定とマンダラ</div>
        <h2>目標設定のフレームワーク</h2>
        <p>「なんとなく毎日ゲームをする」状態を卒業するため、<strong>大目標（全国大会予選 初戦突破等） ＞ 小目標（チーム連携・基礎習得） ＞ 個人目標（ランク・日次課題）</strong>の3段階で目標を言語化します。</p>

        <div class="m-shell" id="mandala-app">
          <div class="no-print" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #e2e8f0;padding-bottom:12px;">
            <div class="m-tabs">
              <button type="button" class="m-tab active" id="tab-btn-editor">自分のシートを作成・編集</button>
              <button type="button" class="m-tab" id="tab-btn-board">部内みんなの目標・進捗一覧（<span id="board-count">3</span>）</button>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="muted" id="cloud-status-badge">ローカル・JSONモード（クラウド未設定）</span>
              <button type="button" class="btn-secondary" id="btn-open-gas-guide">GAS連携設定・コード.gs</button>
            </div>
          </div>

          <div id="m-toast" class="m-toast no-print"></div>

          <!-- TAB 1: EDITOR -->
          <div id="panel-editor">
            <div class="privacy-note">
              <strong>個人情報保護ルール：</strong>メールアドレス・本名・個人アカウント登録は不要です。「学年＋活動名（ニックネーム）」のみを使用してください。
            </div>

            <!-- 1. Common Basic Info -->
            <div class="panel-card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <h4 style="margin:0;font-size:14px;">1. 基本情報の入力（共通）</h4>
                <span class="muted">ローカル保存・クラウド保存どちらでも共通で使われます</span>
              </div>
              <div class="m-meta-grid" style="border:none;padding:10px 0 0;margin-top:0;">
                <div>
                  <label class="m-label" for="m-author">学年＋活動名（ニックネーム）</label>
                  <input class="m-input" id="m-author" placeholder="例：1年_ハル" />
                </div>
                <div>
                  <label class="m-label" for="m-title">メインタイトル</label>
                  <input class="m-input" id="m-title" placeholder="例：VALORANT / チーム全体" />
                </div>
                <div>
                  <label class="m-label" for="m-deadline">目標期限</label>
                  <input class="m-input" id="m-deadline" placeholder="例：2027年 夏のSTAGE:0まで" />
                </div>
              </div>
            </div>

            <!-- 2. Save Method Switch (Local vs Cloud) -->
            <div class="panel-card no-print">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <h4 style="margin:0;font-size:14px;">2. 保存・書き出し方法を選択</h4>
                <span class="muted">用途に合わせて「ローカル」か「クラウド」を切り替えます</span>
              </div>
              <div class="mode-switch" role="tablist" aria-label="保存方法の切り替え">
                <button type="button" class="mode-btn active-local" id="btn-save-mode-local">
                  <strong>ローカル保存</strong>
                  <span>端末内の一覧に保存・JSONファイル書き出し</span>
                </button>
                <button type="button" class="mode-btn" id="btn-save-mode-cloud">
                  <strong>クラウド保存</strong>
                  <span>編集キー・パスコードを入力して部内共有シートへ送信</span>
                </button>
              </div>

              <!-- Local Save Subpanel -->
              <div class="mode-subpanel local" id="save-panel-local">
                <p class="muted" style="margin:0 0 10px;">この端末の「ローカル一覧」に保存したり、提出・バックアップ用のJSONファイルを書き出します。</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                  <button type="button" class="btn-emerald" id="btn-push-board">ローカル一覧へ保存</button>
                  <button type="button" class="btn-dark" id="btn-export-json">JSON形式で書き出す</button>
                  <button type="button" class="btn-secondary" id="btn-import-json">JSONを読み込んで編集</button>
                  <input type="file" id="input-import-json" accept=".json,application/json" style="display:none;" />
                </div>
              </div>

              <!-- Cloud Save Subpanel -->
              <div class="mode-subpanel cloud" id="save-panel-cloud" style="display:none;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <span style="font-size:12px;font-weight:700;color:#065f46;">自校スプレッドシートへ直接保存（他校データ分離・GAS連携）</span>
                  <span class="muted" id="cloud-save-url-note"></span>
                </div>
                <div id="save-school-banner" style="display:none;margin-top:8px;padding:7px 10px;border-radius:8px;background:#ffffff;border:1px solid #a7f3d0;font-size:12px;color:#065f46;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <span>接続中の学校：<strong id="save-school-label"></strong>（パスコード記憶済み）</span>
                  <button type="button" id="btn-save-forget-passcode" style="background:none;border:none;color:#047857;font-size:12px;font-weight:700;text-decoration:underline;cursor:pointer;padding:0;">パスコード変更・解除</button>
                </div>
                <div class="m-auth-grid-2">
                  <div>
                    <label class="m-label" for="m-edit-key">4桁編集キー（他人の上書き防止）</label>
                    <input class="m-input mono" id="m-edit-key" type="password" inputmode="numeric" maxlength="4" placeholder="半角数字4桁（例：1234）" />
                  </div>
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <label class="m-label" for="m-passcode">自校専用のパスコード</label>
                      <button type="button" id="btn-forget-passcode" style="display:none;background:none;border:none;color:#64748b;font-size:11px;text-decoration:underline;cursor:pointer;padding:0 0 4px;">記憶を解除</button>
                    </div>
                    <input class="m-input" id="m-passcode" type="password" placeholder="各校専用のパスコード" />
                  </div>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;">
                  <span class="muted">同じ活動名で更新する場合は、初回登録時と同じ4桁編集キーが必要です。</span>
                  <button type="button" class="btn-sync" id="btn-cloud-save">クラウドに保存する</button>
                </div>
              </div>
            </div>

            <!-- 3. Progress & Print / Presets -->
            <div class="m-progress-box">
              <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
                <div><span class="muted" style="font-weight:700;">現在の達成率：</span><strong class="mono" style="color:#059669;font-size:16px;" id="m-progress-text">0/8 達成 - 0%</strong></div>
                <span class="muted">周囲8マスの「達成」ボタンを押すと進捗バーが更新されます</span>
              </div>
              <div class="m-bar-bg"><div class="m-bar-fill" id="m-progress-bar" style="width:0%;"></div></div>

              <div class="m-toolbar no-print">
                <button type="button" class="btn-primary" id="btn-print-poster">このシートを掲示用に印刷（PDF保存）</button>
                <button type="button" class="btn-secondary" id="btn-preset-0">見本：大会初戦突破</button>
                <button type="button" class="btn-secondary" id="btn-preset-1">見本：個人成長</button>
                <button type="button" class="btn-secondary" id="btn-clear-mandala">白紙にする</button>
              </div>
            </div>

            <div class="m-workspace">
              <div class="mandala-grid" id="m-editor-grid"></div>
              <div class="m-detail-panel">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #f1f5f9;padding-bottom:10px;">
                  <div>
                    <div class="mono" style="font-size:12px;color:#0891b2;font-weight:700;" id="m-detail-kicker">要素 1 の具体アクション</div>
                    <h4 style="margin:2px 0 0;" id="m-detail-title">要素 1</h4>
                  </div>
                  <button type="button" class="btn-secondary no-print" id="m-detail-toggle-btn">達成にする</button>
                </div>
                <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
                  <div><label class="m-label" for="m-act-0">行動アクション 1</label><input class="m-input" id="m-act-0" placeholder="具体的な行動を入力" /></div>
                  <div><label class="m-label" for="m-act-1">行動アクション 2</label><input class="m-input" id="m-act-1" placeholder="具体的な行動を入力" /></div>
                  <div><label class="m-label" for="m-act-2">行動アクション 3</label><input class="m-input" id="m-act-2" placeholder="具体的な行動を入力" /></div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: TEAM PROGRESS BOARD -->
          <div id="panel-board" style="display:none;">
            <!-- Board Mode Switcher -->
            <div class="panel-card no-print">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <h4 style="margin:0;font-size:14px;">一覧の表示元を選択</h4>
                <span class="muted">「ローカル一覧」と「クラウド一覧」を切り替えて確認できます</span>
              </div>
              <div class="mode-switch" role="tablist" aria-label="一覧の表示元切り替え">
                <button type="button" class="mode-btn active-local" id="btn-board-mode-local">
                  <strong>ローカル一覧（<span id="board-local-count">3</span>）</strong>
                  <span>JSONファイルのインポート・この端末に保存したシート</span>
                </button>
                <button type="button" class="mode-btn" id="btn-board-mode-cloud">
                  <strong>クラウド一覧（<span id="board-cloud-count">0</span>）</strong>
                  <span>パスコードを入力して部内スプレッドシートと同期</span>
                </button>
              </div>

              <!-- Local Board Panel -->
              <div class="mode-subpanel local" id="board-panel-local">
                <div class="dropzone" id="board-dropzone" style="margin-top:0;border-color:#cbd5e1;">
                  <div style="max-width:540px;">
                    <h4 style="margin:0 0 4px;">JSONファイルのインポート（複数一括・ドラッグ＆ドロップ対応）</h4>
                    <p class="muted" style="margin:0;">部員から集めたJSONファイルを読み込むと、ローカル一覧に追加されます。</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn-primary" id="btn-batch-import">JSONファイルをインポート</button>
                    <input type="file" id="input-batch-import" multiple accept=".json,application/json" style="display:none;" />
                    <button type="button" class="btn-secondary" id="btn-sample-toggle">サンプルをクリア</button>
                  </div>
                </div>
              </div>

              <!-- Cloud Board Panel -->
              <div class="mode-subpanel cloud" id="board-panel-cloud" style="display:none;">
                <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;">
                  <div style="max-width:460px;">
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px;">
                      <h4 style="margin:0;color:#065f46;">クラウド同期（自校スプレッドシート限定）</h4>
                      <span id="board-school-badge" style="display:none;font-size:11px;font-weight:700;color:#065f46;background:#d1fae5;border:1px solid #a7f3d0;border-radius:4px;padding:2px 6px;"></span>
                    </div>
                    <p class="muted" id="cloud-board-desc" style="margin:0;">自校専用のパスコードを入力して「同期を更新」を押すと、自校のシートのみを取得できます。</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                    <input class="m-input" id="m-board-passcode" type="password" placeholder="自校専用のパスコード" style="width:190px;background:#fff;" />
                    <button type="button" class="btn-sync" id="btn-cloud-reload">同期を更新</button>
                    <button type="button" class="btn-secondary" id="btn-board-forget-passcode" style="display:none;">パスコード変更・解除</button>
                  </div>
                </div>
                <div id="board-passcode-changed-note" style="display:none;margin-top:10px;padding:8px 10px;border-radius:8px;background:#fffbeb;border:1px solid #fde68a;font-size:12px;color:#92400e;font-weight:600;">
                  パスコードが変更されています。「同期を更新」を押すと新しい学校のシート一覧へ切り替わります。
                </div>
              </div>
            </div>

            <div class="filter-strip no-print">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span style="font-size:12px;font-weight:700;color:#475569;">学年：</span>
                <button type="button" class="grade-chip active" data-grade="all">すべて</button>
                <button type="button" class="grade-chip" data-grade="1年">1年</button>
                <button type="button" class="grade-chip" data-grade="2年">2年</button>
                <button type="button" class="grade-chip" data-grade="3年">3年</button>
                <button type="button" class="grade-chip" data-grade="その他">その他</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                <label for="board-title-select" style="font-size:12px;font-weight:700;color:#475569;">タイトル：</label>
                <select id="board-title-select" class="m-input" style="width:auto;min-height:36px;padding:6px 10px;font-size:12px;">
                  <option value="all">すべてのタイトル</option>
                </select>
                <span class="muted mono" id="board-filter-count">表示 3 / 3件</span>
              </div>
            </div>

            <div class="board-grid" id="board-cards"></div>
          </div>
        </div>
      </section>

      <section id="chapter-7" class="chapter" data-audiences="onboarding,advisor">
        <div class="chapter-kicker">第7章 · Discordガイド</div>
        <h2>Discord（ディスコード）完全操作ガイド</h2>
        <p>Discordは部活動の<strong>「職員室兼・部室連絡ノート」</strong>です。出欠連絡、大会情報共有、作戦会議（VC）、画面共有でのリプレイ反省会をすべてここで行います。</p>
        <div class="subcard">
          <h4>最重要：「ユーザー名」と「サーバーニックネーム」の違い</h4>
          <p><strong>ユーザー名（アカウント名）：</strong>Discord全体で使う固有ID。外部コミュニティと共通のため、部のサーバーだけでは誰かわかりません。<br/>
          <strong>サーバーニックネーム：</strong>部のサーバー内だけに表示される名前。必ず<strong>「学年_活動名（例：1年_タロウ）」</strong>に変更してください（サーバー名をクリック ＞「サーバープロフィールを編集」から設定）。</p>
        </div>
        ${o}
      </section>

      <section id="chapter-8" class="chapter" data-audiences="member">
        <div class="chapter-kicker">第8章 · 自主練習の4ステップ</div>
        <h2>自主練習とレベルアップの4ステップ</h2>
        <p>部員同士の試行錯誤と教え合いで強くなり続けるための普遍的な4段階サイクルです。</p>
        <div class="grid-2">${s}</div>
        <h3>4ステップを組み合わせた週間練習メニュー例（週3回・1日2時間）</h3>
        <p>1週間の中でステップ1〜4をバランスよく組み込む標準120分スケジュール例です。</p>
        ${c}
      </section>

      <section id="chapter-9" class="chapter" data-audiences="advisor">
        <div class="chapter-kicker">第9章 · 引き継ぎ確認表</div>
        <h2>顧問・部長向け 引き継ぎチェックリスト</h2>
        <p>顧問の先生の異動や部員の世代交代があっても部の資産とルールを確実に引き継ぐための管理表です。各校の実情に合わせて項目の追加・編集・削除ができます。</p>
        <div class="check-toolbar">
          <div>完了率：<strong id="check-progress" class="mono">0%</strong></div>
          <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btn-toggle-add">＋ 項目を追加</button>
            <button type="button" class="btn-secondary" id="btn-reset-checks">チェック解除</button>
            <button type="button" class="btn-secondary" id="btn-reset-template">標準項目に戻す</button>
          </div>
        </div>
        <div id="add-check-form" class="add-form no-print">
          <input class="field" id="new-cat" placeholder="カテゴリ（例：PC・機材メンテナンス）" value="学校独自の確認項目" />
          <input class="field" id="new-label" placeholder="確認項目名（必須）" />
          <input class="field" id="new-owner" placeholder="担当（例：部長・顧問）" />
          <textarea class="field" id="new-detail" rows="2" placeholder="補足説明・確認手順"></textarea>
          <button type="button" class="btn-primary" id="btn-save-new">リストに追加</button>
        </div>
        <div id="checklist-container"></div>
        <div class="subcard">
          <h4>引き継ぎメモ（保管場所・連絡窓口の記録）</h4>
          <textarea class="memo" id="standalone-memo" rows="4" placeholder="PCパスワード保管場所や大会窓口メールアドレスのメモを記入"></textarea>
        </div>
      </section>
    </main>
  </div>
  </div>

  <!-- Detail Modal for Team Board -->
  <div class="modal-backdrop no-print" id="m-modal">
    <div class="modal-box" id="m-modal-box"></div>
  </div>

  <!-- GAS Setup Modal -->
  <div class="modal-backdrop no-print" id="gas-guide-modal">
    <div class="modal-box" id="gas-guide-box"></div>
  </div>

  <!-- Dedicated A4 Landscape Wall-Poster Print Root -->
  <div id="mandala-poster-print"></div>

  <script>
    (function() {
      // ★【パターンA：基本】全校共通のGoogle Apps ScriptウェブアプリURLを下の "" の中に貼り付けてください
      // （パスコードに応じた学校別スプレッドシートへの振り分けはGAS側の SCHOOL_CONFIG で行います）
      const GAS_WEB_APP_URL = "";

      // ★【パターンB：任意】学校ごとに別々のGASウェブアプリURLを使う場合はここに設定してください
      // 例: var GAS_URL_BY_PASSCODE = { "aoba-esports-2026": "https://script.google.com/macros/s/.../exec" };
      var GAS_URL_BY_PASSCODE = ${JSON.stringify(ht).replace(/</g,`\\u003c`)};

      var GAS_CODE_GS = ${f};
      var GAS_SETUP_STEPS = ${p};

      var ua = navigator.userAgent || '';
      var discordAutoEl = document.getElementById('discord-auto-dl');
      var discordAutoLabel = document.getElementById('discord-auto-label');
      if (discordAutoEl) {
        if (/iPhone|iPad|iPod/i.test(ua)) {
          discordAutoEl.href = 'https://apps.apple.com/jp/app/discord-talk-chat-hang-out/id985746746';
          if (discordAutoLabel) discordAutoLabel.textContent = '自動判定：iPhone / iPad（App Store）';
        } else if (/Android/i.test(ua)) {
          discordAutoEl.href = 'https://play.google.com/store/apps/details?id=com.discord';
          if (discordAutoLabel) discordAutoLabel.textContent = '自動判定：Android（Google Play）';
        } else {
          discordAutoEl.href = 'https://discord.com/download';
          if (discordAutoLabel) discordAutoLabel.textContent = '自動判定：PC版（公式ダウンロードページ）';
        }
      }

      var DEFAULT_ITEMS = ${l};
      var MANDALA_PRESETS = ${u};
      var MANDALA_SAMPLES = ${d};

      var filterBtns = document.querySelectorAll('.filter-btn');
      var chapters = document.querySelectorAll('section.chapter');
      var tocLinks = document.querySelectorAll('.toc-link');
      filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          filterBtns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          var f = btn.getAttribute('data-filter');
          chapters.forEach(function(sec) {
            var aud = (sec.getAttribute('data-audiences') || '').split(',');
            sec.classList.toggle('hidden', f !== 'all' && aud.indexOf(f) === -1);
          });
          tocLinks.forEach(function(link) {
            var aud = (link.getAttribute('data-audiences') || '').split(',');
            link.style.display = (f === 'all' || aud.indexOf(f) !== -1) ? 'flex' : 'none';
          });
        });
      });

      /* ==================== MANDALA CHART & TEAM BOARD ==================== */
      var GRID_MAP = { 0:0, 1:1, 2:2, 3:3, 5:4, 6:5, 7:6, 8:7 };
      function cloneObj(o) { return JSON.parse(JSON.stringify(o)); }
      function normSheet(raw, fallbackId) {
        var r = raw || {};
        var pillars = [];
        var comp = [];
        var acts = {};
        for (var i = 0; i < 8; i++) {
          pillars.push(typeof (r.pillars && r.pillars[i]) === 'string' ? r.pillars[i] : '要素 ' + (i + 1));
          comp.push(Boolean(r.completedPillars && r.completedPillars[i]));
          var a = r.actions && r.actions[i];
          acts[i] = Array.isArray(a) ? [String(a[0] || ''), String(a[1] || ''), String(a[2] || '')] : ['', '', ''];
        }
        return {
          id: (typeof r.id === 'string' && r.id) ? r.id : (fallbackId || ('sheet-' + Date.now())),
          authorName: typeof r.authorName === 'string' ? r.authorName : '',
          mainTitle: typeof r.mainTitle === 'string' ? r.mainTitle : '',
          deadline: typeof r.deadline === 'string' ? r.deadline : '',
          centerGoal: typeof r.centerGoal === 'string' ? r.centerGoal : '自分の大目標',
          pillars: pillars,
          completedPillars: comp,
          actions: acts,
          isSample: Boolean(r.isSample),
          isCloud: Boolean(r.isCloud),
          updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : new Date().toISOString().slice(0, 10)
        };
      }
      function extractGrade(name) {
        var s = String(name || '').replace(/[１]/g,'1').replace(/[２]/g,'2').replace(/[３]/g,'3').trim();
        if (/^1年|1年生|1_/.test(s) || s.indexOf('1年') !== -1) return '1年';
        if (/^2年|2年生|2_/.test(s) || s.indexOf('2年') !== -1) return '2年';
        if (/^3年|3年生|3_/.test(s) || s.indexOf('3年') !== -1) return '3年';
        return 'その他';
      }
      function getActiveGasUrl() {
        var u = (GAS_WEB_APP_URL || '').trim();
        if (u) return u;
        try { return (localStorage.getItem('${gt}') || '').trim(); } catch(e) { return ''; }
      }
      function hasPerSchoolUrlMapping() {
        return Object.keys(GAS_URL_BY_PASSCODE || {}).length > 0;
      }
      function resolveGasUrlForPasscode(passcode) {
        var code = String(passcode || '').trim();
        if (code && Object.prototype.hasOwnProperty.call(GAS_URL_BY_PASSCODE || {}, code)) {
          var mapped = String(GAS_URL_BY_PASSCODE[code] || '').trim();
          if (mapped) return mapped;
        }
        return getActiveGasUrl();
      }
      function isValidGasUrl(u) {
        return /^https:\\/\\//.test(String(u || '').trim());
      }
      function getStats(comp) {
        var c = 0;
        for (var i = 0; i < 8; i++) { if (comp[i]) c++; }
        return { completed: c, total: 8, percent: Number(((c / 8) * 100).toFixed(1)) };
      }
      function esc(s) {
        return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }

      var mySheet;
      try {
        var savedMy = localStorage.getItem('standalone_mandala_v2');
        if (savedMy) {
          mySheet = normSheet(JSON.parse(savedMy));
        }
      } catch(e) {}
      if (!mySheet) {
        var p0 = MANDALA_PRESETS[0];
        mySheet = normSheet({
          id: 'my-sheet-' + Date.now(),
          authorName: '',
          mainTitle: '',
          deadline: '',
          centerGoal: p0.centerGoal,
          pillars: p0.pillars,
          completedPillars: [false,false,false,false,false,false,false,false],
          actions: p0.actions
        });
      }

      var localRoster;
      try {
        var savedR = localStorage.getItem('standalone_roster_v1');
        if (savedR) {
          var parsedR = JSON.parse(savedR);
          if (Array.isArray(parsedR)) {
            localRoster = parsedR.filter(function(x) { return !x || !x.isCloud; }).map(function(x) { return normSheet(x); });
          }
        }
      } catch(e) {}
      if (!localRoster) {
        localRoster = MANDALA_SAMPLES.map(function(s) { return normSheet(s, s.id); });
      }

      var cloudRoster = [];
      try {
        var savedC = localStorage.getItem('standalone_cloud_roster_v1');
        if (savedC) {
          var parsedC = JSON.parse(savedC);
          if (Array.isArray(parsedC)) {
            cloudRoster = parsedC.map(function(x) { var n = normSheet(x); n.isCloud = true; n.isSample = false; return n; });
          }
        }
      } catch(e) {}

      var saveMode = 'local';
      var boardMode = 'local';
      var selectedPillar = 0;
      var modalSheetId = null;
      var modalMode = 'local';
      var modalPillar = 0;
      var gradeFilter = 'all';
      var titleFilter = 'all';
      var clubPasscode = '';
      var verifiedPasscode = '';
      var connectedSchoolLabel = '';
      var editKey = '';
      try {
        clubPasscode = localStorage.getItem('${_t}') || '';
        verifiedPasscode = clubPasscode;
        connectedSchoolLabel = localStorage.getItem('${yt}') || '';
        editKey = localStorage.getItem('${vt}') || '';
      } catch(e) {}

      function saveMySheet() {
        try { localStorage.setItem('standalone_mandala_v2', JSON.stringify(mySheet)); } catch(e) {}
      }
      function saveLocalRoster() {
        try { localStorage.setItem('standalone_roster_v1', JSON.stringify(localRoster)); } catch(e) {}
      }
      function saveCloudRoster() {
        try { localStorage.setItem('standalone_cloud_roster_v1', JSON.stringify(cloudRoster)); } catch(e) {}
      }
      function persistPasscode(code, schoolLabel) {
        var trimmed = String(code || '').trim();
        var label = String(schoolLabel || '').trim();
        verifiedPasscode = trimmed;
        connectedSchoolLabel = trimmed ? label : '';
        try {
          if (trimmed) {
            localStorage.setItem('${_t}', trimmed);
            if (label) localStorage.setItem('${yt}', label);
            else localStorage.removeItem('${yt}');
          } else {
            localStorage.removeItem('${_t}');
            localStorage.removeItem('${yt}');
          }
        } catch(e) {}
        syncPasscodeUi();
      }
      function clearCloudSession(alsoClearInput) {
        if (alsoClearInput) clubPasscode = '';
        cloudRoster = [];
        saveCloudRoster();
        persistPasscode('', '');
        if (cloudBoardDesc) {
          cloudBoardDesc.textContent = (getActiveGasUrl() || hasPerSchoolUrlMapping())
            ? '自校専用のパスコードを入力して「同期を更新」を押すと、自校のシートのみを取得できます。'
            : 'GASのウェブアプリURLが未設定です。上部の「GAS連携設定・コード.gs」からURLを設定してください。';
        }
        renderBoard();
      }

      var toastEl = document.getElementById('m-toast');
      function showToast(type, msg) {
        if (!toastEl) return;
        toastEl.className = 'm-toast no-print ' + (type === 'ok' ? 'ok' : 'err');
        toastEl.textContent = msg;
        setTimeout(function() {
          if (toastEl.textContent === msg) toastEl.className = 'm-toast no-print';
        }, 5000);
      }

      function printPoster(sheet) {
        var posterRoot = document.getElementById('mandala-poster-print');
        if (!posterRoot) return;
        var st = getStats(sheet.completedPillars);
        var cellsHtml = '';
        for (var idx = 0; idx < 9; idx++) {
          if (idx === 4) {
            cellsHtml += '<div style="border:2px solid #0f172a;background:#0f172a;color:#fff;border-radius:8px;padding:12px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:122px;">'
              + '<div style="font-size:8.5pt;color:#67e8f9;font-weight:700;">大目標（コアゴール）</div>'
              + '<div style="font-size:14pt;font-weight:700;margin-top:6px;white-space:pre-line;line-height:1.3;">' + esc(sheet.centerGoal) + '</div>'
              + '</div>';
          } else {
            var pIdx = GRID_MAP[idx];
            var done = Boolean(sheet.completedPillars[pIdx]);
            var acts = sheet.actions[pIdx] || ['', '', ''];
            var listHtml = '';
            for (var a = 0; a < 3; a++) {
              var txt = (acts[a] || '').trim();
              listHtml += '<li style="display:flex;gap:4px;align-items:flex-start;margin-bottom:3px;">'
                + '<span style="font-family:monospace;">□</span>'
                + (txt ? '<span>' + esc(txt) + '</span>' : '<span style="flex:1;border-bottom:1px dotted #94a3b8;height:13px;display:inline-block;"></span>')
                + '</li>';
            }
            cellsHtml += '<div style="border:1px solid ' + (done ? '#059669' : '#94a3b8') + ';background:' + (done ? '#ecfdf5' : '#fff') + ';border-radius:8px;padding:9px;min-height:122px;">'
              + '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:4px;margin-bottom:5px;font-size:10pt;font-weight:700;">'
              + '<span>' + (pIdx + 1) + '. ' + esc(sheet.pillars[pIdx]) + '</span>'
              + '<span style="font-family:monospace;">' + (done ? '☑ 達成' : '□ 達成') + '</span>'
              + '</div>'
              + '<ul style="list-style:none;margin:0;padding:0;font-size:8.5pt;line-height:1.35;">' + listHtml + '</ul>'
              + '</div>';
          }
        }
        posterRoot.innerHTML = ''
          + '<div style="border-bottom:2px solid #0f172a;padding-bottom:6px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;">'
          + '  <div>'
          + '    <div style="font-size:9pt;font-weight:700;color:#0891b2;">高校eスポーツ部 目標設定シート（部室掲示用）</div>'
          + '    <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:baseline;margin-top:2px;">'
          + '      <span style="font-size:15pt;font-weight:700;">作成者：' + esc(sheet.authorName || '________________') + '</span>'
          + '      <span style="font-size:11pt;font-weight:600;">タイトル：' + esc(sheet.mainTitle || '____________') + '</span>'
          + '      <span style="font-size:11pt;font-weight:600;">目標期限：' + esc(sheet.deadline || '____________') + '</span>'
          + '    </div>'
          + '  </div>'
          + '  <div style="text-align:right;flex-shrink:0;">'
          + '    <div style="font-size:8.5pt;color:#64748b;">更新日：' + esc(sheet.updatedAt || '') + '</div>'
          + '    <div style="font-size:11pt;font-weight:700;color:#065f46;font-family:monospace;">達成状況：' + st.completed + '/' + st.total + ' 達成（' + st.percent + '%）</div>'
          + '  </div>'
          + '</div>'
          + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">' + cellsHtml + '</div>'
          + '<div style="margin-top:10px;border:1px solid #64748b;border-radius:8px;padding:9px 12px;background:#fff;">'
          + '  <div style="display:flex;justify-content:space-between;font-size:9.5pt;font-weight:700;margin-bottom:6px;">'
          + '    <span>手書きメモ・振り返り・コーチや仲間からのコメント欄</span>'
          + '    <span style="font-size:8pt;font-weight:400;color:#64748b;">壁に貼った後もペンで直接記入・更新できます</span>'
          + '  </div>'
          + '  <div style="border-bottom:1px dashed #94a3b8;height:18px;"></div>'
          + '  <div style="border-bottom:1px dashed #94a3b8;height:18px;"></div>'
          + '  <div style="border-bottom:1px dashed #94a3b8;height:18px;"></div>'
          + '</div>';

        document.body.classList.add('print-mandala-poster');
        var styleEl = document.getElementById('dynamic-poster-style');
        if (!styleEl) {
          styleEl = document.createElement('style');
          styleEl.id = 'dynamic-poster-style';
          document.head.appendChild(styleEl);
        }
        styleEl.textContent = '@media print { @page { size: A4 landscape; margin: 8mm 10mm; } }';
        function cleanup() {
          document.body.classList.remove('print-mandala-poster');
          var el = document.getElementById('dynamic-poster-style');
          if (el) el.remove();
          window.removeEventListener('afterprint', cleanup);
        }
        window.addEventListener('afterprint', cleanup);
        setTimeout(function() {
          window.print();
          setTimeout(cleanup, 1200);
        }, 80);
      }

      function downloadJson(sheet) {
        var copy = normSheet(sheet);
        copy.isSample = false;
        copy.isCloud = false;
        copy.updatedAt = new Date().toISOString().slice(0, 10);
        var blob = new Blob([JSON.stringify(copy, null, 2)], { type: 'application/json;charset=utf-8' });
        var u = URL.createObjectURL(blob);
        var a = document.createElement('a');
        var fname = (copy.authorName || '未設定').replace(/[\\\\/:*?"<>|\\s]+/g, '_');
        a.href = u;
        a.download = '目標シート_' + fname + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(u);
      }

      var elAuthor = document.getElementById('m-author');
      var elTitle = document.getElementById('m-title');
      var elDeadline = document.getElementById('m-deadline');
      var elEditKey = document.getElementById('m-edit-key');
      var elPasscode = document.getElementById('m-passcode');
      var elBoardPasscode = document.getElementById('m-board-passcode');
      var btnForgetPass = document.getElementById('btn-forget-passcode');
      var btnSaveForgetPass = document.getElementById('btn-save-forget-passcode');
      var btnBoardForgetPass = document.getElementById('btn-board-forget-passcode');
      var saveSchoolBanner = document.getElementById('save-school-banner');
      var saveSchoolLabelEl = document.getElementById('save-school-label');
      var boardSchoolBadgeEl = document.getElementById('board-school-badge');
      var boardPassChangedNote = document.getElementById('board-passcode-changed-note');
      var btnCloudSave = document.getElementById('btn-cloud-save');
      var btnCloudReload = document.getElementById('btn-cloud-reload');
      var cloudStatusBadge = document.getElementById('cloud-status-badge');
      var cloudBoardDesc = document.getElementById('cloud-board-desc');
      var cloudSaveUrlNote = document.getElementById('cloud-save-url-note');
      var btnSaveModeLocal = document.getElementById('btn-save-mode-local');
      var btnSaveModeCloud = document.getElementById('btn-save-mode-cloud');
      var savePanelLocal = document.getElementById('save-panel-local');
      var savePanelCloud = document.getElementById('save-panel-cloud');
      var btnBoardModeLocal = document.getElementById('btn-board-mode-local');
      var btnBoardModeCloud = document.getElementById('btn-board-mode-cloud');
      var boardPanelLocal = document.getElementById('board-panel-local');
      var boardPanelCloud = document.getElementById('board-panel-cloud');
      var boardLocalCountEl = document.getElementById('board-local-count');
      var boardCloudCountEl = document.getElementById('board-cloud-count');
      var elGrid = document.getElementById('m-editor-grid');
      var elProgTxt = document.getElementById('m-progress-text');
      var elProgBar = document.getElementById('m-progress-bar');
      var elDetKicker = document.getElementById('m-detail-kicker');
      var elDetTitle = document.getElementById('m-detail-title');
      var elDetToggle = document.getElementById('m-detail-toggle-btn');
      var elActs = [document.getElementById('m-act-0'), document.getElementById('m-act-1'), document.getElementById('m-act-2')];

      function syncCloudStatusUi() {
        var url = getActiveGasUrl();
        var configured = Boolean(url) || hasPerSchoolUrlMapping();
        if (cloudStatusBadge) {
          cloudStatusBadge.textContent = configured ? 'クラウド同期：接続設定済み' : 'ローカル・JSONモード（クラウド未設定）';
        }
        if (cloudSaveUrlNote) {
          cloudSaveUrlNote.textContent = configured ? '' : '※「GAS連携設定・コード.gs」からURLを設定すると保存できます';
          cloudSaveUrlNote.style.color = '#b45309';
        }
        if (cloudBoardDesc && !configured) {
          cloudBoardDesc.textContent = 'GASのウェブアプリURLが未設定です。上部の「GAS連携設定・コード.gs」からURLを設定してください。';
        }
      }

      function updateCountsUi() {
        if (boardLocalCountEl) boardLocalCountEl.textContent = String(localRoster.length);
        if (boardCloudCountEl) boardCloudCountEl.textContent = String(cloudRoster.length);
        if (boardCountEl) boardCountEl.textContent = String(boardMode === 'cloud' ? cloudRoster.length : localRoster.length);
      }

      function switchSaveMode(mode) {
        saveMode = mode === 'cloud' ? 'cloud' : 'local';
        if (btnSaveModeLocal) {
          btnSaveModeLocal.className = 'mode-btn' + (saveMode === 'local' ? ' active-local' : '');
        }
        if (btnSaveModeCloud) {
          btnSaveModeCloud.className = 'mode-btn' + (saveMode === 'cloud' ? ' active-cloud' : '');
        }
        if (savePanelLocal) savePanelLocal.style.display = saveMode === 'local' ? 'block' : 'none';
        if (savePanelCloud) savePanelCloud.style.display = saveMode === 'cloud' ? 'block' : 'none';
      }

      function switchBoardMode(mode) {
        boardMode = mode === 'cloud' ? 'cloud' : 'local';
        if (btnBoardModeLocal) {
          btnBoardModeLocal.className = 'mode-btn' + (boardMode === 'local' ? ' active-local' : '');
        }
        if (btnBoardModeCloud) {
          btnBoardModeCloud.className = 'mode-btn' + (boardMode === 'cloud' ? ' active-cloud' : '');
        }
        if (boardPanelLocal) boardPanelLocal.style.display = boardMode === 'local' ? 'block' : 'none';
        if (boardPanelCloud) boardPanelCloud.style.display = boardMode === 'cloud' ? 'block' : 'none';
        gradeFilter = 'all';
        titleFilter = 'all';
        document.querySelectorAll('.grade-chip').forEach(function(b) {
          b.classList.toggle('active', b.getAttribute('data-grade') === 'all');
        });
        renderBoard();
        if (boardMode === 'cloud' && String(clubPasscode || '').trim() && (getActiveGasUrl() || hasPerSchoolUrlMapping()) && cloudRoster.length === 0) {
          fetchCloudRoster(true);
        }
      }

      if (btnSaveModeLocal) btnSaveModeLocal.addEventListener('click', function() { switchSaveMode('local'); });
      if (btnSaveModeCloud) btnSaveModeCloud.addEventListener('click', function() { switchSaveMode('cloud'); });
      if (btnBoardModeLocal) btnBoardModeLocal.addEventListener('click', function() { switchBoardMode('local'); });
      if (btnBoardModeCloud) btnBoardModeCloud.addEventListener('click', function() { switchBoardMode('cloud'); });

      function syncPasscodeUi() {
        var hasStored = false;
        try { hasStored = Boolean(localStorage.getItem('${_t}')); } catch(e) {}
        if (elPasscode && elPasscode.value !== clubPasscode) elPasscode.value = clubPasscode;
        if (elBoardPasscode && elBoardPasscode.value !== clubPasscode) elBoardPasscode.value = clubPasscode;
        if (btnForgetPass) btnForgetPass.style.display = hasStored ? 'inline' : 'none';
        if (btnBoardForgetPass) btnBoardForgetPass.style.display = hasStored ? 'inline-flex' : 'none';
        if (saveSchoolBanner) saveSchoolBanner.style.display = (hasStored && connectedSchoolLabel) ? 'flex' : 'none';
        if (saveSchoolLabelEl) saveSchoolLabelEl.textContent = connectedSchoolLabel || '';
        if (boardSchoolBadgeEl) {
          boardSchoolBadgeEl.style.display = (hasStored && connectedSchoolLabel) ? 'inline-block' : 'none';
          boardSchoolBadgeEl.textContent = connectedSchoolLabel ? ('接続先：' + connectedSchoolLabel) : '';
        }
        if (boardPassChangedNote) {
          var changed = Boolean(verifiedPasscode) && String(clubPasscode || '').trim() !== verifiedPasscode;
          boardPassChangedNote.style.display = changed ? 'block' : 'none';
        }
      }

      if (elEditKey) {
        elEditKey.value = editKey;
        elEditKey.addEventListener('input', function(e) {
          editKey = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
          e.target.value = editKey;
          try { localStorage.setItem('${vt}', editKey); } catch(err) {}
        });
      }
      if (elPasscode) {
        elPasscode.addEventListener('input', function(e) {
          clubPasscode = e.target.value;
          if (elBoardPasscode) elBoardPasscode.value = clubPasscode;
          syncPasscodeUi();
        });
      }
      if (elBoardPasscode) {
        elBoardPasscode.addEventListener('input', function(e) {
          clubPasscode = e.target.value;
          if (elPasscode) elPasscode.value = clubPasscode;
          syncPasscodeUi();
        });
      }
      function handleForgetPassClick() {
        clearCloudSession(true);
        showToast('ok', 'パスコードと接続先キャッシュを解除しました。別校のパスコードを入力できます。');
      }
      if (btnForgetPass) btnForgetPass.addEventListener('click', handleForgetPassClick);
      if (btnSaveForgetPass) btnSaveForgetPass.addEventListener('click', handleForgetPassClick);
      if (btnBoardForgetPass) btnBoardForgetPass.addEventListener('click', handleForgetPassClick);

      if (btnCloudSave) {
        btnCloudSave.addEventListener('click', function() {
          var pass = String(clubPasscode || '').trim();
          if (!pass) {
            showToast('err', '「自校専用のパスコード」を入力してください。');
            return;
          }
          var url = resolveGasUrlForPasscode(pass);
          if (!url || !isValidGasUrl(url)) {
            if (hasPerSchoolUrlMapping()) {
              clearCloudSession(false);
              showToast('err', '入力されたパスコードに対応する接続先が見つかりません。自校専用のパスコードを確認してください。');
            } else {
              showToast('err', 'GASのウェブアプリURLが未設定です。「GAS連携設定・コード.gs」からURLを設定してください。');
            }
            return;
          }
          var author = String(mySheet.authorName || '').trim();
          if (!author) {
            showToast('err', '「学年＋活動名（例：1年_ハル）」を入力してください。本名は使わないでください。');
            return;
          }
          var key = String(editKey || '').trim();
          if (!/^\\d{4}$/.test(key)) {
            showToast('err', '上書き防止用の「4桁編集キー」を半角数字4桁（例：1234）で入力してください。');
            return;
          }
          btnCloudSave.disabled = true;
          btnCloudSave.textContent = 'クラウド送信中...';
          var st = getStats(mySheet.completedPillars);
          var payload = {
            id: mySheet.id,
            passcode: pass,
            authorName: author,
            editKey: key,
            mainTitle: String(mySheet.mainTitle || '').trim(),
            deadline: String(mySheet.deadline || '').trim(),
            centerGoal: mySheet.centerGoal,
            pillars: mySheet.pillars,
            completedPillars: mySheet.completedPillars,
            actions: mySheet.actions,
            completedCount: st.completed + '/' + st.total,
            achievementRate: st.percent,
            updatedAt: new Date().toISOString().slice(0, 10)
          };
          fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          })
          .then(function(res) { return res.json(); })
          .then(function(json) {
            if (!json || !json.ok) {
              if (json && (json.code === 'PASSCODE_INVALID' || json.code === 'SPREADSHEET_NOT_CONFIGURED')) {
                clearCloudSession(false);
              }
              showToast('err', (json && json.error) || 'クラウド保存に失敗しました。');
              return;
            }
            if (verifiedPasscode && verifiedPasscode !== pass) {
              cloudRoster = [];
              saveCloudRoster();
            }
            persistPasscode(pass, json.schoolLabel || '');
            if (json.updatedAt) {
              mySheet.updatedAt = String(json.updatedAt);
              saveMySheet();
            }
            showToast('ok', json.message || ('「' + author + '」の目標をクラウドに保存しました。'));
          })
          .catch(function() {
            showToast('err', '通信エラーまたはオフラインのため送信できませんでした。JSON保存や印刷はそのまま利用できます。');
          })
          .finally(function() {
            btnCloudSave.disabled = false;
            btnCloudSave.textContent = 'クラウドに保存する';
          });
        });
      }

      function fetchCloudRoster(silent) {
        var pass = String(clubPasscode || '').trim();
        if (!pass) {
          if (!silent) showToast('err', 'クラウドと同期するには「自校専用のパスコード」を入力してください。');
          return;
        }
        var url = resolveGasUrlForPasscode(pass);
        if (!url || !isValidGasUrl(url)) {
          if (hasPerSchoolUrlMapping()) {
            clearCloudSession(false);
            if (!silent) showToast('err', '入力されたパスコードに対応する接続先が見つかりません。自校専用のパスコードを確認してください。');
          } else if (!silent) {
            showToast('err', 'GASのウェブアプリURLが未設定のため、クラウドと同期できません。');
          }
          return;
        }
        if (btnCloudReload) {
          btnCloudReload.disabled = true;
          btnCloudReload.textContent = '同期中...';
        }
        var sep = url.indexOf('?') !== -1 ? '&' : '?';
        var reqUrl = url + sep + 'action=list&passcode=' + encodeURIComponent(pass) + '&_ts=' + Date.now();
        fetch(reqUrl, { method: 'GET' })
          .then(function(res) { return res.json(); })
          .then(function(json) {
            if (!json || !json.ok) {
              if (json && (json.code === 'PASSCODE_INVALID' || json.code === 'SPREADSHEET_NOT_CONFIGURED')) {
                clearCloudSession(false);
              }
              showToast('err', (json && json.error) || 'クラウドデータの取得に失敗しました。');
              return;
            }
            var label = json.schoolLabel ? String(json.schoolLabel) : '';
            persistPasscode(pass, label);
            cloudRoster = Array.isArray(json.sheets)
              ? json.sheets.map(function(item) {
                  var n = normSheet(item);
                  n.isCloud = true;
                  n.isSample = false;
                  return n;
                })
              : [];
            saveCloudRoster();
            renderBoard();
            if (cloudBoardDesc && json.syncedAt) {
              cloudBoardDesc.textContent = (label ? '【' + label + '】と' : 'クラウド') + '同期済み（最終取得：' + json.syncedAt + '）';
            }
            if (!silent) showToast('ok', (label ? '【' + label + '】から' : 'クラウドから') + cloudRoster.length + '名分の最新データを取得しました。');
          })
          .catch(function() {
            if (!silent) showToast('err', '通信エラーまたはオフラインのためクラウドデータを取得できませんでした。');
          })
          .finally(function() {
            if (btnCloudReload) {
              btnCloudReload.disabled = false;
              btnCloudReload.textContent = '同期を更新';
            }
          });
      }

      if (btnCloudReload) {
        btnCloudReload.addEventListener('click', function() { fetchCloudRoster(false); });
      }

      function renderEditorMeta() {
        if (elAuthor) elAuthor.value = mySheet.authorName;
        if (elTitle) elTitle.value = mySheet.mainTitle;
        if (elDeadline) elDeadline.value = mySheet.deadline;
      }

      function renderEditorProgress() {
        var st = getStats(mySheet.completedPillars);
        if (elProgTxt) elProgTxt.textContent = st.completed + '/' + st.total + ' 達成 - ' + st.percent + '%';
        if (elProgBar) elProgBar.style.width = st.percent + '%';
      }

      function renderEditorDetail() {
        if (elDetKicker) elDetKicker.textContent = '要素 ' + (selectedPillar + 1) + ' の具体アクション';
        if (elDetTitle) elDetTitle.textContent = mySheet.pillars[selectedPillar] || ('要素 ' + (selectedPillar + 1));
        var done = Boolean(mySheet.completedPillars[selectedPillar]);
        if (elDetToggle) {
          elDetToggle.textContent = done ? '☑ 達成済み' : '☐ 達成にする';
          elDetToggle.style.background = done ? '#059669' : '#f8fafc';
          elDetToggle.style.color = done ? '#fff' : '#0f172a';
        }
        var arr = mySheet.actions[selectedPillar] || ['', '', ''];
        for (var i = 0; i < 3; i++) {
          if (elActs[i]) elActs[i].value = arr[i] || '';
        }
      }

      function renderEditorGrid() {
        if (!elGrid) return;
        elGrid.innerHTML = '';
        for (var cellIdx = 0; cellIdx < 9; cellIdx++) {
          if (cellIdx === 4) {
            var centerDiv = document.createElement('div');
            centerDiv.className = 'mandala-cell mandala-center';
            var cLabel = document.createElement('span');
            cLabel.style.cssText = 'font-size:11px;color:#67e8f9;font-weight:700;';
            cLabel.textContent = '大目標（核）';
            var cTa = document.createElement('textarea');
            cTa.rows = 3;
            cTa.style.textAlign = 'center';
            cTa.value = mySheet.centerGoal;
            cTa.addEventListener('input', function(e) {
              mySheet.centerGoal = e.target.value;
              saveMySheet();
            });
            centerDiv.appendChild(cLabel);
            centerDiv.appendChild(cTa);
            elGrid.appendChild(centerDiv);
            continue;
          }
          (function(pIdx) {
            var isSel = selectedPillar === pIdx;
            var isDone = Boolean(mySheet.completedPillars[pIdx]);
            var cell = document.createElement('div');
            cell.className = 'mandala-cell' + (isDone ? ' done' : '') + (isSel ? ' selected' : '');
            cell.addEventListener('click', function() {
              selectedPillar = pIdx;
              renderEditorGrid();
              renderEditorDetail();
            });
            var top = document.createElement('div');
            top.className = 'cell-top';
            var numSpan = document.createElement('span');
            numSpan.className = 'mono';
            numSpan.textContent = '要素' + (pIdx + 1);
            var chkBtn = document.createElement('button');
            chkBtn.type = 'button';
            chkBtn.className = 'cell-check-btn no-print' + (isDone ? ' done' : '');
            chkBtn.textContent = isDone ? '☑ 達成' : '☐ 未達';
            chkBtn.addEventListener('click', function(ev) {
              ev.stopPropagation();
              mySheet.completedPillars[pIdx] = !mySheet.completedPillars[pIdx];
              saveMySheet();
              renderEditorProgress();
              renderEditorGrid();
              renderEditorDetail();
            });
            top.appendChild(numSpan);
            top.appendChild(chkBtn);

            var ta = document.createElement('textarea');
            ta.rows = 2;
            ta.value = mySheet.pillars[pIdx] || '';
            ta.addEventListener('focus', function() {
              if (selectedPillar !== pIdx) {
                selectedPillar = pIdx;
                renderEditorDetail();
              }
            });
            ta.addEventListener('input', function(ev) {
              mySheet.pillars[pIdx] = ev.target.value;
              saveMySheet();
              if (selectedPillar === pIdx) renderEditorDetail();
            });

            var foot = document.createElement('span');
            foot.style.cssText = 'font-size:11px;color:' + (isDone ? '#065f46' : '#0891b2') + ';font-weight:600;';
            foot.textContent = isSel ? '編集中' : '詳細を見る';

            cell.appendChild(top);
            cell.appendChild(ta);
            cell.appendChild(foot);
            elGrid.appendChild(cell);
          })(GRID_MAP[cellIdx]);
        }
      }

      if (elAuthor) elAuthor.addEventListener('input', function(e) { mySheet.authorName = e.target.value; saveMySheet(); });
      if (elTitle) elTitle.addEventListener('input', function(e) { mySheet.mainTitle = e.target.value; saveMySheet(); });
      if (elDeadline) elDeadline.addEventListener('input', function(e) { mySheet.deadline = e.target.value; saveMySheet(); });
      if (elDetToggle) elDetToggle.addEventListener('click', function() {
        mySheet.completedPillars[selectedPillar] = !mySheet.completedPillars[selectedPillar];
        saveMySheet();
        renderEditorProgress();
        renderEditorGrid();
        renderEditorDetail();
      });
      elActs.forEach(function(inp, aIdx) {
        if (!inp) return;
        inp.addEventListener('input', function(e) {
          if (!mySheet.actions[selectedPillar]) mySheet.actions[selectedPillar] = ['', '', ''];
          mySheet.actions[selectedPillar][aIdx] = e.target.value;
          saveMySheet();
        });
      });

      document.getElementById('btn-export-json').addEventListener('click', function() { downloadJson(mySheet); });
      document.getElementById('btn-import-json').addEventListener('click', function() { document.getElementById('input-import-json').click(); });
      document.getElementById('input-import-json').addEventListener('change', function(e) {
        var f = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function() {
          try {
            var parsed = JSON.parse(String(reader.result || ''));
            if (!parsed || !Array.isArray(parsed.pillars)) throw new Error('bad');
            mySheet = normSheet(parsed);
            mySheet.isSample = false;
            saveMySheet();
            renderEditorMeta();
            renderEditorProgress();
            renderEditorGrid();
            renderEditorDetail();
            showToast('ok', '「' + (mySheet.authorName || f.name) + '」を読み込みました。');
          } catch(err) {
            showToast('err', 'JSONファイルの形式が正しくありません。');
          }
        };
        reader.readAsText(f);
      });
      document.getElementById('btn-print-poster').addEventListener('click', function() { printPoster(mySheet); });
      document.getElementById('btn-preset-0').addEventListener('click', function() {
        var p = MANDALA_PRESETS[0];
        mySheet.centerGoal = p.centerGoal; mySheet.pillars = p.pillars.slice(); mySheet.completedPillars = [false,false,false,false,false,false,false,false]; mySheet.actions = cloneObj(p.actions);
        saveMySheet(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
      });
      document.getElementById('btn-preset-1').addEventListener('click', function() {
        var p = MANDALA_PRESETS[1];
        mySheet.centerGoal = p.centerGoal; mySheet.pillars = p.pillars.slice(); mySheet.completedPillars = [false,false,false,false,false,false,false,false]; mySheet.actions = cloneObj(p.actions);
        saveMySheet(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
      });
      document.getElementById('btn-clear-mandala').addEventListener('click', function() {
        mySheet = normSheet({ id: 'my-sheet-' + Date.now(), centerGoal: '自分の大目標を入力', pillars: ['要素 1','要素 2','要素 3','要素 4','要素 5','要素 6','要素 7','要素 8'], completedPillars: [false,false,false,false,false,false,false,false], actions: {} });
        saveMySheet(); renderEditorMeta(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
      });

      /* Tab Switching & Board Logic */
      var tabEditorBtn = document.getElementById('tab-btn-editor');
      var tabBoardBtn = document.getElementById('tab-btn-board');
      var panelEditor = document.getElementById('panel-editor');
      var panelBoard = document.getElementById('panel-board');
      var boardCountEl = document.getElementById('board-count');
      var boardCardsEl = document.getElementById('board-cards');
      var sampleToggleBtn = document.getElementById('btn-sample-toggle');

      function switchTab(mode) {
        if (mode === 'editor') {
          tabEditorBtn.classList.add('active');
          tabBoardBtn.classList.remove('active');
          panelEditor.style.display = 'block';
          panelBoard.style.display = 'none';
        } else {
          tabBoardBtn.classList.add('active');
          tabEditorBtn.classList.remove('active');
          panelBoard.style.display = 'block';
          panelEditor.style.display = 'none';
          renderBoard();
          if (boardMode === 'cloud' && String(clubPasscode || '').trim() && (getActiveGasUrl() || hasPerSchoolUrlMapping())) {
            fetchCloudRoster(true);
          }
        }
      }
      tabEditorBtn.addEventListener('click', function() { switchTab('editor'); });
      tabBoardBtn.addEventListener('click', function() { switchTab('board'); });

      var titleSelectEl = document.getElementById('board-title-select');
      var filterCountEl = document.getElementById('board-filter-count');
      document.querySelectorAll('.grade-chip').forEach(function(btn) {
        btn.addEventListener('click', function() {
          document.querySelectorAll('.grade-chip').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          gradeFilter = btn.getAttribute('data-grade') || 'all';
          renderBoard();
        });
      });
      if (titleSelectEl) {
        titleSelectEl.addEventListener('change', function(e) {
          titleFilter = e.target.value || 'all';
          renderBoard();
        });
      }

      document.getElementById('btn-push-board').addEventListener('click', function() {
        var snap = normSheet(mySheet);
        if (!snap.authorName.trim()) snap.authorName = '自分の目標シート';
        if (!snap.mainTitle.trim()) snap.mainTitle = 'タイトル未設定';
        if (!snap.deadline.trim()) snap.deadline = '期限未設定';
        snap.isSample = false;
        snap.isCloud = false;
        localRoster = localRoster.filter(function(s) { return s.id !== snap.id; });
        localRoster.unshift(snap);
        saveLocalRoster();
        boardMode = 'local';
        switchBoardMode('local');
        switchTab('board');
        showToast('ok', '「' + snap.authorName + '」をローカル一覧へ保存しました。');
      });

      function renderBoard() {
        var currentRoster = boardMode === 'cloud' ? cloudRoster : localRoster;
        updateCountsUi();
        var hasSample = localRoster.some(function(s) { return s.isSample; });
        if (sampleToggleBtn) sampleToggleBtn.textContent = hasSample ? 'サンプルをクリア' : 'サンプルを再表示';

        if (titleSelectEl) {
          var seenTitles = {};
          var opts = '<option value="all">すべてのタイトル</option>';
          currentRoster.forEach(function(s) {
            var t = String(s.mainTitle || '').trim();
            if (t && !seenTitles[t]) {
              seenTitles[t] = true;
              opts += '<option value="' + esc(t) + '">' + esc(t) + '</option>';
            }
          });
          titleSelectEl.innerHTML = opts;
          titleSelectEl.value = seenTitles[titleFilter] ? titleFilter : 'all';
          titleFilter = titleSelectEl.value;
        }

        var filtered = currentRoster.filter(function(sheet) {
          if (gradeFilter !== 'all' && extractGrade(sheet.authorName) !== gradeFilter) return false;
          if (titleFilter !== 'all' && String(sheet.mainTitle || '').trim() !== titleFilter) return false;
          return true;
        });

        if (filterCountEl) filterCountEl.textContent = '表示 ' + filtered.length + ' / ' + currentRoster.length + '件';
        if (!boardCardsEl) return;
        boardCardsEl.innerHTML = '';
        if (filtered.length === 0) {
          var emptyMsg = boardMode === 'cloud'
            ? (currentRoster.length === 0
                ? 'クラウド一覧にデータがありません。上の枠に「部内共通パスコード」を入力し、「同期を更新」を押してください。'
                : '絞り込み条件に一致するクラウドシートがありません。')
            : (currentRoster.length === 0
                ? 'ローカル一覧にシートがありません。「JSONファイルをインポート」または作成画面の「ローカル一覧へ保存」から追加してください。'
                : '絞り込み条件に一致するローカルシートがありません。');
          boardCardsEl.innerHTML = '<div class="subcard" style="grid-column:1/-1;text-align:center;">' + emptyMsg + '</div>';
          return;
        }
        filtered.forEach(function(sheet) {
          var st = getStats(sheet.completedPillars);
          var card = document.createElement('div');
          card.className = 'board-card';
          card.addEventListener('click', function() { openModal(boardMode, sheet.id); });

          var miniHtml = '';
          for (var i = 0; i < 9; i++) {
            if (i === 4) miniHtml += '<div class="mini-sq center"></div>';
            else {
              var pIdx = GRID_MAP[i];
              miniHtml += '<div class="mini-sq' + (sheet.completedPillars[pIdx] ? ' done' : '') + '"></div>';
            }
          }

          var badgeSuffix = boardMode === 'cloud' ? ' · <span style="color:#059669;">クラウド</span>' : (sheet.isSample ? ' · サンプル' : ' · ローカル');
          card.innerHTML = ''
            + '<div>'
            + '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">'
            + '    <div style="min-width:0;">'
            + '      <div style="font-size:12px;color:#0891b2;font-weight:600;">' + esc(sheet.mainTitle || 'タイトル未設定') + badgeSuffix + '</div>'
            + '      <div style="font-size:16px;font-weight:700;margin-top:2px;">' + esc(sheet.authorName || '名前未設定') + '</div>'
            + '      <div style="font-size:12px;color:#64748b;">目標期限：' + esc(sheet.deadline || '未設定') + '</div>'
            + '    </div>'
            + '    <button type="button" class="btn-secondary no-print card-del-btn" style="padding:4px 8px;min-height:28px;">削除</button>'
            + '  </div>'
            + '  <div style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1px solid #f1f5f9;border-radius:8px;padding:10px;margin-top:12px;">'
            + '    <div class="minimap">' + miniHtml + '</div>'
            + '    <div style="min-width:0;flex:1;">'
            + '      <div style="font-size:11px;color:#64748b;">中心の大目標</div>'
            + '      <div style="font-size:13px;font-weight:700;white-space:pre-line;line-height:1.3;">' + esc(sheet.centerGoal) + '</div>'
            + '    </div>'
            + '  </div>'
            + '</div>'
            + '<div>'
            + '  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">'
            + '    <span class="mono" style="color:#059669;">' + st.completed + '/' + st.total + ' 達成 - ' + st.percent + '%</span>'
            + '    <span style="color:#0891b2;">詳細・印刷</span>'
            + '  </div>'
            + '  <div class="m-bar-bg"><div class="m-bar-fill" style="width:' + st.percent + '%;"></div></div>'
            + '</div>';

          card.querySelector('.card-del-btn').addEventListener('click', function(ev) {
            ev.stopPropagation();
            if (boardMode === 'cloud') {
              cloudRoster = cloudRoster.filter(function(x) { return x.id !== sheet.id; });
              saveCloudRoster();
            } else {
              localRoster = localRoster.filter(function(x) { return x.id !== sheet.id; });
              saveLocalRoster();
            }
            renderBoard();
          });
          boardCardsEl.appendChild(card);
        });
      }

      function processBatchFiles(files) {
        if (!files || files.length === 0) return;
        var arr = Array.prototype.slice.call(files);
        var doneCount = 0, loaded = 0;
        arr.forEach(function(file) {
          var r = new FileReader();
          r.onload = function() {
            try {
              var parsed = JSON.parse(String(r.result || ''));
              if (parsed && Array.isArray(parsed.pillars)) {
                var norm = normSheet(parsed, 'imp-' + Date.now() + '-' + Math.random().toString(36).slice(2,6));
                if (!norm.authorName) norm.authorName = file.name.replace(/\\.json$/i, '');
                norm.isSample = false;
                norm.isCloud = false;
                localRoster = localRoster.filter(function(x) { return x.id !== norm.id; });
                localRoster.push(norm);
                loaded++;
              }
            } catch(e) {}
            doneCount++;
            if (doneCount === arr.length) {
              saveLocalRoster();
              renderBoard();
              if (loaded > 0) showToast('ok', loaded + '名分のJSONファイルをローカル一覧に読み込みました。');
              else showToast('err', '読み込める目標データ（JSON）が見つかりませんでした。');
            }
          };
          r.readAsText(file);
        });
      }

      document.getElementById('btn-batch-import').addEventListener('click', function() { document.getElementById('input-batch-import').click(); });
      document.getElementById('input-batch-import').addEventListener('change', function(e) {
        processBatchFiles(e.target.files);
        e.target.value = '';
      });
      var dropzone = document.getElementById('board-dropzone');
      if (dropzone) {
        dropzone.addEventListener('dragover', function(e) { e.preventDefault(); dropzone.classList.add('drag'); });
        dropzone.addEventListener('dragleave', function() { dropzone.classList.remove('drag'); });
        dropzone.addEventListener('drop', function(e) {
          e.preventDefault();
          dropzone.classList.remove('drag');
          processBatchFiles(e.dataTransfer.files);
        });
      }
      if (sampleToggleBtn) {
        sampleToggleBtn.addEventListener('click', function() {
          var hasSample = localRoster.some(function(s) { return s.isSample; });
          if (hasSample) {
            localRoster = localRoster.filter(function(s) { return !s.isSample; });
            showToast('ok', 'サンプルデータをクリアしました。');
          } else {
            var nonSamples = localRoster.filter(function(s) { return !s.isSample; });
            localRoster = MANDALA_SAMPLES.map(function(s) { return normSheet(s, s.id); }).concat(nonSamples);
            showToast('ok', 'サンプルデータを再表示しました。');
          }
          saveLocalRoster();
          renderBoard();
        });
      }

      var modalEl = document.getElementById('m-modal');
      var modalBoxEl = document.getElementById('m-modal-box');
      if (modalEl) {
        modalEl.addEventListener('click', function(e) {
          if (e.target === modalEl) { modalSheetId = null; modalEl.classList.remove('open'); }
        });
      }
      function openModal(mode, id) {
        modalMode = mode === 'cloud' ? 'cloud' : 'local';
        modalSheetId = id;
        modalPillar = 0;
        renderModal();
        if (modalEl) modalEl.classList.add('open');
      }
      function renderModal() {
        if (!modalBoxEl || !modalSheetId) return;
        var listRef = modalMode === 'cloud' ? cloudRoster : localRoster;
        var sheet = listRef.filter(function(s) { return s.id === modalSheetId; })[0];
        if (!sheet) return;
        var st = getStats(sheet.completedPillars);
        var gridHtml = '';
        for (var i = 0; i < 9; i++) {
          if (i === 4) {
            gridHtml += '<div class="mandala-cell mandala-center" style="justify-content:center;text-align:center;">'
              + '<div style="font-size:10px;color:#67e8f9;">大目標</div>'
              + '<div style="font-size:13px;font-weight:700;margin-top:4px;white-space:pre-line;">' + esc(sheet.centerGoal) + '</div>'
              + '</div>';
          } else {
            var pIdx = GRID_MAP[i];
            var done = Boolean(sheet.completedPillars[pIdx]);
            var sel = modalPillar === pIdx;
            gridHtml += '<div class="mandala-cell' + (done ? ' done' : '') + (sel ? ' selected' : '') + '" data-mpidx="' + pIdx + '">'
              + '<div class="cell-top"><span class="mono">要素' + (pIdx + 1) + '</span>'
              + '<button type="button" class="cell-check-btn' + (done ? ' done' : '') + '" data-mtoggle="' + pIdx + '">' + (done ? '☑ 達成' : '☐ 未達') + '</button></div>'
              + '<div style="font-size:13px;font-weight:700;margin-top:4px;">' + esc(sheet.pillars[pIdx]) + '</div>'
              + '<div style="font-size:11px;color:#0891b2;">' + (sel ? '表示中' : '詳細') + '</div>'
              + '</div>';
          }
        }
        var acts = sheet.actions[modalPillar] || ['', '', ''];
        modalBoxEl.innerHTML = ''
          + '<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #e2e8f0;padding-bottom:12px;">'
          + '  <div>'
          + '    <div style="font-size:12px;color:#0891b2;font-weight:600;">' + esc(sheet.mainTitle || 'タイトル未設定') + ' · 期限：' + esc(sheet.deadline || '未設定') + '</div>'
          + '    <h3 style="margin:4px 0 0;font-size:19px;">' + esc(sheet.authorName || '名前未設定') + ' の目標マンダラチャート</h3>'
          + '  </div>'
          + '  <button type="button" class="btn-secondary" id="modal-close-btn">閉じる</button>'
          + '</div>'
          + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-top:14px;">'
          + '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">'
          + '    <strong class="mono" style="color:#059669;">現在の達成率：' + st.completed + '/' + st.total + ' 達成 - ' + st.percent + '%</strong>'
          + '    <div style="display:flex;gap:8px;flex-wrap:wrap;">'
          + '      <button type="button" class="btn-primary" id="modal-print-btn">このシートを掲示用に印刷（PDF保存）</button>'
          + '      <button type="button" class="btn-secondary" id="modal-json-btn">JSON保存</button>'
          + '      <button type="button" class="btn-secondary" id="modal-load-btn">編集画面に読み込む</button>'
          + '    </div>'
          + '  </div>'
          + '  <div class="m-bar-bg"><div class="m-bar-fill" style="width:' + st.percent + '%;"></div></div>'
          + '</div>'
          + '<div class="m-workspace">'
          + '  <div class="mandala-grid">' + gridHtml + '</div>'
          + '  <div class="m-detail-panel">'
          + '    <div class="mono" style="font-size:12px;color:#0891b2;font-weight:700;">要素 ' + (modalPillar + 1) + ' の行動アクション</div>'
          + '    <h4 style="margin:4px 0 10px;">' + esc(sheet.pillars[modalPillar]) + '</h4>'
          + '    <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;">'
          + '      <div class="subcard" style="margin:0;padding:10px;">1. ' + esc(acts[0] || '（未記入）') + '</div>'
          + '      <div class="subcard" style="margin:0;padding:10px;">2. ' + esc(acts[1] || '（未記入）') + '</div>'
          + '      <div class="subcard" style="margin:0;padding:10px;">3. ' + esc(acts[2] || '（未記入）') + '</div>'
          + '    </div>'
          + '  </div>'
          + '</div>';

        document.getElementById('modal-close-btn').addEventListener('click', function() { modalSheetId = null; modalEl.classList.remove('open'); });
        document.getElementById('modal-print-btn').addEventListener('click', function() { printPoster(sheet); });
        document.getElementById('modal-json-btn').addEventListener('click', function() { downloadJson(sheet); });
        document.getElementById('modal-load-btn').addEventListener('click', function() {
          mySheet = normSheet(sheet);
          saveMySheet();
          switchSaveMode(modalMode === 'cloud' ? 'cloud' : 'local');
          renderEditorMeta(); renderEditorProgress(); renderEditorGrid(); renderEditorDetail();
          modalSheetId = null; modalEl.classList.remove('open');
          switchTab('editor');
          showToast('ok', '「' + sheet.authorName + '」を編集画面へ読み込みました。');
        });
        modalBoxEl.querySelectorAll('[data-mpidx]').forEach(function(el) {
          el.addEventListener('click', function() {
            modalPillar = Number(el.getAttribute('data-mpidx'));
            renderModal();
          });
        });
        modalBoxEl.querySelectorAll('[data-mtoggle]').forEach(function(btn) {
          btn.addEventListener('click', function(ev) {
            ev.stopPropagation();
            var idx = Number(btn.getAttribute('data-mtoggle'));
            sheet.completedPillars[idx] = !sheet.completedPillars[idx];
            if (modalMode === 'cloud') saveCloudRoster();
            else saveLocalRoster();
            renderModal();
            renderBoard();
          });
        });
      }

      /* GAS Setup Modal */
      var gasModalEl = document.getElementById('gas-guide-modal');
      var gasBoxEl = document.getElementById('gas-guide-box');
      var btnOpenGasGuide = document.getElementById('btn-open-gas-guide');
      if (gasModalEl) {
        gasModalEl.addEventListener('click', function(e) {
          if (e.target === gasModalEl) gasModalEl.classList.remove('open');
        });
      }
      function renderGasGuideModal() {
        if (!gasBoxEl) return;
        var savedCustomUrl = '';
        try { savedCustomUrl = localStorage.getItem('${gt}') || ''; } catch(e) {}
        var stepsHtml = GAS_SETUP_STEPS.map(function(st) {
          return '<div class="subcard" style="margin-bottom:8px;padding:10px 12px;">'
            + '<div style="font-weight:700;font-size:13px;"><span class="mono" style="color:#0891b2;">STEP ' + esc(st.step) + '.</span> ' + esc(st.title) + '</div>'
            + '<div style="font-size:12.5px;color:#475569;margin-top:4px;">' + esc(st.detail) + '</div>'
            + '</div>';
        }).join('');
        var urlSection = (GAS_WEB_APP_URL || '').trim()
          ? '<div class="tip">HTML内の定数 <code>GAS_WEB_APP_URL</code> にURLが設定されています。</div>'
          : '<div style="background:#ecfeff;border:1px solid #a5f3fc;border-radius:10px;padding:12px;margin-bottom:14px;">'
            + '<label class="m-label" for="gas-url-override">ウェブアプリURL設定（HTML内の GAS_WEB_APP_URL に貼るか、ここから保存）</label>'
            + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">'
            + '<input class="m-input" id="gas-url-override" style="flex:1;min-width:220px;" value="' + esc(savedCustomUrl) + '" placeholder="https://script.google.com/macros/s/.../exec" />'
            + '<button type="button" class="btn-primary" id="btn-save-gas-url">URLを保存</button>'
            + '</div></div>';
        gasBoxEl.innerHTML = ''
          + '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:10px;margin-bottom:14px;">'
          + '  <h3 style="margin:0;">Googleスプレッドシート連携（GAS設定手順 ＆ コード.gs）</h3>'
          + '  <button type="button" class="btn-secondary" id="gas-close-btn">閉じる</button>'
          + '</div>'
          + urlSection
          + '<h4 style="margin:0 0 8px;">複数校分離の導入手順（' + GAS_SETUP_STEPS.length + 'ステップ）</h4>' + stepsHtml
          + '<div style="display:flex;justify-content:space-between;align-items:center;margin:14px 0 6px;flex-wrap:wrap;gap:8px;">'
          + '  <h4 style="margin:0;">GAS用ソースコード（コード.gs）</h4>'
          + '  <div style="display:flex;gap:8px;">'
          + '    <button type="button" class="btn-dark" id="btn-copy-gas-gs">コードをコピー</button>'
          + '    <button type="button" class="btn-secondary" id="btn-dl-gas-gs">コード.gs 保存</button>'
          + '  </div>'
          + '</div>'
          + '<pre class="gas-pre">' + esc(GAS_CODE_GS) + '</pre>';
        document.getElementById('gas-close-btn').addEventListener('click', function() { gasModalEl.classList.remove('open'); });
        var saveUrlBtn = document.getElementById('btn-save-gas-url');
        if (saveUrlBtn) {
          saveUrlBtn.addEventListener('click', function() {
            var val = (document.getElementById('gas-url-override').value || '').trim();
            if (val && !isValidGasUrl(val)) {
              showToast('err', 'https:// から始まるGASウェブアプリURLを入力してください。');
              return;
            }
            try {
              if (val) localStorage.setItem('${gt}', val);
              else localStorage.removeItem('${gt}');
            } catch(e) {}
            syncCloudStatusUi();
            gasModalEl.classList.remove('open');
            showToast('ok', val ? 'GASウェブアプリURLを保存しました。' : 'GAS URL設定をクリアしました。');
          });
        }
        document.getElementById('btn-copy-gas-gs').addEventListener('click', function() {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(GAS_CODE_GS).then(function() {
              showToast('ok', 'コード.gs をクリップボードにコピーしました。');
            });
          }
        });
        document.getElementById('btn-dl-gas-gs').addEventListener('click', function() {
          var b = new Blob([GAS_CODE_GS], { type: 'text/plain;charset=utf-8' });
          var u = URL.createObjectURL(b);
          var a = document.createElement('a');
          a.href = u; a.download = 'コード.gs';
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          URL.revokeObjectURL(u);
        });
      }
      if (btnOpenGasGuide) {
        btnOpenGasGuide.addEventListener('click', function() {
          renderGasGuideModal();
          if (gasModalEl) gasModalEl.classList.add('open');
        });
      }

      syncCloudStatusUi();
      syncPasscodeUi();
      switchSaveMode('local');
      switchBoardMode('local');
      renderEditorMeta();
      renderEditorProgress();
      renderEditorGrid();
      renderEditorDetail();
      updateCountsUi();

      /* ==================== CHECKLIST ==================== */
      var items = DEFAULT_ITEMS.slice();
      var checks = {};
      try {
        var si = JSON.parse(localStorage.getItem('standalone_items_v1') || 'null');
        if (Array.isArray(si) && si.length > 0) items = si;
        checks = JSON.parse(localStorage.getItem('standalone_checks_v1') || '{}');
      } catch(e) {}

      var container = document.getElementById('checklist-container');
      var prog = document.getElementById('check-progress');
      function saveItems() {
        try { localStorage.setItem('standalone_items_v1', JSON.stringify(items)); } catch(e) {}
      }
      function saveChecks() {
        try { localStorage.setItem('standalone_checks_v1', JSON.stringify(checks)); } catch(e) {}
      }
      function updateProg() {
        var total = items.length, done = 0;
        items.forEach(function(it) { if (checks[it.id]) done++; });
        if (prog) prog.textContent = (total ? Math.round((done / total) * 100) : 0) + '% (' + done + '/' + total + ')';
      }
      function renderChecklist() {
        if (!container) return;
        container.innerHTML = '';
        items.forEach(function(it, idx) {
          var wrap = document.createElement('div');
          wrap.className = 'check-item';
          var label = document.createElement('label');
          label.className = 'check-main';
          var cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = !!checks[it.id];
          cb.addEventListener('change', function() {
            checks[it.id] = cb.checked;
            saveChecks();
            updateProg();
          });
          var textWrap = document.createElement('div');
          var title = document.createElement('div');
          title.className = 'check-title';
          title.textContent = '[' + it.category + '] ' + it.label + '（担当：' + it.owner + '）';
          var detail = document.createElement('div');
          detail.className = 'check-detail';
          detail.textContent = it.detail;
          textWrap.appendChild(title);
          textWrap.appendChild(detail);
          label.appendChild(cb);
          label.appendChild(textWrap);

          var actions = document.createElement('div');
          actions.className = 'check-actions';
          var editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'btn-secondary';
          editBtn.textContent = '編集';
          editBtn.addEventListener('click', function() {
            var nextLabel = prompt('確認項目名を入力', it.label);
            if (nextLabel !== null && nextLabel.trim()) {
              it.label = nextLabel.trim();
              var nextOwner = prompt('担当を入力', it.owner);
              if (nextOwner !== null) it.owner = nextOwner.trim() || '未設定';
              var nextDetail = prompt('補足説明を入力', it.detail);
              if (nextDetail !== null) it.detail = nextDetail.trim();
              saveItems();
              renderChecklist();
            }
          });
          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn-secondary';
          delBtn.textContent = '削除';
          delBtn.addEventListener('click', function() {
            items.splice(idx, 1);
            delete checks[it.id];
            saveItems();
            saveChecks();
            renderChecklist();
          });
          actions.appendChild(editBtn);
          actions.appendChild(delBtn);

          wrap.appendChild(label);
          wrap.appendChild(actions);
          container.appendChild(wrap);
        });
        updateProg();
      }
      renderChecklist();

      var addForm = document.getElementById('add-check-form');
      document.getElementById('btn-toggle-add').addEventListener('click', function() {
        addForm.classList.toggle('open');
      });
      document.getElementById('btn-save-new').addEventListener('click', function() {
        var lbl = document.getElementById('new-label').value.trim();
        if (!lbl) return;
        items.push({
          id: 'custom-' + Date.now(),
          category: document.getElementById('new-cat').value.trim() || '学校独自の確認項目',
          label: lbl,
          owner: document.getElementById('new-owner').value.trim() || '部長・顧問',
          detail: document.getElementById('new-detail').value.trim() || ''
        });
        document.getElementById('new-label').value = '';
        document.getElementById('new-owner').value = '';
        document.getElementById('new-detail').value = '';
        addForm.classList.remove('open');
        saveItems();
        renderChecklist();
      });
      document.getElementById('btn-reset-checks').addEventListener('click', function() {
        checks = {};
        saveChecks();
        renderChecklist();
      });
      document.getElementById('btn-reset-template').addEventListener('click', function() {
        items = DEFAULT_ITEMS.slice();
        checks = {};
        saveItems();
        saveChecks();
        renderChecklist();
      });

      var memo = document.getElementById('standalone-memo');
      try {
        if (memo) {
          var savedMemo = localStorage.getItem('standalone_memo_v1');
          if (savedMemo !== null) memo.value = savedMemo;
          memo.addEventListener('input', function() {
            localStorage.setItem('standalone_memo_v1', memo.value);
          });
        }
      } catch(e) {}
    })();
  <\/script>
</body>
</html>`}function qt(){let[e,t]=(0,C.useState)(null),[n,r]=(0,C.useState)(!1),[i,a]=(0,C.useState)(!1);return(0,C.useEffect)(()=>{let e=window.matchMedia(`(display-mode: standalone)`).matches||window.navigator.standalone===!0;r(e);let n=window.navigator.userAgent.toLowerCase(),i=/iphone|ipad|ipod/.test(n);a(i);let o=e=>{e.preventDefault(),t(e)},s=()=>{r(!0),t(null)};return window.addEventListener(`beforeinstallprompt`,o),window.addEventListener(`appinstalled`,s),()=>{window.removeEventListener(`beforeinstallprompt`,o),window.removeEventListener(`appinstalled`,s)}},[]),{isInstallable:!!e,isInstalled:n,isIOS:i,install:async()=>{if(!e)return!1;await e.prompt();let{outcome:n}=await e.userChoice;return n===`accepted`&&(r(!0),t(null),!0)}}}function Jt(){let[e,t]=(0,C.useState)(typeof navigator<`u`?navigator.onLine:!0);return(0,C.useEffect)(()=>{let e=()=>t(!0),n=()=>t(!1);return window.addEventListener(`online`,e),window.addEventListener(`offline`,n),()=>{window.removeEventListener(`online`,e),window.removeEventListener(`offline`,n)}},[]),e}var Yt=()=>{let{isInstallable:e,isInstalled:t,isIOS:n,install:r}=qt(),[i,a]=(0,C.useState)(!1);return t?null:e?(0,k.jsxs)(`button`,{type:`button`,onClick:r,className:`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0`,children:[(0,k.jsx)(Ce,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),`アプリとしてインストール`]}):n?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>a(!0),className:`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0`,children:[(0,k.jsx)(qe,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),`ホーム画面に追加 (iOS)`]}),i&&(0,k.jsx)(`div`,{className:`no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-4`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`ios-pwa-title`,onClick:()=>a(!1),children:(0,k.jsxs)(`div`,{className:`w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-5 shadow-xl text-slate-900`,onClick:e=>e.stopPropagation(),children:[(0,k.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,k.jsx)(`h3`,{id:`ios-pwa-title`,className:`text-base font-bold text-slate-900`,children:`iPhone / iPad でアプリ化する手順`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>a(!1),"aria-label":`閉じる`,className:`p-1.5 rounded-lg text-slate-500 hover:bg-slate-100`,children:(0,k.jsx)(nt,{className:`w-4 h-4`})})]}),(0,k.jsxs)(`ol`,{className:`mt-3 space-y-2.5 text-sm text-slate-700 leading-relaxed`,children:[(0,k.jsxs)(`li`,{className:`flex items-start gap-2`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular font-bold text-cyan-700`,children:`1.`}),(0,k.jsxs)(`span`,{children:[`Safariのツールバーにある `,(0,k.jsxs)(`strong`,{className:`inline-flex items-center gap-1`,children:[(0,k.jsx)(We,{className:`w-3.5 h-3.5 text-cyan-700`,"aria-hidden":`true`}),`共有`]}),` ボタンをタップします。`]})]}),(0,k.jsxs)(`li`,{className:`flex items-start gap-2`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular font-bold text-cyan-700`,children:`2.`}),(0,k.jsxs)(`span`,{children:[`下へスクロールし、`,(0,k.jsx)(`strong`,{children:`「ホーム画面に追加」`}),`をタップします。`]})]}),(0,k.jsxs)(`li`,{className:`flex items-start gap-2`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular font-bold text-cyan-700`,children:`3.`}),(0,k.jsxs)(`span`,{children:[`右上の`,(0,k.jsx)(`strong`,{children:`「追加」`}),`を押すと、ホーム画面から専用アプリとして起動できます。`]})]})]}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>a(!1),className:`mt-4 w-full min-h-[42px] rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors`,children:`閉じる`})]})})]}):null},Xt=()=>Jt()?null:(0,k.jsxs)(`div`,{role:`status`,className:`no-print fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3 py-2 text-xs font-semibold text-white shadow-lg`,children:[(0,k.jsx)(`span`,{className:`h-2 w-2 rounded-full bg-white animate-pulse`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`オフラインモード — 保存済みキャッシュで動作中`})]});function Zt(){let[e,t]=(0,C.useState)(`all`),[n,r]=(0,C.useState)(`chapter-1`),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(!1),[c,l]=(0,C.useState)(!1),u=it.filter(t=>e===`all`||t.audiences.includes(e)),d=t=>{if(e===`all`)return!0;let n=it.find(e=>e.id===t);return!n||n.audiences.includes(e)};(0,C.useEffect)(()=>{let e=new IntersectionObserver(e=>{let t=e.filter(e=>e.isIntersecting).sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top);t.length>0&&r(t[0].target.id)},{rootMargin:`-20% 0px -65% 0px`,threshold:.05});return it.forEach(t=>{let n=document.getElementById(t.id);n&&e.observe(n)}),()=>e.disconnect()},[e]);let f=e=>{d(e)||t(`all`),a(!1),setTimeout(()=>{let t=document.getElementById(e);t&&t.scrollIntoView({behavior:`smooth`,block:`start`})},30)};return(0,k.jsxs)(`div`,{className:`min-h-screen bg-slate-50 text-slate-900 flex flex-col`,children:[(0,k.jsxs)(`header`,{className:`no-print sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur-sm text-white`,children:[(0,k.jsxs)(`div`,{className:`mx-auto max-w-7xl px-2.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4`,children:[(0,k.jsxs)(`a`,{href:`#top`,className:`text-xs sm:text-base lg:text-lg font-bold tracking-tight text-white truncate min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded`,children:[(0,k.jsx)(`span`,{className:`sm:hidden`,children:`eスポーツ部`}),(0,k.jsx)(`span`,{className:`hidden sm:inline lg:hidden`,children:`高校eスポーツ部 マニュアル`}),(0,k.jsx)(`span`,{className:`hidden lg:inline`,children:`高校eスポーツ部 運営・活動マニュアル`})]}),(0,k.jsxs)(`nav`,{className:`hidden xl:flex items-center gap-5 text-sm font-medium text-slate-300 shrink-0`,"aria-label":`主要セクション`,children:[(0,k.jsx)(`a`,{href:`#chapter-1`,onClick:e=>{e.preventDefault(),f(`chapter-1`)},className:`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0`,children:`理念と規律`}),(0,k.jsx)(`a`,{href:`#chapter-4`,onClick:e=>{e.preventDefault(),f(`chapter-4`)},className:`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0`,children:`準備とDiscord`}),(0,k.jsx)(`a`,{href:`#chapter-5`,onClick:e=>{e.preventDefault(),f(`chapter-5`)},className:`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0`,children:`大会と目標`}),(0,k.jsx)(`a`,{href:`#chapter-8`,onClick:e=>{e.preventDefault(),f(`chapter-8`)},className:`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0`,children:`練習と引継ぎ`})]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-1.5 sm:gap-2 shrink-0`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>f(`chapter-6`),title:`マンダラチャートを作成する`,"aria-label":`マンダラチャートを作成する`,className:`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 min-h-[38px] sm:min-h-[40px] text-[11px] sm:text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300`,children:[(0,k.jsx)(Xe,{className:`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`sm:hidden`,children:`目標作成`}),(0,k.jsx)(`span`,{className:`hidden sm:inline lg:hidden`,children:`マンダラ作成`}),(0,k.jsx)(`span`,{className:`hidden lg:inline`,children:`マンダラチャートを作成する`})]}),(0,k.jsxs)(`button`,{type:`button`,onClick:Gt,title:`単一HTMLファイルを保存 (.html)`,"aria-label":`単一HTMLファイルを保存 (.html)`,className:`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 min-h-[38px] sm:min-h-[40px] text-[11px] sm:text-xs font-medium rounded-lg border border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400`,children:[(0,k.jsx)(Ce,{className:`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`sm:hidden`,children:`HTML保存`}),(0,k.jsx)(`span`,{className:`hidden sm:inline lg:hidden`,children:`単一HTML保存`}),(0,k.jsx)(`span`,{className:`hidden lg:inline`,children:`単一HTMLファイルを保存`})]}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>a(e=>!e),"aria-label":`目次メニューを開く`,className:`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors shrink-0`,children:i?(0,k.jsx)(nt,{className:`w-5 h-5`}):(0,k.jsx)(Ne,{className:`w-5 h-5`})}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>window.print(),"aria-label":`印刷 / PDF保存`,className:`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 min-h-[38px] sm:min-h-[40px] text-[11px] sm:text-xs font-semibold rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300`,children:[(0,k.jsx)(Be,{className:`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{className:`sm:hidden`,children:`PDF`}),(0,k.jsx)(`span`,{className:`hidden sm:inline`,children:`印刷 / PDF保存`})]})]})]}),i&&(0,k.jsxs)(`div`,{className:`lg:hidden border-t border-slate-800 bg-slate-900 px-3 py-3 max-h-[70vh] overflow-y-auto`,children:[(0,k.jsx)(`p`,{className:`text-xs font-semibold text-slate-400 mb-2`,children:`章を選択して移動`}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-1.5`,children:it.map(e=>(0,k.jsxs)(`button`,{type:`button`,onClick:()=>f(e.id),className:`flex items-center gap-2.5 text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm transition-colors ${n===e.id?`bg-slate-800 text-cyan-300 font-semibold`:`text-slate-300 hover:bg-slate-800/70`}`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular text-xs text-cyan-400 shrink-0`,children:e.number}),(0,k.jsx)(`span`,{className:`truncate`,children:e.shortTitle})]},e.id))})]})]}),(0,k.jsx)(`section`,{id:`top`,className:`bg-slate-900 text-white border-b border-slate-800`,children:(0,k.jsxs)(`div`,{className:`mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14`,children:[(0,k.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch`,children:[(0,k.jsxs)(`div`,{className:`lg:col-span-7 flex flex-col justify-center`,children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-cyan-300`,children:[(0,k.jsx)(`span`,{children:`部員・新入生・顧問教員 共通ハンドブック`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`自主運営＆引き継ぎ対応`})]}),(0,k.jsxs)(`h1`,{className:`mt-2.5 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight`,children:[(0,k.jsx)(`span`,{className:`block`,children:`高校eスポーツ部`}),(0,k.jsx)(`span`,{className:`block`,children:`活動・運営マニュアル`})]}),(0,k.jsx)(`p`,{className:`mt-3 sm:mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl`,children:`新入部員のオンボーディングからコンプライアンス規範、全国大会に向けた目標設計、顧問の先生や部長が交代してもスムーズに引き継げる運用ルールまでを体系化した公式ガイドです。`}),(0,k.jsx)(`div`,{className:`no-print mt-4 sm:mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 empty:hidden`,children:(0,k.jsx)(Yt,{})})]}),(0,k.jsx)(`div`,{className:`lg:col-span-5`,children:(0,k.jsx)(`div`,{className:`h-44 sm:h-60 lg:h-full min-h-[176px] rounded-xl overflow-hidden border border-slate-700 bg-slate-800`,children:o?(0,k.jsxs)(`div`,{className:`w-full h-full min-h-[176px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-800 to-slate-900`,children:[(0,k.jsx)(Fe,{className:`w-10 h-10 text-cyan-400 mb-2`,"aria-hidden":`true`}),(0,k.jsx)(`p`,{className:`text-sm font-semibold text-white`,children:`高校eスポーツ部 活動環境`}),(0,k.jsx)(`p`,{className:`text-xs text-slate-400 mt-1`,children:`チーム連携・自主運営・引き継ぎ標準ガイド`})]}):(0,k.jsx)(`img`,{src:`/e-Sports_Manual//src/assets/images/hero_esports_clubroom_1795105194469.jpg`,alt:`高校eスポーツ部の活動スペースと共有パソコン環境`,referrerPolicy:`no-referrer`,onError:()=>s(!0),className:`w-full h-full object-cover`})})})]}),(0,k.jsxs)(`div`,{className:`mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4`,children:[(0,k.jsxs)(`div`,{className:`rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3`,children:[(0,k.jsx)(`p`,{className:`text-[11px] sm:text-xs text-slate-400`,children:`活動の基盤`}),(0,k.jsx)(`p`,{className:`mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white`,children:`リアルでの対話と協働`})]}),(0,k.jsxs)(`div`,{className:`rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3`,children:[(0,k.jsx)(`p`,{className:`text-[11px] sm:text-xs text-slate-400`,children:`最重要規範`}),(0,k.jsx)(`p`,{className:`mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white`,children:`ネットリテラシー・礼儀`})]}),(0,k.jsxs)(`div`,{className:`rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3`,children:[(0,k.jsx)(`p`,{className:`text-[11px] sm:text-xs text-slate-400`,children:`主な目標大会`}),(0,k.jsx)(`p`,{className:`mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white`,children:`STAGE:0・NASEF選手権`})]}),(0,k.jsxs)(`div`,{className:`rounded-lg bg-slate-800/70 border border-slate-700/80 px-3 py-2.5 sm:px-4 sm:py-3`,children:[(0,k.jsx)(`p`,{className:`text-[11px] sm:text-xs text-slate-400`,children:`育成と継続`}),(0,k.jsx)(`p`,{className:`mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white`,children:`自主練習と標準引き継ぎ`})]})]})]})}),(0,k.jsx)(`div`,{className:`no-print border-b border-slate-200 bg-white`,children:(0,k.jsx)(`div`,{className:`mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-3`,children:(0,k.jsxs)(`div`,{className:`flex flex-col md:flex-row md:items-center md:justify-between gap-2.5`,children:[(0,k.jsx)(`div`,{className:`grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg`,role:`tablist`,"aria-label":`目的別フィルター`,children:rt.map(n=>{let r=e===n.id;return(0,k.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":r,onClick:()=>t(n.id),className:`px-2.5 sm:px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs sm:text-sm font-medium rounded-md transition-colors truncate ${r?`bg-white text-slate-900 shadow-sm`:`text-slate-600 hover:text-slate-900`}`,children:n.label},n.id)})}),(0,k.jsx)(`p`,{className:`text-xs text-slate-500`,children:rt.find(t=>t.id===e)?.description})]})})}),(0,k.jsx)(`div`,{className:`mx-auto max-w-7xl w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 flex-1 print-full-width`,children:(0,k.jsxs)(`div`,{className:`flex flex-col lg:flex-row gap-8 items-start`,children:[(0,k.jsx)(`aside`,{className:`no-print hidden lg:block w-72 shrink-0 sticky top-24`,children:(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-4`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between border-b border-slate-100 pb-3 mb-3`,children:[(0,k.jsx)(`h2`,{className:`text-xs font-bold tracking-wide text-slate-500`,children:`マニュアル目次`}),(0,k.jsxs)(`span`,{className:`text-xs font-mono-tabular text-slate-400`,children:[u.length,` / `,it.length,`章`]})]}),(0,k.jsx)(`nav`,{className:`space-y-1`,"aria-label":`章別目次`,children:it.map(e=>{let t=d(e.id),r=n===e.id;return(0,k.jsxs)(`button`,{type:`button`,onClick:()=>f(e.id),className:`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${t?r?`bg-cyan-50 text-cyan-900 font-semibold`:`text-slate-700 hover:bg-slate-50 hover:text-slate-900`:`opacity-45 text-slate-400 hover:bg-slate-50`}`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular text-xs mt-0.5 shrink-0 ${r&&t?`text-cyan-700 font-bold`:`text-slate-400`}`,children:e.number}),(0,k.jsx)(`span`,{className:`leading-snug`,children:e.shortTitle})]},e.id)})}),(0,k.jsxs)(`div`,{className:`mt-4 pt-3 border-t border-slate-100 space-y-2`,children:[(0,k.jsxs)(`button`,{type:`button`,onClick:()=>window.print(),className:`w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors`,children:[(0,k.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`冊子として印刷 / PDF保存`]}),(0,k.jsxs)(`button`,{type:`button`,onClick:Gt,className:`w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors`,children:[(0,k.jsx)(Ce,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`オフライン用HTML保存`]})]})]})}),(0,k.jsxs)(`main`,{className:`flex-1 min-w-0 space-y-5 sm:space-y-8 print-full-width`,children:[(0,k.jsxs)(`div`,{className:`hidden print:block border-b-2 border-slate-900 pb-4 mb-6`,children:[(0,k.jsx)(`p`,{className:`text-xs text-slate-500`,children:`高等学校 eスポーツ部 公式活動ハンドブック`}),(0,k.jsxs)(`h1`,{className:`text-2xl font-bold text-slate-900 mt-1`,children:[`高校eスポーツ部`,(0,k.jsx)(`br`,{}),`活動・運営マニュアル`]}),(0,k.jsx)(`p`,{className:`text-xs text-slate-600 mt-1`,children:`対象：全部員・新入部員・顧問教員・保護者 ／ 目的：自主運営および引き継ぎ標準化`})]}),(0,k.jsx)(`div`,{id:`discord-download`,children:(0,k.jsx)(Ht,{})}),d(`chapter-1`)&&(0,k.jsxs)(`section`,{id:`chapter-1`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(pe,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第1章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`部の理念と価値（全部員・顧問・保護者共通）`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`eスポーツとは？（部の理念と価値）`}),(0,k.jsxs)(`div`,{className:`mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl`,children:[(0,k.jsxs)(`p`,{children:[`eスポーツ（エレクトロニック・スポーツ）は、家でひとり気ままに遊ぶ「娯楽としてのゲーム」とは根本的に異なります。定められたルールとスポーツマンシップのもとで技術を競い、勝敗を通じて仲間と成長し合う`,(0,k.jsx)(`strong`,{children:`「現代の競技スポーツ」`}),`であり、学校教育の一環としての部活動です。`]}),(0,k.jsxs)(`p`,{children:[`私たちが最も大切にしているのは、画面の向こうの勝敗やランクだけではありません。`,(0,k.jsx)(`strong`,{children:`「同じ部室にリアルで集まり、顔を見て挨拶を交わし、相談しながら活動する姿」`}),`そのものです。大会での勝利を目指しながらも、人としての礼儀やチームワークを育む場であることが、学校でeスポーツ部として活動する最大の意義です。`]})]}),(0,k.jsx)(`h3`,{className:`mt-8 text-base sm:text-lg font-bold text-slate-900`,children:`eスポーツ部での活動を通じて得られる3つの力`}),(0,k.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 md:grid-cols-3 gap-4`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-cyan-700`,children:`SKILL 01`}),(0,k.jsx)(`h4`,{className:`mt-1 text-base font-bold text-slate-900`,children:`ITリテラシーと関心`}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-600 leading-relaxed`,children:`PCのスペック（CPU・GPU・メモリ）、通信回線（Ping値）、セキュリティ（二段階認証やアカウント管理）など、社会に出てから必ず役立つITの仕組みに自然と興味を持ち、自分で調べて対処できる基礎力が養われます。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-cyan-700`,children:`SKILL 02`}),(0,k.jsx)(`h4`,{className:`mt-1 text-base font-bold text-slate-900`,children:`実践的なPCスキル`}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-600 leading-relaxed`,children:`スマートフォン世代にとって不足しがちなWindowsの基本操作、ファイル管理、ブラインドタッチ（タイピング能力）、ショートカットキーの活用力が、日々の活動を通じて大学進学や就職後にそのまま通用するレベルまで身につきます。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-cyan-700`,children:`SKILL 03`}),(0,k.jsx)(`h4`,{className:`mt-1 text-base font-bold text-slate-900`,children:`高度なコミュニケーション能力`}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-600 leading-relaxed`,children:`戦況を一瞬で仲間に伝える正確な「報連相（コール）」、思い通りにいかない時に感情をコントロールするアンガーマネジメント、意見がぶつかった際に建設的な解決策を探る協調性など、実社会で最も求められる対人能力が鍛えられます。`})]})]}),(0,k.jsxs)(`div`,{className:`mt-7 print-avoid-break`,children:[(0,k.jsx)(`h3`,{className:`text-base font-bold text-slate-900 mb-3`,children:`部員全員が身につける基本Windowsショートカットキー`}),(0,k.jsx)(`div`,{className:`md:hidden space-y-2.5`,children:at.map(e=>(0,k.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3`,children:[(0,k.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular text-xs font-bold text-cyan-800 bg-cyan-50 border border-cyan-200 rounded px-2 py-0.5`,children:e.keys}),(0,k.jsx)(`span`,{className:`text-xs font-semibold text-slate-900`,children:e.action})]}),(0,k.jsx)(`p`,{className:`mt-1.5 text-xs text-slate-600 leading-relaxed`,children:e.usage})]},e.keys))}),(0,k.jsx)(`div`,{className:`hidden md:block overflow-x-auto rounded-xl border border-slate-200`,children:(0,k.jsxs)(`table`,{className:`w-full text-left border-collapse text-sm`,children:[(0,k.jsx)(`thead`,{className:`bg-slate-100 text-slate-700`,children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200`,children:`キー操作`}),(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200`,children:`機能`}),(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200`,children:`部活・進路での活用場面`})]})}),(0,k.jsx)(`tbody`,{className:`divide-y divide-slate-200 bg-white`,children:at.map(e=>(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`td`,{className:`py-2.5 px-4 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap`,children:e.keys}),(0,k.jsx)(`td`,{className:`py-2.5 px-4 text-slate-800`,children:e.action}),(0,k.jsx)(`td`,{className:`py-2.5 px-4 text-slate-600`,children:e.usage})]},e.keys))})]})})]})]}),d(`chapter-2`)&&(0,k.jsxs)(`section`,{id:`chapter-2`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(D,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第2章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`入部準備・デバイス・共有PC運用ルール`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`入部準備と環境構築`}),(0,k.jsx)(`h3`,{className:`mt-6 text-base sm:text-lg font-bold text-slate-900`,children:`入部にあたり予め用意すべき必須アイテム（3点）`}),(0,k.jsx)(`p`,{className:`mt-1 text-sm text-slate-600`,children:`学校に備え付けのPCを利用できる環境であれば、最初から高価なゲーミング機材を購入する必要はありません。まずは以下の3つを各自で準備してください。`}),(0,k.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 md:grid-cols-3 gap-4`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-slate-900 font-bold text-sm`,children:[(0,k.jsx)(qe,{className:`w-4 h-4 text-cyan-700`,"aria-hidden":`true`}),`1. スマートフォン`]}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-600 leading-relaxed`,children:`部内の連絡ツール（Discord）の確認、およびゲームアカウントや大会サイトの「2段階認証（セキュリティ確認）」に必須となります。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-slate-900 font-bold text-sm`,children:[(0,k.jsx)(Me,{className:`w-4 h-4 text-cyan-700`,"aria-hidden":`true`}),`2. 個人用メールアドレス`]}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-600 leading-relaxed`,children:`ゲームアカウント登録や大会エントリーに使用します。卒業後に使えなくなる学校配布アドレスや保護者のアドレスは避け、自分専用のフリーメール（Gmail等）を作成してください。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-slate-900 font-bold text-sm`,children:[(0,k.jsx)(Pe,{className:`w-4 h-4 text-cyan-700`,"aria-hidden":`true`}),`3. Discordアカウント`]}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-600 leading-relaxed`,children:`連絡網・欠席報告・作戦会議（ボイスチャット）のすべてで使用します。アカウント作成後、第7章の手順に従って部のサーバーへ参加します。`})]})]}),(0,k.jsx)(`h3`,{className:`mt-8 text-base sm:text-lg font-bold text-slate-900`,children:`ステップアップ用：マイデバイスを揃えるメリットと選び方`}),(0,k.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`lg:col-span-5`,children:[(0,k.jsx)(`div`,{className:`rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]`,children:c?(0,k.jsxs)(`div`,{className:`w-full h-full flex flex-col items-center justify-center p-6 text-center`,children:[(0,k.jsx)(ke,{className:`w-8 h-8 text-slate-500 mb-2`,"aria-hidden":`true`}),(0,k.jsx)(`p`,{className:`text-xs font-medium text-slate-600`,children:`マイデバイス構成イメージ`})]}):(0,k.jsx)(`img`,{src:`/e-Sports_Manual//src/assets/images/setup_peripherals_desk_1795105194342.jpg`,alt:`コンパクトキーボード、ゲーミングマウス、デスクマット、ヘッドセットの配置例`,referrerPolicy:`no-referrer`,onError:()=>l(!0),className:`w-full h-full object-cover`})}),(0,k.jsx)(`p`,{className:`mt-2 text-xs text-slate-500`,children:`図2-1：持ち運びしやすい標準的なマイデバイス一式（有線イヤホンでの代用も可）`})]}),(0,k.jsxs)(`div`,{className:`lg:col-span-7 space-y-3 text-sm text-slate-700 leading-relaxed`,children:[(0,k.jsxs)(`p`,{children:[`部のPCには標準の事務用デバイスが備え付けられていることが多いですが、`,(0,k.jsx)(`strong`,{children:`複数人でPCを共有する部室環境では、自分の手になじむ「マイデバイス」を持参すると競技力と衛生面の両方で大きなメリット`}),`があります。`]}),(0,k.jsxs)(`ul`,{className:`space-y-2 list-disc pl-5 text-slate-700`,children:[(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`ゲーミングマウス ＆ マウスパッド（優先度・高）：`}),`事務用マウスは素早く動かすとセンサーが飛びやすく、精密な操作が困難です。軽量なゲーミングマウス（5,000円前後〜）と大きめの布製マウスパッドを揃えるだけで操作精度が劇的に向上します。`]}),(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`定位感の良いイヤホン / ヘッドセット（優先度・高）：`}),`音の情報や方向を正確に聞き分けるために重要です。部室からの持ち運びやすさと衛生面を考えると、まずはカナル型などの`,(0,k.jsx)(`strong`,{children:`有線イヤホン＋変換プラグ`}),`でも十分戦えます。`]}),(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`コンパクトキーボード（優先度・中）：`}),`複数キーの同時押しに対応したモデルだと誤作動が減ります。テンキーがないコンパクトなサイズは通学カバンに入れやすく、マウスを動かすスペースも広く確保できます。`]})]})]})]}),(0,k.jsx)(`h3`,{className:`mt-8 text-base sm:text-lg font-bold text-slate-900`,children:`共有PCを複数部員で使う交代制・曜日運用モデル`}),(0,k.jsx)(`p`,{className:`mt-1 text-sm text-slate-600`,children:`PC台数に対して部員数が多い場合でも、全員が公平にプレイし、かつチーム戦の質を高められるように曜日や時間でローテーションを組みます。`}),(0,k.jsx)(`div`,{className:`mt-4 grid grid-cols-1 md:grid-cols-2 gap-4`,children:ot.map(e=>(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-4 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-semibold text-cyan-700`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular`,children:e.day}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:e.focus})]}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:e.operation})]},e.day))})]}),d(`chapter-3`)&&(0,k.jsxs)(`section`,{id:`chapter-3`,className:`print-section rounded-xl sm:rounded-2xl border border-red-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-semibold text-red-700`,children:[(0,k.jsx)(Ge,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第3章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`最重要規範・コンプライアンス`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`【最重要】コンプライアンスとネットリテラシー`}),(0,k.jsx)(`div`,{className:`mt-5 rounded-xl border border-red-200 bg-red-50/70 p-4 sm:p-5 print-avoid-break`,children:(0,k.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,k.jsx)(Ie,{className:`w-5 h-5 text-red-700 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,k.jsxs)(`div`,{className:`text-sm text-red-950 leading-relaxed`,children:[(0,k.jsx)(`p`,{className:`font-bold`,children:`なぜ、これがマニュアルの中で「最重要」なのか`}),(0,k.jsxs)(`p`,{className:`mt-1`,children:[`オンラインゲームやSNSでの不適切な言動は、「個人の悪ふざけ」「匿名だから大丈夫」では済まされません。ひとつの不適切なIDや暴言スクリーンショットが拡散すれば、`,(0,k.jsx)(`strong`,{children:`「チーム全体の大会出場停止・失格」`}),`や`,(0,k.jsx)(`strong`,{children:`「学校全体の信用失墜・部活動の存続危機」`}),`に直結します。私たちは高校の名前を背負って活動している自覚を常に持ちます。`]})]})]})}),(0,k.jsx)(`div`,{className:`mt-6 space-y-4`,children:O.map(e=>(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-5 print-avoid-break`,children:[(0,k.jsx)(`h3`,{className:`text-base font-bold text-slate-900`,children:e.category}),(0,k.jsxs)(`div`,{className:`mt-3 grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,k.jsxs)(`div`,{className:`rounded-lg border border-red-200 bg-red-50/40 p-3.5`,children:[(0,k.jsx)(`p`,{className:`text-xs font-bold text-red-700 mb-1`,children:`絶対に禁止（NG例）`}),(0,k.jsx)(`p`,{className:`text-sm text-slate-800 leading-relaxed`,children:e.ngExamples})]}),(0,k.jsxs)(`div`,{className:`rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5`,children:[(0,k.jsx)(`p`,{className:`text-xs font-bold text-emerald-800 mb-1`,children:`部の標準ルール（OK基準）`}),(0,k.jsx)(`p`,{className:`text-sm text-slate-800 leading-relaxed`,children:e.okStandards})]})]}),(0,k.jsxs)(`p`,{className:`mt-3 text-xs text-slate-600`,children:[(0,k.jsx)(`strong`,{className:`text-slate-800`,children:`違反時のリスク：`}),e.consequence]})]},e.category))})]}),d(`chapter-4`)&&(0,k.jsxs)(`section`,{id:`chapter-4`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(tt,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第4章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`新入部員オンボーディング`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`入部後最初に行うべきステップ`}),(0,k.jsxs)(`div`,{className:`mt-6 space-y-5`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/60 p-5 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700`,children:[(0,k.jsx)(`span`,{children:`STEP 01`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`対面の場づくり`})]}),(0,k.jsx)(`h3`,{className:`mt-1 text-base font-bold text-slate-900`,children:`オリエンテーションの開催`}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:`新入部員を迎えたら、いきなりゲームを起動するのではなく、まず部室に集まってオリエンテーションを行います。新入生同士はもちろん、先輩とも打ち解けられるよう、自己紹介や好きなタイトルを話すアイスブレイクを実施します。あわせて部室PCの起動・終了手順、鍵の管理、清掃のルールを共有します。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/60 p-5 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700`,children:[(0,k.jsx)(`span`,{children:`STEP 02`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`ネット上の安全と品位`})]}),(0,k.jsx)(`h3`,{className:`mt-1 text-base font-bold text-slate-900`,children:`活動名（プレイヤーネーム）の決定`}),(0,k.jsxs)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:[`個人情報を守るため`,(0,k.jsx)(`strong`,{children:`本名は絶対に使わず`}),`、かつ大会公式配信で実況・解説の方にフルで読み上げられても恥ずかしくない健全なニックネームを決めます。一度決めると大会登録やDiscordニックネームとして長く使うため、下のチェックツールで確認してから確定させましょう。`]}),(0,k.jsx)(Ut,{})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/60 p-5 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700`,children:[(0,k.jsx)(`span`,{children:`STEP 03`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`競技タイトルと交代運用`})]}),(0,k.jsx)(`h3`,{className:`mt-1 text-base font-bold text-slate-900`,children:`体験期間とメインタイトルの選択`}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:`入部直後から1つのゲームに無理に絞る必要はありません。まずは2〜3週間の体験期間を設け、部内で活動している複数の競技タイトル（FPS、MOBA、バトルロイヤル、格闘ゲームなど各校の採用タイトル）に触れてみましょう。その上で「自分が大会を目指して本気で取り組みたいメインタイトル」を決定し、PCの曜日割りや交代ルールを全員で共有します。`})]})]})]}),d(`chapter-5`)&&(0,k.jsxs)(`section`,{id:`chapter-5`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(me,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第5章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`年間カレンダー・2大大会・練成会`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`年間スケジュールと目標大会`}),(0,k.jsxs)(`div`,{className:`mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-cyan-200 bg-cyan-50/40 p-5`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-cyan-800`,children:`夏（6月〜8月頃）`}),(0,k.jsx)(`h3`,{className:`mt-1 text-lg font-bold text-slate-900`,children:`STAGE:0（ステージゼロ）`}),(0,k.jsxs)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:[`国内最大級の高校対抗eスポーツ大会。夏の大きな目標として、まずは地区予選・オンライン予選での`,(0,k.jsx)(`strong`,{children:`「初戦突破」`}),`やブロック上位進出をチーム全員の共通目標として照準を合わせます。`]})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-emerald-200 bg-emerald-50/40 p-5`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-emerald-800`,children:`秋（10月〜12月頃）`}),(0,k.jsx)(`h3`,{className:`mt-1 text-lg font-bold text-slate-900`,children:`NASEF JAPAN 全日本高校eスポーツ選手権`}),(0,k.jsxs)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:[`秋〜冬にかけて開催される全国の高校生が競う公式大会。夏の大会で見つかった課題を修正し、ここでも`,(0,k.jsx)(`strong`,{children:`「初戦突破・さらにその先の本戦進出」`}),`を目指して年間を通じた実力を測ります。`]})]})]}),(0,k.jsxs)(`div`,{className:`mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 print-avoid-break`,children:[(0,k.jsx)(`h3`,{className:`text-base font-bold text-slate-900`,children:`他校・eスポーツ専門学校との「練成会（合同練習試合）」への積極参加`}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-slate-700 leading-relaxed`,children:`公式大会の雰囲気や緊張感は、部内での練習試合だけでは体験できません。近隣のeスポーツ専門学校や他校が開催する「練成会」には、日程が合うメンバーで積極的に参加しましょう。他校の生徒の立ち回りや挨拶・礼儀を間近で見ることが、自分たちの実力を客観視する何よりの刺激と学びになります。`})]}),(0,k.jsx)(`div`,{className:`mt-5 md:hidden space-y-3 print-avoid-break`,children:st.map(e=>(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-3.5`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-semibold text-cyan-800`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular`,children:e.period}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{className:`text-slate-900`,children:e.phase})]}),(0,k.jsxs)(`div`,{className:`mt-2 space-y-1.5 text-xs leading-relaxed`,children:[(0,k.jsxs)(`p`,{className:`text-slate-700`,children:[(0,k.jsx)(`strong`,{className:`text-slate-900`,children:`部員：`}),e.studentTask]}),(0,k.jsxs)(`p`,{className:`text-slate-600`,children:[(0,k.jsx)(`strong`,{className:`text-slate-800`,children:`顧問：`}),e.advisorTask]})]})]},e.period))}),(0,k.jsx)(`div`,{className:`hidden md:block mt-6 overflow-x-auto rounded-xl border border-slate-200 print-avoid-break`,children:(0,k.jsxs)(`table`,{className:`w-full text-left border-collapse text-sm`,children:[(0,k.jsx)(`thead`,{className:`bg-slate-100 text-slate-700`,children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200 whitespace-nowrap`,children:`時期`}),(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200`,children:`主な活動フェーズ`}),(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200`,children:`部員の動き`}),(0,k.jsx)(`th`,{className:`py-2.5 px-4 font-semibold border-b border-slate-200`,children:`顧問の先生への確認事項`})]})}),(0,k.jsx)(`tbody`,{className:`divide-y divide-slate-200 bg-white`,children:st.map(e=>(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`td`,{className:`py-3 px-4 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap align-top`,children:e.period}),(0,k.jsx)(`td`,{className:`py-3 px-4 font-semibold text-slate-800 align-top`,children:e.phase}),(0,k.jsx)(`td`,{className:`py-3 px-4 text-slate-600 align-top leading-relaxed`,children:e.studentTask}),(0,k.jsx)(`td`,{className:`py-3 px-4 text-slate-600 align-top leading-relaxed`,children:e.advisorTask})]},e.period))})]})}),(0,k.jsxs)(`div`,{className:`mt-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 print-avoid-break`,children:[(0,k.jsxs)(`h3`,{className:`text-base font-bold text-emerald-950 flex items-center gap-2`,children:[(0,k.jsx)(_e,{className:`w-5 h-5 text-emerald-700 shrink-0`,"aria-hidden":`true`}),`顧問の先生向け：大会エントリー手続き・必要書類リマインダー`]}),(0,k.jsx)(`p`,{className:`mt-2 text-sm text-emerald-900 leading-relaxed`,children:`ゲームの技術指導ができなくても、大会出場の「公的承認」や学校生活との調整は顧問の先生のサポートが不可欠です。エントリー締切の2〜3週間前を目安に、部長と以下を確認してください。`}),(0,k.jsxs)(`ul`,{className:`mt-3 space-y-1.5 text-sm text-emerald-950 list-disc pl-5`,children:[(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`在学証明書・学校長承諾書：`}),` 事務室発行や公印が必要な書類は発行に数日かかるため早めに手配する。`]}),(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`保護者同意書：`}),` 大会主催者指定の書式（またはWeb同意フォーム）の提出漏れがないか確認する。`]}),(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`学校メールアドレスでの代表連絡先登録：`}),` 卒業で失効しない顧問管理の連絡窓口を維持する。`]}),(0,k.jsxs)(`li`,{children:[(0,k.jsx)(`strong`,{children:`休日開催・遠征時の出欠および定期考査前の活動時間調整：`}),` 学業との両立を最優先にスケジュールを確認する。`]})]})]})]}),d(`chapter-6`)&&(0,k.jsxs)(`section`,{id:`chapter-6`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(Xe,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第6章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`目標の階層化とマンダラチャート`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`目標設定のフレームワーク`}),(0,k.jsx)(`p`,{className:`mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl`,children:`「なんとなく集まって、なんとなくランクマッチを回す」だけでは、目標とする大会で勝ち進むことは難しくなります。限られた部活時間と機材で結果を出すために、目標を以下の3つの階層に分けて明確にします。`}),(0,k.jsxs)(`div`,{className:`mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-900 text-white p-4`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular text-cyan-300`,children:`TIER 1 · 大目標（チーム）`}),(0,k.jsx)(`h3`,{className:`mt-1 text-base font-bold`,children:`大会での到達点`}),(0,k.jsx)(`p`,{className:`mt-1.5 text-sm text-slate-300`,children:`例：「夏のSTAGE:0 初戦突破」「秋のNASEF 予選ブロック突破」など、チーム全員が同じ方向を向く旗印。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50 p-4`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular text-cyan-700 font-semibold`,children:`TIER 2 · 小目標（月・週単位）`}),(0,k.jsx)(`h3`,{className:`mt-1 text-base font-bold text-slate-900`,children:`連携・戦術の習熟`}),(0,k.jsx)(`p`,{className:`mt-1.5 text-sm text-slate-600`,children:`例：「週次のチーム練習で連携パターンを2つ完成させる」「基本戦術を全部員が共有する」。`})]}),(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50 p-4`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular text-emerald-700 font-semibold`,children:`TIER 3 · 個人目標（毎日）`}),(0,k.jsx)(`h3`,{className:`mt-1 text-base font-bold text-slate-900`,children:`個人のランク・基礎習慣`}),(0,k.jsx)(`p`,{className:`mt-1.5 text-sm text-slate-600`,children:`例：「目標ランク到達」「練習前の基礎トレーニング15分」「プレー中の報告を簡潔に行う」。`})]})]}),(0,k.jsx)(Ft,{})]}),d(`chapter-7`)&&(0,k.jsxs)(`section`,{id:`chapter-7`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(Pe,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第7章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`連絡網・サーバー設定・運用手順`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`Discord（ディスコード）完全操作ガイド`}),(0,k.jsx)(`div`,{className:`mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl`,children:(0,k.jsxs)(`p`,{children:[(0,k.jsx)(`strong`,{children:`そもそもDiscordとは？：`}),` 高校の部活動に置き換えると、部の`,(0,k.jsx)(`strong`,{children:`「職員室兼・部室連絡ノート」`}),`です。日々の連絡事項、大会要項の共有、欠席連絡、オンライン時の作戦会議（ボイスチャット）や画面共有を使った反省会まで、部のコミュニケーションを一つにまとめる必須ツールです。`]})}),(0,k.jsxs)(`div`,{className:`mt-6 rounded-xl border border-cyan-200 bg-cyan-50/40 p-5 print-avoid-break`,children:[(0,k.jsx)(`h3`,{className:`text-base font-bold text-slate-900`,children:`最重要ポイント：「ユーザー名」と「サーバーニックネーム」の違い`}),(0,k.jsx)(`p`,{className:`mt-1.5 text-sm text-slate-700 leading-relaxed`,children:`別のゲームコミュニティや友達と使っているアカウントをそのまま部のサーバーに入れると、「誰が誰だか分からない」「学年が分からない」という混乱が起きます。必ず以下の違いを理解し、部のサーバー内だけ名前を切り替えましょう。`}),(0,k.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,k.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-white p-4`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-slate-500`,children:`グローバル設定`}),(0,k.jsx)(`h4`,{className:`mt-1 text-sm font-bold text-slate-900`,children:`ユーザー名（アカウント名）`}),(0,k.jsxs)(`p`,{className:`mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed`,children:[`Discord全体で共通して使う自分のアカウント名（例：`,(0,k.jsx)(`span`,{className:`font-mono-tabular`,children:`taro_99`}),`）。外部サーバーでも表示されるため、変更すると友達との通話に影響が出ます。`]})]}),(0,k.jsxs)(`div`,{className:`rounded-lg border border-cyan-300 bg-white p-4`,children:[(0,k.jsx)(`p`,{className:`text-xs font-mono-tabular font-semibold text-cyan-700`,children:`部のサーバー限定設定（変更必須）`}),(0,k.jsx)(`h4`,{className:`mt-1 text-sm font-bold text-slate-900`,children:`サーバーニックネーム`}),(0,k.jsxs)(`p`,{className:`mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed`,children:[`「部のサーバー」の中だけで表示される名前。他サーバーには一切影響しません。必ず`,(0,k.jsx)(`strong`,{children:`「学年_活動名（例：1年_タロウ）」`}),`に設定してください。`]})]})]}),(0,k.jsxs)(`div`,{className:`mt-4 rounded-lg border border-slate-200 bg-white p-4 text-xs sm:text-sm text-slate-700`,children:[(0,k.jsx)(`p`,{className:`font-bold text-slate-900 mb-1.5`,children:`サーバーニックネームの変更手順（30秒で完了）`}),(0,k.jsxs)(`ol`,{className:`list-decimal pl-5 space-y-1`,children:[(0,k.jsx)(`li`,{children:`PCまたはスマホで部のDiscordサーバーを開く。`}),(0,k.jsxs)(`li`,{children:[`画面左上の`,(0,k.jsx)(`strong`,{children:`サーバー名（例：〇〇高校eスポーツ部）をタップ／クリック`}),`する。`]}),(0,k.jsxs)(`li`,{children:[`メニューから`,(0,k.jsx)(`strong`,{children:`「サーバープロフィールを編集」`}),`を選ぶ。`]}),(0,k.jsxs)(`li`,{children:[`「サーバーニックネーム」欄に `,(0,k.jsx)(`strong`,{children:`学年_活動名`}),`（例：`,(0,k.jsx)(`span`,{className:`font-mono-tabular`,children:`1年_タロウ`}),`）を入力して「保存」を押す。`]})]})]}),(0,k.jsx)(Wt,{})]}),(0,k.jsx)(`h3`,{className:`mt-8 text-base sm:text-lg font-bold text-slate-900`,children:`サーバー作成・チャンネル構成の基本テンプレート`}),(0,k.jsx)(`p`,{className:`mt-1 text-sm text-slate-600`,children:`チャンネルが散らかりすぎないよう、「テキスト（連絡・研究）」と「ボイス（通話・会議）」を用途別に整理して運用します。各校の採用タイトルに合わせて適宜チャンネルを追加してください。`}),(0,k.jsx)(`div`,{className:`mt-4 space-y-4`,children:ut.map(e=>(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 overflow-hidden print-avoid-break`,children:[(0,k.jsx)(`div`,{className:`bg-slate-100 px-4 py-2.5 border-b border-slate-200`,children:(0,k.jsx)(`h4`,{className:`text-sm font-bold text-slate-900`,children:e.category})}),(0,k.jsx)(`div`,{className:`divide-y divide-slate-200 bg-white`,children:e.channels.map(e=>(0,k.jsxs)(`div`,{className:`px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4`,children:[(0,k.jsxs)(`div`,{className:`sm:w-64 shrink-0 flex items-center gap-2`,children:[(0,k.jsx)(`span`,{className:`text-[11px] font-mono-tabular font-semibold text-cyan-700`,children:e.type}),(0,k.jsx)(`span`,{className:`text-sm font-mono-tabular font-semibold text-slate-900`,children:e.name})]}),(0,k.jsx)(`p`,{className:`text-xs sm:text-sm text-slate-600 leading-relaxed`,children:e.rule})]},e.name))})]},e.category))})]}),d(`chapter-8`)&&(0,k.jsxs)(`section`,{id:`chapter-8`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-cyan-700`,children:[(0,k.jsx)(Qe,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第8章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`自走して伸び続ける共通練習サイクル`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`自主練習とレベルアップの4ステップ（共通練習法）`}),(0,k.jsx)(`p`,{className:`mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl`,children:`自分たちで試行錯誤して強くなるチームには共通の「学び方の型」があります。プレイするゲームタイトルが変わっても普遍的に使える、以下の4ステップを部の共通練習サイクルとして定着させましょう。`}),(0,k.jsx)(`div`,{className:`mt-6 grid grid-cols-1 md:grid-cols-2 gap-4`,children:dt.map(e=>(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between print-avoid-break`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-mono-tabular font-bold text-cyan-700`,children:[(0,k.jsxs)(`span`,{children:[`STEP `,e.step]}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{className:`font-sans font-medium text-slate-500`,children:e.subtitle})]}),(0,k.jsx)(`h3`,{className:`mt-1.5 text-base font-bold text-slate-900`,children:e.title}),(0,k.jsx)(`p`,{className:`mt-2.5 text-sm text-slate-700 leading-relaxed`,children:e.detail})]}),(0,k.jsxs)(`div`,{className:`mt-4 rounded-lg border border-cyan-200 bg-white p-3 text-xs text-slate-700 leading-relaxed`,children:[(0,k.jsx)(`strong`,{className:`text-cyan-800`,children:`実践のコツ：`}),e.actionTip]})]},e.step))}),(0,k.jsxs)(`div`,{className:`mt-8 pt-6 border-t border-slate-200`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1`,children:[(0,k.jsx)(`h3`,{className:`text-base sm:text-lg font-bold text-slate-900`,children:`4ステップを組み合わせた週間練習メニュー例（週3回・1日2時間）`}),(0,k.jsx)(`span`,{className:`text-xs font-mono-tabular text-cyan-700 font-semibold`,children:`1回あたり 計120分モデル`})]}),(0,k.jsx)(`p`,{className:`mt-1.5 text-sm text-slate-600 leading-relaxed`,children:`「ただ試合を繰り返すだけ」にならないよう、1週間の中でステップ1〜4をバランスよく組み込む標準スケジュール例です。各校の活動日数やテスト期間に合わせて時間配分を調整してください。`}),(0,k.jsx)(`div`,{className:`mt-5 space-y-5`,children:ft.map(e=>(0,k.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white overflow-hidden print-avoid-break`,children:[(0,k.jsxs)(`div`,{className:`bg-slate-900 text-white px-4 py-3 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1`,children:[(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,k.jsx)(`span`,{className:`text-xs font-mono-tabular font-bold text-cyan-300`,children:e.dayLabel}),(0,k.jsx)(`span`,{"aria-hidden":`true`,className:`text-slate-500`,children:`·`}),(0,k.jsx)(`h4`,{className:`text-sm sm:text-base font-bold text-white`,children:e.theme})]}),(0,k.jsx)(`p`,{className:`text-xs text-slate-300`,children:e.goal})]}),(0,k.jsx)(`div`,{className:`divide-y divide-slate-100`,children:e.blocks.map(t=>(0,k.jsxs)(`div`,{className:`p-3.5 sm:px-5 sm:py-3.5 flex flex-col md:flex-row md:items-start gap-2 md:gap-4`,children:[(0,k.jsxs)(`div`,{className:`md:w-44 shrink-0 flex items-center md:flex-col md:items-start gap-2 md:gap-0.5`,children:[(0,k.jsx)(`span`,{className:`font-mono-tabular text-xs font-bold text-slate-900`,children:t.time}),(0,k.jsxs)(`span`,{className:`text-[11px] font-mono-tabular text-slate-500`,children:[`（`,t.duration,`）`]}),(0,k.jsx)(`span`,{className:`text-[11px] font-mono-tabular font-semibold text-cyan-700 md:mt-0.5`,children:t.steps})]}),(0,k.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,k.jsx)(`p`,{className:`text-sm font-bold text-slate-900`,children:t.activity}),(0,k.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed`,children:t.detail})]})]},`${e.dayLabel}-${t.time}`))})]},e.dayLabel))})]})]}),d(`chapter-9`)&&(0,k.jsxs)(`section`,{id:`chapter-9`,className:`print-section rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-4 sm:p-8`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-medium text-emerald-700`,children:[(0,k.jsx)(ye,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,k.jsx)(`span`,{children:`第9章`}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,k.jsx)(`span`,{children:`顧問・部長の交代・継続運用台帳`})]}),(0,k.jsx)(`h2`,{className:`mt-2 text-xl sm:text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200`,children:`顧問・部長向け 引き継ぎチェックリスト`}),(0,k.jsx)(`p`,{className:`mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl`,children:`顧問の先生の異動や毎年の世代交代があっても、部の活動とルールが途切れないようにするための管理チェックリストです。各校の機材環境や校則に合わせて項目を自由に編集・追加・削除できます。学期末や年度末に画面を共有しながら確認し、必要に応じて印刷してファイルへ保管してください。`}),(0,k.jsx)(Bt,{})]})]})]})}),(0,k.jsx)(`footer`,{className:`no-print border-t border-slate-200 bg-white py-6 mt-auto`,children:(0,k.jsxs)(`div`,{className:`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500`,children:[(0,k.jsx)(`p`,{children:`高校eスポーツ部 運営・活動マニュアル（汎用・自主運営標準版）`}),(0,k.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>window.print(),className:`hover:text-slate-900 underline underline-offset-4 transition-colors`,children:`印刷 / PDF保存`}),(0,k.jsx)(`button`,{type:`button`,onClick:Gt,className:`hover:text-slate-900 underline underline-offset-4 transition-colors`,children:`単一HTMLファイルをダウンロード`})]})]})}),(0,k.jsx)(Xt,{})]})}ae({immediate:!0}),(0,g.createRoot)(document.getElementById(`root`)).render((0,k.jsx)(Zt,{}));