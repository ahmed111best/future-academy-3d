(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function oE(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var dd={exports:{}},el={};var g_;function lE(){if(g_)return el;g_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return el.Fragment=e,el.jsx=i,el.jsxs=i,el}var v_;function uE(){return v_||(v_=1,dd.exports=lE()),dd.exports}var V=uE(),pd={exports:{}},ce={};var __;function cE(){if(__)return ce;__=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(F){return F===null||typeof F!="object"?null:(F=S&&F[S]||F["@@iterator"],typeof F=="function"?F:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(F,pt,tt){this.props=F,this.context=pt,this.refs=y,this.updater=tt||A}U.prototype.isReactComponent={},U.prototype.setState=function(F,pt){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,pt,"setState")},U.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function N(){}N.prototype=U.prototype;function D(F,pt,tt){this.props=F,this.context=pt,this.refs=y,this.updater=tt||A}var H=D.prototype=new N;H.constructor=D,M(H,U.prototype),H.isPureReactComponent=!0;var B=Array.isArray;function O(){}var z={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(F,pt,tt){var at=tt.ref;return{$$typeof:o,type:F,key:pt,ref:at!==void 0?at:null,props:tt}}function G(F,pt){return R(F.type,pt,F.props)}function X(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function ut(F){var pt={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(tt){return pt[tt]})}var gt=/\/+/g;function ft(F,pt){return typeof F=="object"&&F!==null&&F.key!=null?ut(""+F.key):pt.toString(36)}function j(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(O,O):(F.status="pending",F.then(function(pt){F.status==="pending"&&(F.status="fulfilled",F.value=pt)},function(pt){F.status==="pending"&&(F.status="rejected",F.reason=pt)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function ot(F,pt,tt,at,At){var st=typeof F;(st==="undefined"||st==="boolean")&&(F=null);var mt=!1;if(F===null)mt=!0;else switch(st){case"bigint":case"string":case"number":mt=!0;break;case"object":switch(F.$$typeof){case o:case e:mt=!0;break;case _:return mt=F._init,ot(mt(F._payload),pt,tt,at,At)}}if(mt)return At=At(F),mt=at===""?"."+ft(F,0):at,B(At)?(tt="",mt!=null&&(tt=mt.replace(gt,"$&/")+"/"),ot(At,pt,tt,"",function(I){return I})):At!=null&&(X(At)&&(At=G(At,tt+(At.key==null||F&&F.key===At.key?"":(""+At.key).replace(gt,"$&/")+"/")+mt)),pt.push(At)),1;mt=0;var ht=at===""?".":at+":";if(B(F))for(var Tt=0;Tt<F.length;Tt++)at=F[Tt],st=ht+ft(at,Tt),mt+=ot(at,pt,tt,st,At);else if(Tt=E(F),typeof Tt=="function")for(F=Tt.call(F),Tt=0;!(at=F.next()).done;)at=at.value,st=ht+ft(at,Tt++),mt+=ot(at,pt,tt,st,At);else if(st==="object"){if(typeof F.then=="function")return ot(j(F),pt,tt,at,At);throw pt=String(F),Error("Objects are not valid as a React child (found: "+(pt==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":pt)+"). If you meant to render a collection of children, use an array instead.")}return mt}function Z(F,pt,tt){if(F==null)return F;var at=[],At=0;return ot(F,at,"","",function(st){return pt.call(tt,st,At++)}),at}function St(F){if(F._status===-1){var pt=F._result,tt=pt();tt.then(function(at){(F._status===0||F._status===-1)&&(F._status=1,F._result=at,tt.status===void 0&&(tt.status="fulfilled",tt.value=at))},function(at){(F._status===0||F._status===-1)&&(F._status=2,F._result=at,tt.status===void 0&&(tt.status="rejected",tt.reason=at))}),F._status===-1&&(F._status=0,F._result=tt)}if(F._status===1)return F._result.default;throw F._result}var Et=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var pt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(pt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function Vt(F){var pt=z.T,tt={};tt.types=pt!==null?pt.types:null,z.T=tt;try{var at=F(),At=z.S;At!==null&&At(tt,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(O,Et)}catch(st){Et(st)}finally{pt!==null&&tt.types!==null&&(pt.types=tt.types),z.T=pt}}function se(F){var pt=z.T;if(pt!==null){var tt=pt.types;tt===null?pt.types=[F]:tt.indexOf(F)===-1&&tt.push(F)}else Vt(se.bind(null,F))}var me={map:Z,forEach:function(F,pt,tt){Z(F,function(){pt.apply(this,arguments)},tt)},count:function(F){var pt=0;return Z(F,function(){pt++}),pt},toArray:function(F){return Z(F,function(pt){return pt})||[]},only:function(F){if(!X(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ce.Activity=g,ce.Children=me,ce.Component=U,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=D,ce.StrictMode=s,ce.Suspense=m,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ce.__COMPILER_RUNTIME={__proto__:null,c:function(F){return z.H.useMemoCache(F)}},ce.addTransitionType=se,ce.cache=function(F){return function(){return F.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(F,pt,tt){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var at=M({},F.props),At=F.key;if(pt!=null)for(st in pt.key!==void 0&&(At=""+pt.key),pt)!w.call(pt,st)||st==="key"||st==="__self"||st==="__source"||st==="ref"&&pt.ref===void 0||(at[st]=pt[st]);var st=arguments.length-2;if(st===1)at.children=tt;else if(1<st){for(var mt=Array(st),ht=0;ht<st;ht++)mt[ht]=arguments[ht+2];at.children=mt}return R(F.type,At,at)},ce.createContext=function(F){return F={$$typeof:h,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:c,_context:F},F},ce.createElement=function(F,pt,tt){var at,At={},st=null;if(pt!=null)for(at in pt.key!==void 0&&(st=""+pt.key),pt)w.call(pt,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(At[at]=pt[at]);var mt=arguments.length-2;if(mt===1)At.children=tt;else if(1<mt){for(var ht=Array(mt),Tt=0;Tt<mt;Tt++)ht[Tt]=arguments[Tt+2];At.children=ht}if(F&&F.defaultProps)for(at in mt=F.defaultProps,mt)At[at]===void 0&&(At[at]=mt[at]);return R(F,st,At)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(F){return{$$typeof:d,render:F}},ce.isValidElement=X,ce.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:St}},ce.memo=function(F,pt){return{$$typeof:p,type:F,compare:pt===void 0?null:pt}},ce.startTransition=Vt,ce.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ce.use=function(F){return z.H.use(F)},ce.useActionState=function(F,pt,tt){return z.H.useActionState(F,pt,tt)},ce.useCallback=function(F,pt){return z.H.useCallback(F,pt)},ce.useContext=function(F){return z.H.useContext(F)},ce.useDebugValue=function(){},ce.useDeferredValue=function(F,pt){return z.H.useDeferredValue(F,pt)},ce.useEffect=function(F,pt){return z.H.useEffect(F,pt)},ce.useEffectEvent=function(F){return z.H.useEffectEvent(F)},ce.useId=function(){return z.H.useId()},ce.useImperativeHandle=function(F,pt,tt){return z.H.useImperativeHandle(F,pt,tt)},ce.useInsertionEffect=function(F,pt){return z.H.useInsertionEffect(F,pt)},ce.useLayoutEffect=function(F,pt){return z.H.useLayoutEffect(F,pt)},ce.useMemo=function(F,pt){return z.H.useMemo(F,pt)},ce.useOptimistic=function(F,pt){return z.H.useOptimistic(F,pt)},ce.useReducer=function(F,pt,tt){return z.H.useReducer(F,pt,tt)},ce.useRef=function(F){return z.H.useRef(F)},ce.useState=function(F){return z.H.useState(F)},ce.useSyncExternalStore=function(F,pt,tt){return z.H.useSyncExternalStore(F,pt,tt)},ce.useTransition=function(){return z.H.useTransition()},ce.version="19.3.1",ce}var x_;function jp(){return x_||(x_=1,pd.exports=cE()),pd.exports}var ye=jp();const fE=oE(ye);var md={exports:{}},nl={},gd={exports:{}},vd={};var y_;function hE(){return y_||(y_=1,(function(o){function e(j,ot){var Z=j.length;j.push(ot);t:for(;0<Z;){var St=Z-1>>>1,Et=j[St];if(0<l(Et,ot))j[St]=ot,j[Z]=Et,Z=St;else break t}}function i(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var ot=j[0],Z=j.pop();if(Z!==ot){j[0]=Z;t:for(var St=0,Et=j.length,Vt=Et>>>1;St<Vt;){var se=2*(St+1)-1,me=j[se],F=se+1,pt=j[F];if(0>l(me,Z))F<Et&&0>l(pt,me)?(j[St]=pt,j[F]=Z,St=F):(j[St]=me,j[se]=Z,St=se);else if(F<Et&&0>l(pt,Z))j[St]=pt,j[F]=Z,St=F;else break t}}return ot}function l(j,ot){var Z=j.sortIndex-ot.sortIndex;return Z!==0?Z:j.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],_=1,g=null,x=3,S=!1,E=!1,A=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(j){for(var ot=i(p);ot!==null;){if(ot.callback===null)s(p);else if(ot.startTime<=j)s(p),ot.sortIndex=ot.expirationTime,e(m,ot);else break;ot=i(p)}}function H(j){if(A=!1,D(j),!E)if(i(m)!==null)E=!0,B||(B=!0,X());else{var ot=i(p);ot!==null&&ft(H,ot.startTime-j)}}var B=!1,O=-1,z=5,w=-1;function R(){return M?!0:!(o.unstable_now()-w<z)}function G(){if(M=!1,B){var j=o.unstable_now();w=j;var ot=!0;try{t:{E=!1,A&&(A=!1,U(O),O=-1),S=!0;var Z=x;try{e:{for(D(j),g=i(m);g!==null&&!(g.expirationTime>j&&R());){var St=g.callback;if(typeof St=="function"){g.callback=null,x=g.priorityLevel;var Et=St(g.expirationTime<=j);if(j=o.unstable_now(),typeof Et=="function"){g.callback=Et,D(j),ot=!0;break e}g===i(m)&&s(m),D(j)}else s(m);g=i(m)}if(g!==null)ot=!0;else{var Vt=i(p);Vt!==null&&ft(H,Vt.startTime-j),ot=!1}}break t}finally{g=null,x=Z,S=!1}ot=void 0}}finally{ot?X():B=!1}}}var X;if(typeof N=="function")X=function(){N(G)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,gt=ut.port2;ut.port1.onmessage=G,X=function(){gt.postMessage(null)}}else X=function(){y(G,0)};function ft(j,ot){O=y(function(){j(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(j){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var Z=x;x=ot;try{return j()}finally{x=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,ot){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Z=x;x=j;try{return ot()}finally{x=Z}},o.unstable_scheduleCallback=function(j,ot,Z){var St=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?St+Z:St):Z=St,j){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=Z+Et,j={id:_++,callback:ot,priorityLevel:j,startTime:Z,expirationTime:Et,sortIndex:-1},Z>St?(j.sortIndex=Z,e(p,j),i(m)===null&&j===i(p)&&(A?(U(O),O=-1):A=!0,ft(H,Z-St))):(j.sortIndex=Et,e(m,j),E||S||(E=!0,B||(B=!0,X()))),j},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(j){var ot=x;return function(){var Z=x;x=ot;try{return j.apply(this,arguments)}finally{x=Z}}}})(vd)),vd}var S_;function dE(){return S_||(S_=1,gd.exports=hE()),gd.exports}var _d={exports:{}},Nn={};var M_;function pE(){if(M_)return Nn;M_=1;var o=jp();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:g,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Nn.browser=function(_){return{$$typeof:c,_reason:_}},Nn.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},Nn.flushSync=function(_){var g=m.T,x=s.p;try{if(m.T=null,s.p=2,_)return _()}finally{m.T=g,s.p=x,s.d.f()}},Nn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Nn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Nn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,S=p(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,A=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:A}):x==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:A,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Nn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=p(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Nn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,S=p(x,g.crossOrigin);s.d.L(_,x,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Nn.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=p(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Nn.requestFormReset=function(_){s.d.r(_)},Nn.unstable_batchedUpdates=function(_,g){return _(g)},Nn.useFormState=function(_,g,x){return m.H.useFormState(_,g,x)},Nn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var E_;function mE(){if(E_)return _d.exports;E_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_d.exports=pE(),_d.exports}var T_;function gE(){if(T_)return nl;T_=1;var o=dE(),e=jp(),i=mE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var v=!1,T=u.child;T;){if(T===a){v=!0,a=u,r=f;break}if(T===r){v=!0,r=u,a=f;break}T=T.sibling}if(!v){for(T=f.child;T;){if(T===a){v=!0,a=f,r=u;break}if(T===r){v=!0,r=f,a=u;break}T=T.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function N(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,z=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),me=Symbol.for("react.memo_cache_sentinel"),F=Symbol.for("react.view_transition"),pt=Symbol.for("react.recoverable"),tt=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function st(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ut:return"Profiler";case X:return"StrictMode";case ot:return"Suspense";case Z:return"SuspenseList";case Vt:return"Activity";case F:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ft:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return n=t.displayName||null,n!==null?n:st(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return st(t(n))}catch{}}return null}var mt=Array.isArray,ht=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I={pending:!1,data:null,method:null,action:null},et=[],Ct=-1;function Dt(t){return{current:t}}function Nt(t){0>Ct||(t.current=et[Ct],et[Ct]=null,Ct--)}function te(t,n){Ct++,et[Ct]=t.current,t.current=n}var kt=Dt(null),ue=Dt(null),Ye=Dt(null),We=Dt(null);function L(t,n){switch(te(Ye,n),te(ue,t),te(kt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?bv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=bv(n),t=Av(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(kt),te(kt,t)}function b(){Nt(kt),Nt(ue),Nt(Ye)}function rt(t){var n=t.memoizedState;n!==null&&(Or._currentValue=n.memoizedState,te(We,t)),n=kt.current;var a=Av(n,t.type);n!==a&&(te(ue,t),te(kt,a))}function xt(t){ue.current===t&&(Nt(kt),Nt(ue)),We.current===t&&(Nt(We),Or._currentValue=I)}var bt,vt;function jt(t){if(bt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);bt=n&&n[1]||"",vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bt+t+vt}var Ot=!1;function Qt(t,n){if(!t||Ot)return"";Ot=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var yt=function(){throw Error()};if(Object.defineProperty(yt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(yt,[])}catch(It){var W=It}Reflect.construct(t,[],yt)}else{try{yt.call()}catch(It){W=It}yt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),yt=!0,new t}finally{yt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(It){W=It}(yt=t())&&typeof yt.catch=="function"&&yt.catch(function(){})}}catch(It){if(It&&W&&typeof It.stack=="string")return[It.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],T=f[1];if(v&&T){var P=v.split(`
`),Q=T.split(`
`);for(u=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===P.length||u===Q.length)for(r=P.length-1,u=Q.length-1;1<=r&&0<=u&&P[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(P[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||P[r]!==Q[u]){var lt=`
`+P[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{Ot=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?jt(a):""}function $t(t,n){switch(t.tag){case 26:case 27:case 5:return jt(t.type);case 16:return jt("Lazy");case 13:return t.child!==n&&n!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function Ut(t){try{var n="",a=null;do n+=$t(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Bt=Object.prototype.hasOwnProperty,re=o.unstable_scheduleCallback,Jt=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,he=o.unstable_requestPaint,Y=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,Pt=o.unstable_ImmediatePriority,Yt=o.unstable_UserBlockingPriority,Rt=o.unstable_NormalPriority,Mt=o.unstable_LowPriority,Kt=o.unstable_IdlePriority,fe=o.log,Ve=o.unstable_setDisableYieldValue,Ae=null,en=null;function mn(t){if(typeof fe=="function"&&Ve(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Ae,t)}catch{}}var Un=Math.clz32?Math.clz32:Al,ta=Math.log,co=Math.LN2;function Al(t){return t>>>=0,t===0?32:31-(ta(t)/co|0)|0}var fs=256,ea=262144,hs=4194304;function ci(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ds(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=ci(r):(v&=T,v!==0?u=ci(v):a||(a=T&~t,a!==0&&(u=ci(a))))):(T=r&~f,T!==0?u=ci(T):v!==0?u=ci(v):a||(a=r&~t,a!==0&&(u=ci(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Aa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Rl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Un(a),u=1<<r;n|=t[r],a&=~u}return n}function Hc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cl(){var t=hs;return hs<<=1,(hs&62914560)===0&&(hs=4194304),t}function fo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ps(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gc(t,n,a,r,u,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,P=t.expirationTimes,Q=t.hiddenUpdates;for(a=v&~a;0<a;){var lt=31-Un(a),yt=1<<lt;T[lt]=0,P[lt]=-1;var W=Q[lt];if(W!==null)for(Q[lt]=null,lt=0;lt<W.length;lt++){var it=W[lt];it!==null&&(it.lane&=-536870913)}a&=~yt}r!==0&&C(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function C(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Un(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function J(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Un(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function ct(t,n){var a=n&-n;return a=(a&42)!==0?1:dt(a),(a&(t.suspendedLanes|n))!==0?0:a}function dt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function wt(){var t=Tt.p;return t!==0?t:(t=window.event,t===void 0?32:u_(t.type))}function Ht(t,n){var a=Tt.p;try{return Tt.p=t,n()}finally{Tt.p=a}}var Xt=Math.random().toString(36).slice(2),zt="__reactFiber$"+Xt,Wt="__reactProps$"+Xt,ae="__reactContainer$"+Xt,ne="__reactEvents$"+Xt,Se="__reactListeners$"+Xt,Ie="__reactHandles$"+Xt,$e="__reactResources$"+Xt,Oe="__reactMarker$"+Xt,De="__reactLoad$"+Xt;function ie(t){delete t[zt],delete t[Wt],delete t[Se],delete t[Ie]}function ze(t){var n;if(n=t[zt])return n;for(var a=t.parentNode;a;){if(n=a[ae]||a[zt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Xv(t);t!==null;){if(a=t[zt])return a;t=Xv(t)}return n}t=a,a=t.parentNode}return null}function _e(t){if(t=t[zt]||t[ae]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function gn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function $n(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[Oe]=!0}function Ra(t){t[De]=void 0}var Ze=new Set,Bn={};function un(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Bn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Ln=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qs={},Pi={};function Ay(t){return Bt.call(Pi,t)?!0:Bt.call(Qs,t)?!1:Ln.test(t)?Pi[t]=!0:(Qs[t]=!0,!1)}var Ue=!1;function fm(){var t=Ue;return Ue=!1,t}function wl(t,n,a){if(Ay(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Dl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function na(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function hm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ry(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vc(t){if(!t._valueTracker){var n=hm(t)?"checked":"value";t._valueTracker=Ry(t,n,""+t[n])}}function dm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=hm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Cy=/[\n"\\]/g;function fi(t){return t.replace(Cy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xc(t,n,a,r,u,f,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?kc(t,ti(t.value)):kc(t,ti(n)):a!=null?kc(t,ti(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ti(T):t.removeAttribute("name")}function pm(t,n,a,r,u,f,v,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Vc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Vc(t)}function kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Js(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function mm(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function gm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(mt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Vc(t)}function $s(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var wy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||wy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function _m(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(vm(t,u,r),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&vm(t,f,n[f])}function qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ny=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nl(t){return Ny.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var Yc=null;function jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var tr=null,er=null;function xm(t){var n=_e(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Wt]||null;if(!u)throw Error(s(90));Xc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&dm(r)}break t;case"textarea":mm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Js(t,!!a.multiple,n,!1)}}}var Wc=!1;function ym(t,n,a){if(Wc)return t(n,a);Wc=!0;try{var r=t(n);return r}finally{if(Wc=!1,(tr!==null||er!==null)&&(Nu(),tr&&(n=tr,t=er,er=tr=null,xm(n),t)))for(n=0;n<t.length;n++)xm(t[n])}}function ho(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Wt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(ia)try{var po={};Object.defineProperty(po,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{Zc=!1}var Ca=null,Kc=null,Ul=null;function Sm(){if(Ul)return Ul;var t,n=Kc,a=n.length,r,u="value"in Ca?Ca.value:Ca.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===u[f-r];r++);return Ul=u.slice(t,1<r?1-r:void 0)}function Ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ol(){return!0}function Mm(){return!1}function Fn(t){function n(a,r,u,f,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ol:Mm,this.isPropagationStopped=Mm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=Fn(wa),mo=O({},wa,{view:0,detail:0}),Uy=Fn(mo),Qc,Jc,go,Pl=O({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(Qc=t.screenX-go.screenX,Jc=t.screenY-go.screenY):Jc=Qc=0,go=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),Em=Fn(Pl),Ly=O({},Pl,{dataTransfer:0}),Oy=Fn(Ly),zy=O({},mo,{relatedTarget:0}),$c=Fn(zy),Py=O({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),Iy=Fn(Py),By=O({},wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fy=Fn(By),Hy=O({},wa,{data:0}),Tm=Fn(Hy),Gy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ky(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Xy[t])?!!n[t]:!1}function tf(){return ky}var qy=O({},mo,{key:function(t){if(t.key){var n=Gy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Yy=Fn(qy),jy=O({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bm=Fn(jy),Wy=O({},wa,{submitter:0}),Zy=Fn(Wy),Ky=O({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),Qy=Fn(Ky),Jy=O({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),$y=Fn(Jy),tS=O({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),eS=Fn(tS),nS=O({},wa,{newState:0,oldState:0,source:0}),iS=Fn(nS),aS=[9,13,27,32],ef=ia&&"CompositionEvent"in window,vo=null;ia&&"documentMode"in document&&(vo=document.documentMode);var sS=ia&&"TextEvent"in window&&!vo,Am=ia&&(!ef||vo&&8<vo&&11>=vo),Rm=" ",Cm=!1;function wm(t,n){switch(t){case"keyup":return aS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var nr=!1;function rS(t,n){switch(t){case"compositionend":return Dm(n);case"keypress":return n.which!==32?null:(Cm=!0,Rm);case"textInput":return t=n.data,t===Rm&&Cm?null:t;default:return null}}function oS(t,n){if(nr)return t==="compositionend"||!ef&&wm(t,n)?(t=Sm(),Ul=Kc=Ca=null,nr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Am&&n.locale!=="ko"?null:n.data;default:return null}}var lS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!lS[t.type]:n==="textarea"}function Um(t,n,a,r){tr?er?er.push(r):er=[r]:tr=r,n=Iu(n,"onChange"),0<n.length&&(a=new zl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var _o=null,xo=null;function uS(t){xv(t,0)}function Il(t){var n=gn(t);if(dm(n))return t}function Lm(t,n){if(t==="change")return n}var Om=!1;if(ia){var nf;if(ia){var af="oninput"in document;if(!af){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),af=typeof zm.oninput=="function"}nf=af}else nf=!1;Om=nf&&(!document.documentMode||9<document.documentMode)}function Pm(){_o&&(_o.detachEvent("onpropertychange",Im),xo=_o=null)}function Im(t){if(t.propertyName==="value"&&Il(xo)){var n=[];Um(n,xo,t,jc(t)),ym(uS,n)}}function cS(t,n,a){t==="focusin"?(Pm(),_o=n,xo=a,_o.attachEvent("onpropertychange",Im)):t==="focusout"&&Pm()}function fS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Il(xo)}function hS(t,n){if(t==="click")return Il(n)}function dS(t,n){if(t==="input"||t==="change")return Il(n)}function pS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:pS;function yo(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Bt.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Bm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,n){var a=Bm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Bm(a)}}function Hm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Hm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var mS=ia&&"documentMode"in document&&11>=document.documentMode,ir=null,of=null,So=null,lf=!1;function Vm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||ir==null||ir!==sf(r)||(r=ir,"selectionStart"in r&&rf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),So&&yo(So,r)||(So=r,r=Iu(of,"onSelect"),0<r.length&&(n=new zl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ir)))}function ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ar={animationend:ms("Animation","AnimationEnd"),animationiteration:ms("Animation","AnimationIteration"),animationstart:ms("Animation","AnimationStart"),transitionrun:ms("Transition","TransitionRun"),transitionstart:ms("Transition","TransitionStart"),transitioncancel:ms("Transition","TransitionCancel"),transitionend:ms("Transition","TransitionEnd")},uf={},Xm={};ia&&(Xm=document.createElement("div").style,"AnimationEvent"in window||(delete ar.animationend.animation,delete ar.animationiteration.animation,delete ar.animationstart.animation),"TransitionEvent"in window||delete ar.transitionend.transition);function gs(t){if(uf[t])return uf[t];if(!ar[t])return t;var n=ar[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Xm)return uf[t]=n[a];return t}var km=gs("animationend"),qm=gs("animationiteration"),Ym=gs("animationstart"),gS=gs("transitionrun"),vS=gs("transitionstart"),_S=gs("transitioncancel"),jm=gs("transitionend"),Wm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Ei(t,n){Wm.set(t,n),un(n,[t])}var xS=0;function aa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=xS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Zm(t){if(t==null||typeof t=="string")return t;var n=null,a=Tr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function sa(t,n){return t=Zm(t),n=Zm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],sr=0,ff=0;function Fl(){for(var t=sr,n=ff=sr=0;n<t;){var a=hi[n];hi[n++]=null;var r=hi[n];hi[n++]=null;var u=hi[n];hi[n++]=null;var f=hi[n];if(hi[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}f!==0&&Km(a,u,f)}}function Hl(t,n,a,r){hi[sr++]=t,hi[sr++]=n,hi[sr++]=a,hi[sr++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function hf(t,n,a,r){return Hl(t,n,a,r),Gl(t)}function vs(t,n){return Hl(t,null,null,n),Gl(t)}function Km(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Un(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Gl(t){if(50<Xo)throw Xo=0,Du=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var rr={};function yS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,r){return new yS(t,n,a,r)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ra(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Qm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vl(t,n,a,r,u,f){var v=0;if(r=t,typeof r=="function")df(r)&&(v=1);else if(typeof r=="string")v=WM(t,a,kt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Vt:return t=qn(31,a,n,u),t.elementType=Vt,t.lanes=f,t;case G:return _s(a.children,u,f,n);case X:v=8,u|=24;break;case ut:return t=qn(12,a,n,u|2),t.elementType=ut,t.lanes=f,t;case ot:return t=qn(13,a,n,u),t.elementType=ot,t.lanes=f,t;case Z:return t=qn(19,a,n,u),t.elementType=Z,t.lanes=f,t;case se:case F:return t=u|32,t=qn(30,a,n,t),t.elementType=F,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:v=10;break t;case gt:v=9;break t;case j:v=11;break t;case St:v=14;break t;case Et:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=qn(v,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function _s(t,n,a,r){return t=qn(7,t,r,n),t.lanes=a,t}function pf(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function Jm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var $m=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var a=$m.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Ut(n)},$m.set(t,n),n)}return{value:t,source:n,stack:Ut(n)}}var or=[],lr=0,Xl=null,Mo=0,pi=[],mi=0,Da=null,Bi=1,Fi="";function oa(t,n){or[lr++]=Mo,or[lr++]=Xl,Xl=t,Mo=n}function tg(t,n,a){pi[mi++]=Bi,pi[mi++]=Fi,pi[mi++]=Da,Da=t;var r=Bi;t=Fi;var u=32-Un(r)-1;r&=~(1<<u),a+=1;var f=32-Un(n)+u;if(30<f){var v=u-u%5;f=(r&(1<<v)-1).toString(32),r>>=v,u-=v,Bi=1<<32-Un(n)+u|a<<u|r,Fi=f+t}else Bi=1<<f|a<<u|r,Fi=t}function kl(t){t.return!==null&&(oa(t,1),tg(t,1,0))}function gf(t){for(;t===Xl;)Xl=or[--lr],or[lr]=null,Mo=or[--lr],or[lr]=null;for(;t===Da;)Da=pi[--mi],pi[mi]=null,Fi=pi[--mi],pi[mi]=null,Bi=pi[--mi],pi[mi]=null}function eg(t,n){pi[mi++]=Bi,pi[mi++]=Fi,pi[mi++]=Da,Bi=n.id,Fi=n.overflow,Da=t}var Sn=null,Ke=null,xe=!1,Na=null,gi=!1,vf=Error(s(519));function Ua(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Eo(di(n,t)),vf}function ng(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[zt]=t,n[Wt]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<qo.length;a++)be(qo[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),pm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),gm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Ev(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Ua(t,!0)}function ql(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Sn=Sn.return}}function ur(t){if(t!==Sn)return!1;if(!xe)return ql(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jh(t.type,t.memoizedProps)),a=!a),a&&Ke&&Ua(t),ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Vv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Vv(t)}else n===27?(n=Ke,Wa(t.type)?(t=nd,nd=null,Ke=t):Ke=n):Ke=Sn?_i(t.stateNode.nextSibling):null;return!0}function xs(){Ke=Sn=null,xe=!1}function _f(){var t=Na;return t!==null&&(Wn===null?Wn=t:Wn.push.apply(Wn,t),Na=null),t}function Eo(t){Na===null?Na=[t]:Na.push(t)}var xf=Dt(null),ys=null,la=null;function La(t,n,a){te(xf,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=xf.current,Nt(xf)}function Yl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function yf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var P=0;P<n.length;P++)if(T.context===n[P]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),Yl(f.return,a,t),r||(v=null);break t}f=T.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Yl(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),Yl(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Ss(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var T=u.type;ei(u.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(u===We.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Or):t=[Or])}u=u.return}return t!==null&&yf(n,t,a,r),n.flags|=262144,t!==null}function jl(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ms(t){ys=t,la=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return ig(ys,t)}function Wl(t,n){return ys===null&&Ms(t),ig(t,n)}function ig(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},la===null){if(t===null)throw Error(s(308));la=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else la=la.next=n;return a}var SS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},MS=o.unstable_scheduleCallback,ES=o.unstable_NormalPriority,cn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new SS,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&MS(ES,function(){t.controller.abort()})}function ag(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var bo=null;function TS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ao=null,Mf=0,Es=0,cr=null;function bS(t,n){if(Ao===null){var a=Ao=[];Mf=0,Es=Bh(),cr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mf++,n.then(sg,sg),n}function sg(){if(--Mf===0&&(bo=null,Ao!==null)){cr!==null&&(cr.status="fulfilled");var t=Ao;Ao=null,Es=0,cr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function AS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var rg=ht.S;ht.S=function(t,n){if(J0=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&bS(t,n),bo!==null)for(var a=Cr;a!==null;)ag(a,bo),a=a.next;if(a=t.types,a!==null){for(var r=Cr;r!==null;)ag(r,a),r=r.next;if(Es!==0){r=bo,r===null&&(r=bo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}rg!==null&&rg(t,n)};var Ts=Dt(null);function Ef(){var t=Ts.current;return t!==null?t:je.pooledCache}function Zl(t,n){n===null?te(Ts,Ts.current):te(Ts,n.pool)}function og(){var t=Ef();return t===null?null:{parent:cn._currentValue,pool:t}}var fr=Error(s(460)),Tf=Error(s(474)),Kl=Error(s(542)),Ql={then:function(){}};function lg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ug(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,fg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,fg(t),t}throw As=n,fr}}function bs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(As=a,fr):a}}var As=null;function cg(){if(As===null)throw Error(s(459));var t=As;return As=null,t}function fg(t){if(t===fr||t===Kl)throw Error(s(483))}var hr=null,Ro=0;function Jl(t){var n=Ro;return Ro+=1,hr===null&&(hr=[]),ug(hr,t,n)}function Oa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $l(t,n){throw n.$$typeof===z?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function hg(t){function n(K,k){if(t){var nt=K.deletions;nt===null?(K.deletions=[k],K.flags|=16):nt.push(k)}}function a(K,k){if(!t)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function r(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function u(K,k){return K=ra(K,k),K.index=0,K.sibling=null,K}function f(K,k,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<k?(K.flags|=2,k):nt):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function v(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function T(K,k,nt,_t){return k===null||k.tag!==6?(k=pf(nt,K.mode,_t),k.return=K,k):(k=u(k,nt),k.return=K,k)}function P(K,k,nt,_t){var qt=nt.type;return qt===G?(K=lt(K,k,nt.props.children,_t,nt.key),Oa(K,nt),K):k!==null&&(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Et&&bs(qt)===k.type)?(k=u(k,nt.props),Oa(k,nt),k.return=K,k):(k=Vl(nt.type,nt.key,nt.props,null,K.mode,_t),Oa(k,nt),k.return=K,k)}function Q(K,k,nt,_t){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=mf(nt,K.mode,_t),k.return=K,k):(k=u(k,nt.children||[]),k.return=K,k)}function lt(K,k,nt,_t,qt){return k===null||k.tag!==7?(k=_s(nt,K.mode,_t,qt),k.return=K,k):(k=u(k,nt),k.return=K,k)}function yt(K,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=pf(""+k,K.mode,nt),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case w:return nt=Vl(k.type,k.key,k.props,null,K.mode,nt),Oa(nt,k),nt.return=K,nt;case R:return k=mf(k,K.mode,nt),k.return=K,k;case Et:return k=bs(k),yt(K,k,nt)}if(mt(k)||at(k))return k=_s(k,K.mode,nt,null),k.return=K,k;if(typeof k.then=="function")return yt(K,Jl(k),nt);if(k.$$typeof===ft)return yt(K,Wl(K,k),nt);$l(K,k)}return null}function W(K,k,nt,_t){var qt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return qt!==null?null:T(K,k,""+nt,_t);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===qt?P(K,k,nt,_t):null;case R:return nt.key===qt?Q(K,k,nt,_t):null;case Et:return nt=bs(nt),W(K,k,nt,_t)}if(mt(nt)||at(nt))return qt!==null?null:lt(K,k,nt,_t,null);if(typeof nt.then=="function")return W(K,k,Jl(nt),_t);if(nt.$$typeof===ft)return W(K,k,Wl(K,nt),_t);$l(K,nt)}return null}function it(K,k,nt,_t,qt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(nt)||null,T(k,K,""+_t,qt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case w:return K=K.get(_t.key===null?nt:_t.key)||null,P(k,K,_t,qt);case R:return K=K.get(_t.key===null?nt:_t.key)||null,Q(k,K,_t,qt);case Et:return _t=bs(_t),it(K,k,nt,_t,qt)}if(mt(_t)||at(_t))return K=K.get(nt)||null,lt(k,K,_t,qt,null);if(typeof _t.then=="function")return it(K,k,nt,Jl(_t),qt);if(_t.$$typeof===ft)return it(K,k,nt,Wl(k,_t),qt);$l(k,_t)}return null}function It(K,k,nt,_t){for(var qt=null,Ce=null,ee=k,le=k=0,dn=null;ee!==null&&le<nt.length;le++){ee.index>le?(dn=ee,ee=null):dn=ee.sibling;var we=W(K,ee,nt[le],_t);if(we===null){ee===null&&(ee=dn);break}t&&ee&&we.alternate===null&&n(K,ee),k=f(we,k,le),Ce===null?qt=we:Ce.sibling=we,Ce=we,ee=dn}if(le===nt.length)return a(K,ee),xe&&oa(K,le),qt;if(ee===null){for(;le<nt.length;le++)ee=yt(K,nt[le],_t),ee!==null&&(k=f(ee,k,le),Ce===null?qt=ee:Ce.sibling=ee,Ce=ee);return xe&&oa(K,le),qt}for(ee=r(ee);le<nt.length;le++)dn=it(ee,K,le,nt[le],_t),dn!==null&&(t&&(we=dn.alternate,we!==null&&ee.delete(we.key===null?le:we.key)),k=f(dn,k,le),Ce===null?qt=dn:Ce.sibling=dn,Ce=dn);return t&&ee.forEach(function($a){return n(K,$a)}),xe&&oa(K,le),qt}function Zt(K,k,nt,_t){if(nt==null)throw Error(s(151));for(var qt=null,Ce=null,ee=k,le=k=0,dn=null,we=nt.next();ee!==null&&!we.done;le++,we=nt.next()){ee.index>le?(dn=ee,ee=null):dn=ee.sibling;var $a=W(K,ee,we.value,_t);if($a===null){ee===null&&(ee=dn);break}t&&ee&&$a.alternate===null&&n(K,ee),k=f($a,k,le),Ce===null?qt=$a:Ce.sibling=$a,Ce=$a,ee=dn}if(we.done)return a(K,ee),xe&&oa(K,le),qt;if(ee===null){for(;!we.done;le++,we=nt.next())we=yt(K,we.value,_t),we!==null&&(k=f(we,k,le),Ce===null?qt=we:Ce.sibling=we,Ce=we);return xe&&oa(K,le),qt}for(ee=r(ee);!we.done;le++,we=nt.next())we=it(ee,K,le,we.value,_t),we!==null&&(t&&(dn=we.alternate,dn!==null&&ee.delete(dn.key===null?le:dn.key)),k=f(we,k,le),Ce===null?qt=we:Ce.sibling=we,Ce=we);return t&&ee.forEach(function(rE){return n(K,rE)}),xe&&oa(K,le),qt}function pe(K,k,nt,_t){if(typeof nt=="object"&&nt!==null&&nt.type===G&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var qt=nt.key;k!==null;){if(k.key===qt){if(qt=nt.type,qt===G){if(k.tag===7){a(K,k.sibling),_t=u(k,nt.props.children),Oa(_t,nt),_t.return=K,K=_t;break t}}else if(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Et&&bs(qt)===k.type){a(K,k.sibling),_t=u(k,nt.props),Oa(_t,nt),_t.return=K,K=_t;break t}a(K,k);break}else n(K,k);k=k.sibling}nt.type===G?(_t=_s(nt.props.children,K.mode,_t,nt.key),Oa(_t,nt),_t.return=K,K=_t):(_t=Vl(nt.type,nt.key,nt.props,null,K.mode,_t),Oa(_t,nt),_t.return=K,K=_t)}return v(K);case R:t:{for(qt=nt.key;k!==null;){if(k.key===qt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(K,k.sibling),_t=u(k,nt.children||[]),_t.return=K,K=_t;break t}else{a(K,k);break}else n(K,k);k=k.sibling}_t=mf(nt,K.mode,_t),_t.return=K,K=_t}return v(K);case Et:return nt=bs(nt),pe(K,k,nt,_t)}if(mt(nt))return It(K,k,nt,_t);if(at(nt)){if(qt=at(nt),typeof qt!="function")throw Error(s(150));return nt=qt.call(nt),Zt(K,k,nt,_t)}if(typeof nt.then=="function")return pe(K,k,Jl(nt),_t);if(nt.$$typeof===ft)return pe(K,k,Wl(K,nt),_t);$l(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(K,k.sibling),_t=u(k,nt),_t.return=K,K=_t):(a(K,k),_t=pf(nt,K.mode,_t),_t.return=K,K=_t),v(K)):a(K,k)}return function(K,k,nt,_t){try{Ro=0;var qt=pe(K,k,nt,_t);return hr=null,qt}catch(ee){if(ee===fr||ee===Kl)throw ee;var Ce=qn(29,ee,null,K.mode);return Ce.lanes=_t,Ce.return=K,Ce}}}var Rs=hg(!0),dg=hg(!1),za=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Pa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ia(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Gl(t),Km(t,null,a),n}return Hl(t,r,n,a),Gl(t)}function Co(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}function Rf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function wo(){if(Cf){var t=cr;if(t!==null)throw t}}function Do(t,n,a,r){Cf=!1;var u=t.updateQueue;za=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var P=T,Q=P.next;P.next=null,v===null?f=Q:v.next=Q,v=P;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,T=lt.lastBaseUpdate,T!==v&&(T===null?lt.firstBaseUpdate=Q:T.next=Q,lt.lastBaseUpdate=P))}if(f!==null){var yt=u.baseState;v=0,lt=Q=P=null,T=f;do{var W=T.lane&-536870913,it=W!==T.lane;if(it?(Re&W)===W:(r&W)===W){W!==0&&W===Es&&(Cf=!0),lt!==null&&(lt=lt.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var It=t,Zt=T;W=n;var pe=a;switch(Zt.tag){case 1:if(It=Zt.payload,typeof It=="function"){yt=It.call(pe,yt,W);break t}yt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Zt.payload,W=typeof It=="function"?It.call(pe,yt,W):It,W==null)break t;yt=O({},yt,W);break t;case 2:za=!0}}W=T.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=u.callbacks,it===null?u.callbacks=[W]:it.push(W))}else it={lane:W,tag:T.tag,payload:T.payload,callback:T.callback,next:null},lt===null?(Q=lt=it,P=yt):lt=lt.next=it,v|=W;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;it=T,T=it.next,it.next=null,u.lastBaseUpdate=it,u.shared.pending=null}}while(!0);lt===null&&(P=yt),u.baseState=P,u.firstBaseUpdate=Q,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),ka|=v,t.lanes=v,t.memoizedState=yt}}function pg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function mg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)pg(a[t],n)}var Ba=Dt(null),tu=Dt(0);function gg(t,n){t=pa,te(tu,t),te(Ba,n),pa=t|n.baseLanes}function wf(){te(tu,pa),te(Ba,Ba.current)}function Df(){pa=tu.current,Nt(Ba),Nt(tu)}var Rn=Dt(null),On=null;function Fa(t){var n=t.alternate;te(Cn,Cn.current&1),te(Rn,t),On===null&&(n===null||Ba.current!==null||n.memoizedState!==null)&&(On=t)}function Nf(t){te(Cn,Cn.current),te(Rn,t),On===null&&(On=t)}function vg(t){t.tag===22?(te(Cn,Cn.current),te(Rn,t),On===null&&(On=t)):Ha()}function Ha(){te(Cn,Cn.current),te(Rn,Rn.current)}function ni(t){Nt(Rn),On===t&&(On=null),Nt(Cn)}var Cn=Dt(0);function No(t,n){te(Rn,Rn.current),te(Cn,n)}function Uf(t){Nt(Cn),Nt(Rn),On===t&&(On=null)}function eu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ca=0,de=null,Xe=null,fn=null,nu=!1,dr=!1,Cs=!1,iu=0,Uo=0,pr=null,RS=0;function rn(){throw Error(s(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Of(t,n,a,r,u,f){return ca=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ht.H=t===null||t.memoizedState===null?t0:e0,Cs=!1,f=a(r,u),Cs=!1,dr&&(f=xg(n,a,r,u)),_g(t),f}function _g(t){ht.H=cu;var n=Xe!==null&&Xe.next!==null;if(ca=0,fn=Xe=de=null,nu=!1,Uo=0,pr=null,n)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&jl(t)&&(hn=!0))}function xg(t,n,a,r){de=t;var u=0;do{if(dr&&(pr=null),Uo=0,dr=!1,25<=u)throw Error(s(301));if(u+=1,fn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}ht.H=zS,f=n(a,r)}while(dr);return f}function CS(){var t=ht.H,n=t.useState()[0];return n=typeof n.then=="function"?Lo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(de.flags|=1024),n}function zf(){var t=iu!==0;return iu=0,t}function Pf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(nu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nu=!1}ca=0,fn=Xe=de=null,dr=!1,Uo=iu=0,pr=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?de.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(Xe===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=fn===null?de.memoizedState:fn.next;if(n!==null)fn=n,Xe=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},fn===null?de.memoizedState=fn=t:fn=fn.next=t}return fn}function au(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Lo(t){var n=Uo;return Uo+=1,pr===null&&(pr=[]),t=ug(pr,t,n),n=de,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,ht.H=n===null||n.memoizedState===null?t0:e0),t}function su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Lo(t);if(t.$$typeof===pt)return;if(t.$$typeof===ft)return An(t)}throw Error(s(438,String(t)))}function Bf(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=au(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=me;return n.index++,a}function fa(t,n){return typeof n=="function"?n(t):n}function ru(t){var n=ln();return Ff(n,Xe,t)}function Ff(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=v=null,P=null,Q=n,lt=!1;do{var yt=Q.lane&-536870913;if(yt!==Q.lane?(Re&yt)===yt:(ca&yt)===yt){var W=Q.revertLane;if(W===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),yt===Es&&(lt=!0);else if((ca&W)===W){Q=Q.next,W===Es&&(lt=!0);continue}else yt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},P===null?(T=P=yt,v=f):P=P.next=yt,de.lanes|=W,ka|=W;yt=Q.action,Cs&&a(f,yt),f=Q.hasEagerState?Q.eagerState:a(f,yt)}else W={lane:yt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},P===null?(T=P=W,v=f):P=P.next=W,de.lanes|=yt,ka|=yt;Q=Q.next}while(Q!==null&&Q!==n);if(P===null?v=f:P.next=T,!ei(f,t.memoizedState)&&(hn=!0,lt&&(a=cr,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=P,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ei(f,n.memoizedState)||(hn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function yg(t,n,a){var r=de,u=ln(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ei((Xe||u).memoizedState,a);if(v&&(u.memoizedState=a,hn=!0),u=u.queue,Xf(Eg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||v||fn!==null&&(fn.memoizedState.tag&1)!==0,mr(t?9:8,{destroy:void 0},Mg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));f||(ca&127)!==0||Sg(r,n,a)}return a}function Sg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=au(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Mg(t,n,a,r){n.value=a,n.getSnapshot=r,Tg(n)&&bg(t)}function Eg(t,n,a){return a(function(){Tg(n)&&bg(t)})}function Tg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function bg(t){var n=vs(t,2);n!==null&&Zn(n,t,2)}function Gf(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Cs){mn(!0);try{a()}finally{mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},n}function Ag(t,n,a,r){return t.baseState=a,Ff(t,Xe,typeof r=="function"?r:fa)}function wS(t,n,a,r,u){if(uu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};ht.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Rg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Rg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=ht.T,v={};v.types=f!==null?f.types:null,ht.T=v;try{var T=a(u,r),P=ht.S;P!==null&&P(v,T),Cg(t,n,T)}catch(Q){Vf(t,n,Q)}finally{f!==null&&v.types!==null&&(f.types=v.types),ht.T=f}}else try{f=a(u,r),Cg(t,n,f)}catch(Q){Vf(t,n,Q)}}function Cg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){wg(t,n,r)},function(r){return Vf(t,n,r)}):wg(t,n,a)}function wg(t,n,a){n.status="fulfilled",n.value=a,Dg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Rg(t,a)))}function Vf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Dg(n),n=n.next;while(n!==r)}t.action=null}function Dg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ng(t,n){return n}function Ug(t,n){if(xe){var a=je.formState;if(a!==null){t:{var r=de;if(xe){if(Ke){e:{for(var u=Ke,f=gi;u.nodeType!==8;){if(!f){u=null;break e}if(u=_i(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ke=_i(u.nextSibling),r=u.data==="F!";break t}}Ua(r)}r=!1}r&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ng,lastRenderedState:n},a.queue=r,a=Qg.bind(null,de,r),r.dispatch=a,r=Gf(!1),f=Wf.bind(null,de,!1,r.queue),r=Hn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=wS.bind(null,de,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Lg(t){var n=ln();return Og(n,Xe,t)}function Og(t,n,a){if(n=Ff(t,n,Ng)[0],t=ru(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Lo(n)}catch(v){throw v===fr?Kl:v}else r=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,mr(9,{destroy:void 0},DS.bind(null,u,a),null)),[r,f,t]}function DS(t,n){t.action=n}function zg(t){var n=ln(),a=Xe;if(a!==null)return Og(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function mr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=au(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Pg(){return ln().memoizedState}function ou(t,n,a,r){var u=Hn();de.flags|=t,u.memoizedState=mr(1|n,{destroy:void 0},a,r===void 0?null:r)}function lu(t,n,a,r){var u=ln();r=r===void 0?null:r;var f=u.memoizedState.inst;Xe!==null&&r!==null&&Lf(r,Xe.memoizedState.deps)?u.memoizedState=mr(n,f,a,r):(de.flags|=t,u.memoizedState=mr(1|n,f,a,r))}function Ig(t,n){ou(8390656,8,t,n)}function Xf(t,n){lu(2048,8,t,n)}function NS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=au(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Bg(t){var n=ln().memoizedState;return NS({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Fg(t,n){return lu(4,2,t,n)}function Hg(t,n){return lu(4,4,t,n)}function Gg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Vg(t,n,a){a=a!=null?a.concat([t]):null,lu(4,4,Gg.bind(null,n,t),a)}function kf(){}function Xg(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Lf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function kg(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Lf(n,r[1]))return r[0];if(r=t(),Cs){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[r,n],r}function qf(t,n,a){return a===void 0||(ca&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=tv(),de.lanes|=t,ka|=t,a)}function qg(t,n,a,r){return ei(a,n)?a:Ba.current!==null?(t=qf(t,a,r),ei(t,n)||(hn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(Re&261930)===0?(hn=!0,t.memoizedState=a):(t=tv(),de.lanes|=t,ka|=t,n)}function Yg(t,n,a,r,u){var f=Tt.p;Tt.p=f!==0&&8>f?f:8;var v=ht.T,T={};T.types=v!==null?v.types:null,ht.T=T,Wf(t,!1,n,a);try{var P=u(),Q=ht.S;if(Q!==null&&Q(T,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var lt=AS(P,r);Oo(t,n,lt,ri(t))}else Oo(t,n,r,ri(t))}catch(yt){Oo(t,n,{then:function(){},status:"rejected",reason:yt},ri())}finally{Tt.p=f,v!==null&&T.types!==null&&(v.types=T.types),ht.T=v}}function US(){}function Yf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=jg(t).queue;Yg(t,u,n,I,a===null?US:function(){return Wg(t),a(r)})}function jg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:I,baseState:I,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:I},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Wg(t){var n=jg(t);n.next===null&&(n=t.alternate.memoizedState),Oo(t,n.next.queue,{},ri())}function jf(){return An(Or)}function Zg(){return ln().memoizedState}function Kg(){return ln().memoizedState}function LS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ri();t=Pa(a);var r=Ia(n,t,a);r!==null&&(Zn(r,n,a),Co(r,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function OS(t,n,a){var r=ri();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uu(t)?Jg(n,a):(a=hf(t,n,a,r),a!==null&&(Zn(a,t,r),$g(a,n,r)))}function Qg(t,n,a){var r=ri();Oo(t,n,a,r)}function Oo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uu(t))Jg(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,T=f(v,a);if(u.hasEagerState=!0,u.eagerState=T,ei(T,v))return Hl(t,n,u,0),je===null&&Fl(),!1}catch{}if(a=hf(t,n,u,r),a!==null)return Zn(a,t,r),$g(a,n,r),!0}return!1}function Wf(t,n,a,r){if(r={lane:2,revertLane:Bh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uu(t)){if(n)throw Error(s(479))}else n=hf(t,a,r,2),n!==null&&Zn(n,t,2)}function uu(t){var n=t.alternate;return t===de||n!==null&&n===de}function Jg(t,n){dr=nu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function $g(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,J(t,a)}}var cu={readContext:An,use:su,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},t0={readContext:An,use:su,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:Ig,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ou(4194308,4,Gg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ou(4194308,4,t,n)},useInsertionEffect:function(t,n){ou(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var r=t();if(Cs){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Hn();if(a!==void 0){var u=a(n);if(Cs){mn(!0);try{a(n)}finally{mn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=OS.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=Qg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Hn();return qf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=Yg.bind(null,de,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,u=Hn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(Re&127)!==0||Sg(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Ig(Eg.bind(null,r,f,t),[t]),r.flags|=2048,mr(9,{destroy:void 0},Mg.bind(null,r,f,a,n),null),a},useId:function(){var t=Hn(),n=je.identifierPrefix;if(xe){var a=Fi,r=Bi;a=(r&~(1<<32-Un(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=iu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=RS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:Ug,useActionState:Ug,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Wf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Hn().memoizedState=LS.bind(null,de)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},e0={readContext:An,use:su,useCallback:Xg,useContext:An,useEffect:Xf,useImperativeHandle:Vg,useInsertionEffect:Fg,useLayoutEffect:Hg,useMemo:kg,useReducer:ru,useRef:Pg,useState:function(){return ru(fa)},useDebugValue:kf,useDeferredValue:function(t,n){var a=ln();return qg(a,Xe.memoizedState,t,n)},useTransition:function(){var t=ru(fa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Lo(t),n]},useSyncExternalStore:yg,useId:Zg,useHostTransitionStatus:jf,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=ln();return Ag(a,Xe,t,n)},useMemoCache:Bf,useCacheRefresh:Kg,useEffectEvent:Bg},zS={readContext:An,use:su,useCallback:Xg,useContext:An,useEffect:Xf,useImperativeHandle:Vg,useInsertionEffect:Fg,useLayoutEffect:Hg,useMemo:kg,useReducer:Hf,useRef:Pg,useState:function(){return Hf(fa)},useDebugValue:kf,useDeferredValue:function(t,n){var a=ln();return Xe===null?qf(a,t,n):qg(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Hf(fa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Lo(t),n]},useSyncExternalStore:yg,useId:Zg,useHostTransitionStatus:jf,useFormState:zg,useActionState:zg,useOptimistic:function(t,n){var a=ln();return Xe!==null?Ag(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Kg,useEffectEvent:Bg};function Zf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ri(),u=Pa(r);u.payload=n,a!=null&&(u.callback=a),n=Ia(t,u,r),n!==null&&(Zn(n,t,r),Co(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ri(),u=Pa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ia(t,u,r),n!==null&&(Zn(n,t,r),Co(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ri(),r=Pa(a);r.tag=2,n!=null&&(r.callback=n),n=Ia(t,r,a),n!==null&&(Zn(n,t,a),Co(n,t,a))}};function n0(t,n,a,r,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!yo(a,r)||!yo(u,f):!0}function i0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function ws(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function a0(t){Bl(t)}function s0(t){console.error(t)}function r0(t){Bl(t)}function fu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function o0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Qf(t,n,a){return a=Pa(a),a.tag=3,a.payload={element:null},a.callback=function(){fu(t,n)},a}function l0(t){return t=Pa(t),t.tag=3,t}function u0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){o0(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){o0(n,a,r),typeof u!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function PS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ss(n,a,u,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return On===null?Uu():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Ql?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),zh(t,r,u)),!1;case 22:return a.flags|=65536,r===Ql?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),zh(t,r,u)),!1}throw Error(s(435,a.tag))}return zh(t,r,u),Uu(),!1}if(xe)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==vf&&(t=Error(s(422),{cause:r}),Eo(di(t,a)))):(r!==vf&&(n=Error(s(423),{cause:r}),Eo(di(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=di(r,a),u=Qf(t.stateNode,r,u),Rf(t,u),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=di(f,a),Vo===null?Vo=[f]:Vo.push(f),on!==4&&(on=2),n===null)return!0;r=di(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Qf(a.stateNode,r,t),Rf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(qa===null||!qa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=l0(u),u0(u,t,a,r),Rf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(s(461)),hn=!1;function vn(t,n,a,r){n.child=t===null?dg(n,null,a,r):Rs(n,t.child,a,r)}function c0(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var T in r)T!=="ref"&&(v[T]=r[T])}else v=r;return Ms(n),r=Of(t,n,a,v,f,u),T=zf(),t!==null&&!hn?(Pf(t,n,u),ha(t,n,u)):(xe&&T&&kl(n),n.flags|=1,vn(t,n,r,u),n.child)}function f0(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,h0(t,n,f,r,u)):(t=Vl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!rh(t,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:yo,a(v,r)&&t.ref===n.ref)return ha(t,n,u)}return n.flags|=1,t=ra(f,r),t.ref=n.ref,t.return=n,n.child=t}function h0(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(yo(f,r)&&t.ref===n.ref)if(hn=!1,n.pendingProps=r=f,rh(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,ha(t,n,u)}return $f(t,n,a,r,u)}function d0(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return p0(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zl(n,f!==null?f.cachePool:null),f!==null?gg(n,f):wf(),vg(n);else return r=n.lanes=536870912,p0(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Zl(n,f.cachePool),gg(n,f),Ha(),n.memoizedState=null):(t!==null&&Zl(n,null),wf(),Ha());return vn(t,n,u,a),n.child}function zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function p0(t,n,a,r,u){var f=Ef();return f=f===null?null:{parent:cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Zl(n,null),wf(),vg(n),t!==null&&Ss(t,n,r,!0),n.childLanes=u,null}function hu(t,n){return n=du({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function m0(t,n,a){return Rs(n,t.child,null,a),t=hu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function IS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=hu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},zo(null,t);if(Nf(n),(t=Ke)?(t=Gv(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Jm(t),a.return=n,n.child=a,Sn=n,Ke=null)):t=null,t===null)throw Ua(n);return n.lanes=536870912,null}return hu(n,r)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Nf(n),u)if(n.flags&256)n.flags&=-257,n=m0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(hn||Ss(t,n,a,!1),u=(a&t.childLanes)!==0,hn||u){if(Ba.current===null){if(r=je,r!==null&&(v=ct(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,vs(t,v),Zn(r,t,v),Jf;Uu()}n=m0(t,n,a)}else t=f.treeContext,Ke=_i(v.nextSibling),Sn=n,xe=!0,Na=null,gi=!1,t!==null&&eg(n,t),n=hu(n,r),n.flags|=134221824;return n}return t=ra(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function gr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,r,u){return Ms(n),a=Of(t,n,a,r,void 0,u),r=zf(),t!==null&&!hn?(Pf(t,n,u),ha(t,n,u)):(xe&&r&&kl(n),n.flags|=1,vn(t,n,a,u),n.child)}function g0(t,n,a,r,u,f){return Ms(n),n.updateQueue=null,a=xg(n,r,a,u),_g(t),r=zf(),t!==null&&!hn?(Pf(t,n,f),ha(t,n,f)):(xe&&r&&kl(n),n.flags|=1,vn(t,n,a,f),n.child)}function v0(t,n,a,r,u){if(Ms(n),n.stateNode===null){var f=rr,v=a.contextType;typeof v=="object"&&v!==null&&(f=An(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Kf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},bf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?An(v):rr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Zf(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Kf.enqueueReplaceState(f,f.state,null),Do(n,r,f,u),wo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,P=ws(a,T);f.props=P;var Q=f.context,lt=a.contextType;v=rr,typeof lt=="object"&&lt!==null&&(v=An(lt));var yt=a.getDerivedStateFromProps;lt=typeof yt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||Q!==v)&&i0(n,f,r,v),za=!1;var W=n.memoizedState;f.state=W,Do(n,r,f,u),wo(),Q=n.memoizedState,T||W!==Q||za?(typeof yt=="function"&&(Zf(n,a,yt,r),Q=n.memoizedState),(P=za||n0(n,a,P,r,W,Q,v))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),f.props=r,f.state=Q,f.context=v,r=P):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Af(t,n),v=n.memoizedProps,lt=ws(a,v),f.props=lt,yt=n.pendingProps,W=f.context,Q=a.contextType,P=rr,typeof Q=="object"&&Q!==null&&(P=An(Q)),T=a.getDerivedStateFromProps,(Q=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==yt||W!==P)&&i0(n,f,r,P),za=!1,W=n.memoizedState,f.state=W,Do(n,r,f,u),wo();var it=n.memoizedState;v!==yt||W!==it||za||t!==null&&t.dependencies!==null&&jl(t.dependencies)?(typeof T=="function"&&(Zf(n,a,T,r),it=n.memoizedState),(lt=za||n0(n,a,lt,r,W,it,P)||t!==null&&t.dependencies!==null&&jl(t.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,P),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,P)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=P,r=lt):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,gr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Rs(n,t.child,null,u),n.child=Rs(n,null,a,u)):vn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ha(t,n,u),t}function _0(t,n,a,r){return xs(),n.flags|=256,vn(t,n,a,r),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:og()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function x0(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?Fa(n):Ha(),(t=Ke)?(t=Gv(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Jm(t),a.return=n,n.child=a,Sn=n,Ke=null)):t=null,t===null)throw Ua(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Ha(),u=n.mode,f=du({mode:"hidden",children:f},u),r=_s(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=eh(a),r.childLanes=nh(t,v,a),n.memoizedState=th,zo(null,r)):(Fa(n),ih(n,f))}var T=t.memoizedState;if(T!==null){var P=T.dehydrated;if(P!==null)return BS(t,n,f,v,r,P,T,a)}return u?(Ha(),u=r.fallback,f=n.mode,T=t.child,P=T.sibling,r=ra(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,P!==null?u=ra(P,u):(u=_s(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,zo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=eh(a):(f=u.cachePool,f!==null?(T=cn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=og(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=nh(t,v,a),n.memoizedState=th,zo(t.child,r)):(Fa(n),a=t.child,t=a.sibling,a=ra(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=du({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function du(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function pu(t,n,a){return Rs(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function BS(t,n,a,r,u,f,v,T){if(a)return n.flags&256?(Fa(n),n.flags&=-257,pu(t,n,T)):n.memoizedState!==null?(Ha(),n.child=t.child,n.flags|=128,null):(Ha(),f=u.fallback,v=n.mode,u=du({mode:"visible",children:u.children},v),f=_s(f,v,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Rs(n,t.child,null,T),u=n.child,u.memoizedState=eh(T),u.childLanes=nh(t,r,T),n.memoizedState=th,zo(null,u));if(Fa(n),ed(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Eo({value:u,source:null,stack:null})),pu(t,n,T)}if(hn||Ss(t,n,T,!1),r=(T&t.childLanes)!==0,hn||r){if(Ba.current!==null)return pu(t,n,T);if(r=je,r!==null&&(u=ct(r,T),u!==0&&u!==v.retryLane))throw v.retryLane=u,vs(t,u),Zn(r,t,u),Jf;return td(f)||Uu(),pu(t,n,T)}return td(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Ke=_i(f.nextSibling),Sn=n,xe=!0,Na=null,gi=!1,t!==null&&eg(n,t),n=ih(n,u.children),n.flags|=134221824,n)}function y0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Yl(t.return,n,a)}function S0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&eu(a)===null&&(n=t),t=t.sibling}return n}function mu(t,n,a,r,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var v=Cn.current;if(n.flags&128)return No(n,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,n.flags|=128):v&=1,No(n,v),u==="backwards"&&t!==null?(ah(t),vn(t,n,r,a),ah(t)):vn(t,n,r,a),r=xe?Mo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&y0(t,a,n);else if(t.tag===19)y0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=S0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ah(n)),mu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&eu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}mu(n,!0,a,null,f,r);break;case"together":mu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=S0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),mu(n,!1,u,a,f,r)}return n.child}function M0(t,n,a){var r=n.pendingProps;return La(n,n.type,r.value),vn(t,n,r.children,a),n.child}function ha(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ka|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ss(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ra(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ra(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&jl(t)))}function FS(t,n,a){switch(n.tag){case 3:L(n,n.stateNode.containerInfo),La(n,cn,t.memoizedState.cache),xs();break;case 27:case 5:rt(n);break;case 4:L(n,n.stateNode.containerInfo);break;case 10:La(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Fa(n),n.flags|=128,null;r=Ss(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?x0(t,n,a):(Fa(n),t=ha(t,n,a),t!==null?t.sibling:null)}Fa(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ss(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return sh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),No(n,Cn.current),r)break;return null;case 22:return n.lanes=0,d0(t,n,a,n.pendingProps);case 24:La(n,cn,t.memoizedState.cache)}return ha(t,n,a)}function E0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return hn=!1,FS(t,n,a);hn=(t.flags&131072)!==0}else hn=!1,xe&&(n.flags&1048576)!==0&&tg(n,Mo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=bs(n.elementType),n.type=t,typeof t=="function")df(t)?(r=ws(t,r),n.tag=1,n=v0(null,n,t,r,a)):(n.tag=0,n=$f(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===j){n.tag=11,n=c0(null,n,t,r,a);break t}else if(u===St){n.tag=14,n=f0(null,n,t,r,a);break t}else if(u===ft){n.tag=10,n.type=t,n=M0(null,n,a);break t}}throw n=st(t)||t,Error(s(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=ws(r,n.pendingProps),v0(t,n,r,u,a);case 3:t:{if(L(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Af(t,n),Do(n,r,null,a);var v=n.memoizedState;if(r=v.cache,La(n,cn,r),r!==f.cache&&yf(n,[cn],a,!0),wo(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=_0(t,n,r,a);break t}else if(r!==u){u=di(Error(s(424)),n),Eo(u),n=_0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=_i(t.firstChild),Sn=n,xe=!0,Na=null,gi=!0,a=dg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(xs(),r===u){n=ha(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return gr(t,n),t===null?(a=Wv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=Rv(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=Wv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return rt(n),t===null&&xe&&(r=n.stateNode=kv(n.type,n.pendingProps,Ye.current),Sn=n,gi=!0,u=Ke,Wa(n.type)?(nd=u,Ke=_i(r.firstChild)):Ke=u),vn(t,n,n.pendingProps.children,a),gr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=r=Ke)&&(r=LM(r,n.type,n.pendingProps,gi),r!==null?(n.stateNode=r,Sn=n,Ke=_i(r.firstChild),gi=!1,u=!0):u=!1),u||Ua(n)),rt(n),u=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,r=f.children,jh(u,f)?r=null:v!==null&&jh(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Of(t,n,CS,null,null,a),Or._currentValue=u),gr(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Ke)&&(a=OM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,Sn=n,Ke=null,t=!0):t=!1),t||Ua(n)),null;case 13:return x0(t,n,a);case 4:return L(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Rs(n,null,r,a):vn(t,n,r,a),n.child;case 11:return c0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,gr(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return M0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ms(n),u=An(u),r=r(u),n.flags|=1,vn(t,n,r,a),n.child;case 14:return f0(t,n,n.type,n.pendingProps,a);case 15:return h0(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return IS(t,n,a);case 22:return d0(t,n,a,n.pendingProps);case 24:return Ms(n),r=An(cn),t===null?(u=Ef(),u===null&&(u=je,f=Sf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},bf(n),La(n,cn,u)):((t.lanes&a)!==0&&(Af(t,n),Do(n,null,null,a),wo()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),La(n,cn,r)):(r=f.cache,La(n,cn,r),r!==u.cache&&yf(n,[cn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:gr(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function da(t){t.flags|=4}function oh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Jv(n,r):Jv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(av())t.flags|=8192;else throw As=Ql,Tf}else t.flags&=-16777217}function T0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$v(n))if(av())t.flags|=8192;else throw As=Ql,Tf}function gu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Cl():536870912,t.lanes|=n,Sr|=n)}function Po(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function HS(t,n,a){var r=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ua(cn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ur(n)?da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(da(n),f!==null?(Qe(n),T0(n,f)):(Qe(n),oh(n,u,null,r,a))):f?f!==t.memoizedState?(da(n),Qe(n),T0(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&da(n),Qe(n),oh(n,u,t,r,a)),null;case 27:if(xt(n),a=Ye.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=kt.current,ur(n)?ng(n):(t=kv(u,r,a),n.stateNode=t,da(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(xt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=kt.current,ur(n))ng(n);else{var v=jo(Ye.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}f[zt]=n,f[Wt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Dn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&da(n)}}return Qe(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&da(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ye.current,ur(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Sn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[zt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Ev(t.nodeValue,a)),t||Ua(n,!0)}else t=jo(t).createTextNode(r),t[zt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=ur(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[zt]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ur(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[zt]=n}else xs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),gu(n,n.updateQueue),Qe(n),null);case 4:return b(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return ua(n.type),Qe(n),null;case 19:if(Uf(n),r=n.memoizedState,r===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Po(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=eu(t),f!==null){for(n.flags|=128,Po(r,!1),t=f.updateQueue,n.updateQueue=t,gu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Qm(a,t),a=a.sibling;return No(n,Cn.current&1|2),xe&&oa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Cu&&(n.flags|=128,u=!0,Po(r,!1),n.lanes=4194304)}else{if(!u)if(t=eu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,gu(n,t),Po(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!xe)return Qe(n),null}else 2*Y()-r.renderingStartTime>Cu&&a!==536870912&&(n.flags|=128,u=!0,Po(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,f=Cn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xe?No(n,f):(a=f,te(Rn,n),te(Cn,a),On===null&&(On=n)),xe&&oa(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ni(n),Df(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&gu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Nt(Ts),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function GS(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(cn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return xt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));xs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Uf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return ua(n.type),null;case 22:case 23:return ni(n),Df(),t!==null&&Nt(Ts),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(cn),null;case 25:return null;default:return null}}function b0(t,n){switch(gf(n),n.tag){case 3:ua(cn),b();break;case 26:case 27:case 5:xt(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Uf(n);break;case 10:ua(n.type);break;case 22:case 23:ni(n),Df(),t!==null&&Nt(Ts);break;case 24:ua(cn)}}function Io(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==u)}}catch(T){He(n,n.return,T)}}function Ga(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var v=r.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,u=n;var P=a,Q=T;try{Q()}catch(lt){He(u,P,lt)}}}r=r.next}while(r!==f)}}catch(lt){He(n,n.return,lt)}}function A0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{mg(n,a)}catch(r){He(t,t.return,r)}}}function R0(t,n,a){a.props=ws(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=aa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Ov(f)),r=u.ref;break;case 7:if(t.stateNode===null){var v=new oi(t);g(t.child,!1,NM,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){He(t,n,T)}}function wn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){He(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(t,n,u)}else a.current=null}function vu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Hv(t.stateNode,n[a])}function C0(t){for(var n=t.return;n!==null&&(uh(n)&&Hv(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Bo(t){for(var n=t.return;n!==null&&(uh(n)&&UM(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function uh(t){return t&&t.tag===7&&t.stateNode!==null}function ch(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){He(t,t.return,u)}}function fh(t,n,a){try{var r=t.stateNode;dM(r,t.type,a,n),r[Wt]=n}catch(u){He(t,t.return,u)}}function w0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||w0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),vu(t,r),Ue=!0;else if(u!==4&&(u===27&&(vu(t,r),r=null,Wa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,r),t=t.sibling;t!==null;)dh(t,n,a,r),t=t.sibling}function _u(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),vu(t,r),Ue=!0;else if(u!==4&&(u===27&&(vu(t,r),r=null,Wa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(_u(t,n,a,r),t=t.sibling;t!==null;)_u(t,n,a,r),t=t.sibling}function D0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Dn(n,r,a),n[zt]=t,n[Wt]=a}catch(f){He(t,t.return,f)}}var xu=!1,ii=null;function N0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xu=!0)}var Gi=null;function U0(){var t=Gi;return Gi=null,t}var Yn=0;function vr(t,n,a,r,u){return Yn=0,L0(t.child,n,a,r,u)}function L0(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var T=Kh(v);r.push(T),T.view&&(f=!0)}else f||Kh(v).view&&(f=!0);xu=!0,Uv(v,Yn===0?n:n+"_"+Yn,a),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||L0(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Vi(t,n){for(;t!==null;)t.tag===5?Lv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function yu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(vr(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=aa(r,a),f=sa(r.default,a.paired?r.share:r.enter);f!=="none"?vr(t,u,f,null,!1)?(yu(t),a.paired||n||br(t,r.onEnter)):Vi(t.child,!1):yu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else yu(t)}function mh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=sa(a.default,a.share);if(f!=="none"&&(vr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,br(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}mh(t)}t=t.sibling}}}function gh(t){if(t.tag===30){var n=t.memoizedProps,a=aa(n,t.stateNode),r=ii!==null?ii.get(a):void 0,u=sa(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(vr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ii.delete(a),br(t,n.onShare)):br(t,n.onExit):Vi(t.child,!1)),ii!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t),t=t.sibling;else ii!==null&&mh(t)}function O0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=aa(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&vr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}function vh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}vh(t)}t=t.sibling}}function Su(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),vh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Su(t),t=t.sibling;else vh(t)}function z0(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&z0(t),t=t.sibling}function _h(t,n,a,r,u,f,v){for(var T=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(f!==null&&Yn<f.length){var Q=f[Yn],lt=Kh(P);(Q.view||lt.view)&&(T=!0);var yt;if(yt=(t.flags&4)===0)if(lt.clip)yt=!0;else{yt=Q.rect;var W=lt.rect;yt=yt.y!==W.y||yt.x!==W.x||yt.height!==W.height||yt.width!==W.width}yt&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Uv(P,Yn===0?a:a+"_"+Yn,u),T&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(P,Yn===0?r:r+"_"+Yn,n.memoizedProps)),Yn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:_h(t,n.child,a,r,u,f,v)&&(T=!0));n=n.sibling}return T}function P0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=aa(a,r),f=sa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Yn=0,u=_h(r,T,u,u,f,v,!1),(t.flags&4)!==0&&u&&br(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}var Mn=!1,Be=!1,Xi=!1,xh=!1,I0=typeof WeakSet=="function"?WeakSet:Set,En=null,ki=!1,Fo=!1,Mu=!1,yh=!1;function VS(t,n,a){if(t=t.containerInfo,qh=zr,t=Gm(t),rf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var T=0,P=-1,Q=-1,lt=0,yt=0,W=t,it=null;e:for(;;){for(var It;W!==r||f!==0&&W.nodeType!==3||(P=T+f),W!==v||u!==0&&W.nodeType!==3||(Q=T+u),W.nodeType===3&&(T+=W.nodeValue.length),(It=W.firstChild)!==null;)it=W,W=It;for(;;){if(W===t)break e;if(it===r&&++lt===f&&(P=T),it===v&&++yt===u&&(Q=T),(It=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=It}r=P===-1||Q===-1?null:{start:P,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yh={focusedElem:t,selectionRange:r},zr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&gh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&N0(t),Eu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&gh(r),Eu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&N0(t),Eu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(a&&O0(t),Eu(a))}}ii=null}function Eu(t){for(;En!==null;){var n=En,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=ws(n.type,u);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){He(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)$h(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$h(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=aa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=sa(u.default,u.update),u!=="none"&&vr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function B0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&Io(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){He(a,a.return,v)}else{var u=ws(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){He(a,a.return,v)}}r&64&&A0(a),r&512&&Hi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{mg(t,n)}catch(v){He(a,a.return,v)}}break;case 27:n===null&&r&4&&D0(a);case 26:case 5:qi(t,a),n===null&&r&4&&ch(a),r&512&&Hi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&V0(t,a);break;case 13:qi(t,a),r&4&&X0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=tM.bind(null,a),zM(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var f=n!==null&&n.memoizedState!==null||Be;n=Mn,u=Be,Mn=r,(Be=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ai(t,a,r)):qi(t,a),Mn=n,Be=u}break;case 30:qi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:qi(t,a)}}function Sh(t,n){for(t=t.child;t!==null;)F0(t,n),t=t.sibling}function F0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(P){He(t,t.return,P)}Mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(P){He(t,t.return,P)}break;case 18:try{var T=t.stateNode;n?Nv(T,!0):Nv(t.stateNode,!1)}catch(P){He(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&Sh(t,n);break;default:Sh(t,n)}}function Mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:F0(a,r);break t;case 22:a.memoizedState===null&&Mh(a,r);break t;default:Mh(a,r)}}t=t.sibling}}function H0(t){var n=t.alternate;n!==null&&(t.alternate=null,H0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ie(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,jn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)G0(t,n,a),a=a.sibling}function G0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Be||wn(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||wn(a,n),Bo(a);var r=tn,u=jn;Wa(a.type)&&(tn=a.stateNode,jn=!1),Ti(t,n,a),qv(a.stateNode,a.type,a.memoizedProps),tn=r,jn=u;break;case 5:Be||wn(a,n),Bo(a);case 6:if(a.tag===6&&Bo(a),r=tn,u=jn,tn=null,Ti(t,n,a),tn=r,jn=u,tn!==null)if(jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ue=!0}catch(f){He(a,n,f)}else try{tn.removeChild(a.stateNode),Ue=!0}catch(f){He(a,n,f)}break;case 18:tn!==null&&(jn?(t=tn,Dv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Pr(t)):Dv(tn,a.stateNode));break;case 4:r=tn,u=jn,tn=a.stateNode.containerInfo,jn=!0,Ti(t,n,a),tn=r,jn=u;break;case 0:case 11:case 14:case 15:Ga(2,a,n),Be||Ga(4,a,n),Ti(t,n,a);break;case 1:Be||(wn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&R0(a,n,r)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,Ti(t,n,a),Be=r;break;case 30:wn(a,n),Ti(t,n,a);break;case 7:Be||wn(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function V0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Pr(t)}catch(a){He(n,n.return,a)}}}function X0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Pr(t)}catch(a){He(n,n.return,a)}}function XS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new I0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new I0),n;default:throw Error(s(435,t.tag))}}function Tu(t,n){var a=XS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=eM.bind(null,t,r);r.then(u,u)}})}function Gn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],v=t,T=n,P=T;t:for(;P!==null;){switch(P.tag){case 27:if(Wa(P.type)){tn=P.stateNode,jn=!1;break t}break;case 5:tn=P.stateNode,jn=!1;break t;case 3:case 4:tn=P.stateNode.containerInfo,jn=!0;break t}P=P.return}if(tn===null)throw Error(s(160));G0(v,T,f),tn=null,jn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)k0(n,t,a),n=n.sibling}var bi=null;function k0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}Gn(n,t,a),Vn(t),u&4&&(Ga(3,t,t.return),Io(3,t),Ga(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),u&512&&(Be||r===null||wn(r,r.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=bi,Gn(n,t,a),Vn(t),u&512&&(Be||r===null||wn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=Rv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Oe]||r[zt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Dn(r,n,a),r[zt]=t,Ne(r),n=r;break t;case"link":if(f=Qv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=u.createElement(n),Dn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Qv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=u.createElement(n),Dn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[zt]=t,Ne(r),n=r}t.stateNode=n}else Mn||rd(f,t.type,t.stateNode);else t.stateNode=Kv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):u.count--,a===null?Mn||rd(f,t.type,t.stateNode):Kv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),u&512&&(Be||r===null||wn(r,r.return)),r!==null&&u&4&&fh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Xi,Xi=!1,Gn(n,t,a),Xi=f,Vn(t),u&512&&(Be||r===null||wn(r,r.return)),t.flags&32){n=t.stateNode;try{$s(n,""),Ue=!0}catch(lt){He(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(xh=!0);break;case 6:if(Gn(n,t,a),Vn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(lt){He(t,t.return,lt)}}break;case 3:if(Ue=!1,Fu=null,f=bi,bi=Wo(n.containerInfo),Gn(n,t,a),bi=f,Vn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Pr(n.containerInfo)}catch(lt){He(t,t.return,lt)}xh&&(xh=!1,q0(t)),Ue=!1;break;case 4:u=Xi,Xi=Mn,r=fm(),f=bi,bi=Wo(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),bi=f,Ue&&Fo&&(Mu=!0),Ue=r,Xi=u;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Ru=Y()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tu(t,n)));break;case 22:f=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var T=Mn,P=Be,Q=Xi;Mn=T||f,Xi=Q||f,Be=P||v,Gn(n,t,a),Be=P,Xi=Q,Mn=T,Vn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Mn||Be||(n=v||Be,a=Mn,r=Be,Mn=f||Mn,Be=n,Va(t,2),Mn=a,Be=r),!f&&Xi||Sh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Tu(t,a))));break;case 19:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tu(t,n)));break;case 30:u&512&&(Be||r===null||wn(r,r.return)),u=fm(),f=Fo,v=(a&335544064)===a,T=t.memoizedProps,Fo=v&&sa(T.default,T.update)!=="none",Gn(n,t,a),Vn(t),v&&r!==null&&Ue&&(t.flags|=4),Fo=f,Ue=u;break;case 21:break;case 7:u&512&&(Be||r===null||wn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(w0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(uh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(lh(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,P=hh(t);_u(t,P,T,v);break;case 5:var Q=a.stateNode;a.flags&32&&($s(Q,""),a.flags&=-33);var lt=hh(t);_u(t,lt,Q,v);break;case 3:case 4:var yt=a.stateNode.containerInfo,W=hh(t);dh(t,W,yt,v);break;default:throw Error(s(161))}}catch(it){He(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function q0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;q0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,zr=!0,n.reset(),zr=!1),t=t.sibling}}function _r(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Y0(n,t),n=n.sibling;else P0(n)}function Y0(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(yh=ki=!1,U0(),_r(n,t),!ki&&!Mu){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Lv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yh=!0}Gi=null;break;case 5:_r(n,t);break;case 4:r=ki,ki=!1,_r(n,t),ki&&(Mu=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):_r(n,t));break;case 30:r=ki,u=U0(),ki=!1,_r(n,t),ki&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=aa(f,v),v=aa(a.memoizedProps,v);var T=sa(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Yn=0,n=_h(t,a,n,v,T,f,!0),Yn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(br(t,t.memoizedProps.onUpdate),Gi=u):u!==null&&(u.push.apply(u,Gi),Gi=u),ki=(t.flags&32)!==0?!0:r;break;default:_r(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)B0(t,n.alternate,n),n=n.sibling}function Va(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ga(4,a,a.return),Va(a,r);break;case 1:wn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&R0(a,a.return,u),Va(a,r);break;case 27:(r&2)!==0&&qv(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||Bo(a),Va(a,r);break;case 6:Bo(a);break;case 26:wn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Be||u.parentNode.removeChild(u),Va(a,r);break;case 22:a.memoizedState===null&&Va(a,r);break;case 30:wn(a,a.return),Va(a,r);break;case 7:wn(a,a.return);default:Va(a,r)}t=t.sibling}}function Ai(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,v=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ai(u,f,a),Io(4,f);break;case 1:if(Ai(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){He(r,r.return,lt)}if(r=f,u=r.updateQueue,u!==null){var P=r.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)pg(Q[u],P)}catch(lt){He(r,r.return,lt)}}T&&v&64&&A0(f),Hi(f,f.return);break;case 27:(a&2)!==0&&D0(f);case 5:f.tag!==5&&f.tag!==27||C0(f),Ai(u,f,a),T&&r===null&&v&4&&ch(f),Hi(f,f.return);break;case 6:C0(f);break;case 26:P=f.stateNode,f.memoizedState!==null||P===null||Mn||rd(Wo(P.ownerDocument),f.type,P),Ai(u,f,a),T&&r===null&&v&4&&ch(f),Hi(f,f.return);break;case 12:Ai(u,f,a);break;case 31:Ai(u,f,a),T&&v&4&&V0(u,f);break;case 13:Ai(u,f,a),T&&v&4&&X0(u,f);break;case 22:f.memoizedState===null&&Ai(u,f,a),Hi(f,f.return);break;case 30:Ai(u,f,a),Hi(f,f.return);break;case 7:Hi(f,f.return);default:Ai(u,f,a)}n=n.sibling}}function Eh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&To(a))}function Th(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&To(t))}function vi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)j0(t,n,a,r),n=n.sibling;else u&&z0(n)}function j0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Su(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,r),f&2048&&Io(9,n);break;case 1:vi(t,n,a,r);break;case 3:vi(t,n,a,r),u&&yh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&To(f)));break;case 12:if(f&2048){vi(t,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,T=v.id,P=v.onPostCommit;typeof P=="function"&&P(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Q){He(n,n.return,Q)}}else vi(t,n,a,r);break;case 31:vi(t,n,a,r);break;case 13:vi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&Su(T),v._visibility&2?vi(t,n,a,r):Ho(t,n)):(u&&T!==null&&T.memoizedState!==null&&Su(n),v._visibility&2?vi(t,n,a,r):(v._visibility|=2,xr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Eh(T,n);break;case 24:vi(t,n,a,r),f&2048&&Th(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Vi(f.child,!0),Vi(n.child,!0))),vi(t,n,a,r);break;default:vi(t,n,a,r)}}function xr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,T=a,P=r,Q=v.flags;switch(v.tag){case 0:case 11:case 15:xr(f,v,T,P,u),Io(8,v);break;case 23:break;case 22:var lt=v.stateNode;v.memoizedState!==null?lt._visibility&2?xr(f,v,T,P,u):Ho(f,v):(lt._visibility|=2,xr(f,v,T,P,u)),u&&Q&2048&&Eh(v.alternate,v);break;case 24:xr(f,v,T,P,u),u&&Q&2048&&Th(v.alternate,v);break;default:xr(f,v,T,P,u)}n=n.sibling}}function Ho(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Ho(a,r),u&2048&&Eh(r.alternate,r);break;case 24:Ho(a,r),u&2048&&Th(r.alternate,r);break;default:Ho(a,r)}n=n.sibling}}var Ds=8192;function Ns(t,n,a){if(t.subtreeFlags&Ds)for(t=t.child;t!==null;)W0(t,n,a),t=t.sibling}function W0(t,n,a){switch(t.tag){case 26:Ns(t,n,a),t.flags&Ds&&(t.memoizedState!==null?ZM(a,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&e_(a,t)));break;case 5:Ns(t,n,a),t.flags&Ds&&(t=t.stateNode,(n&335544128)===n&&e_(a,t));break;case 3:case 4:var r=bi;bi=Wo(t.stateNode.containerInfo),Ns(t,n,a),bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ds,Ds=16777216,Ns(t,n,a),Ds=r):Ns(t,n,a));break;case 30:if((t.flags&Ds)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(r,u)}Ns(t,n,a);break;default:Ns(t,n,a)}}function Z0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Go(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,Q0(r,t)}Z0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)K0(t),t=t.sibling}function K0(t){switch(t.tag){case 0:case 11:case 15:Go(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:Go(t);break;case 12:Go(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bu(t)):Go(t);break;default:Go(t)}}function bu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,Q0(r,t)}Z0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ga(8,n,n.return),bu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bu(n));break;default:bu(n)}t=t.sibling}}function Q0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Ga(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,En=r;else t:for(a=t;En!==null;){r=En;var u=r.sibling,f=r.return;if(H0(r),r===a){En=null;break t}if(u!==null){u.return=f,En=u;break t}En=f}}}var kS={getCacheForType:function(t){var n=An(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(cn).controller.signal}},qS=typeof WeakMap=="function"?WeakMap:Map,Pe=0,je=null,Te=null,Re=0,Fe=0,ai=null,Xa=!1,yr=!1,bh=!1,pa=0,on=0,ka=0,Us=0,Au=0,si=0,Sr=0,Vo=null,Wn=null,Ah=!1,Ru=0,J0=0,Cu=1/0,wu=null,qa=null,nn=0,Ri=null,Ls=null,Yi=0,Rh=0,Ch=null,$0=null,Mr=null,Er=null,Tr=null,Xo=0,Du=null;function ri(){return(Pe&2)!==0&&Re!==0?Re&-Re:ht.T!==null?Bh():wt()}function tv(){if(si===0)if((Re&536870912)===0||xe){var t=ea;ea<<=1,(ea&3932160)===0&&(ea=262144),si=t}else si=536870912;return t=Rn.current,t!==null&&(t.flags|=32),si}function br(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Ov(aa(t.memoizedProps,a))),Er===null&&(Er=[]),Er.push(n.bind(null,r))}}function Zn(t,n,a){(t===je&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Ar(t,0),Ya(t,Re,si,!1)),ps(t,a),((Pe&2)===0||t!==je)&&(t===je&&((Pe&2)===0&&(Us|=a),on===4&&Ya(t,Re,si,!1)),ji(t))}function ev(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Aa(t,n),u=r?WS(t,n):Dh(t,n,!0),f=r;do{if(u===0){yr&&!r&&Ya(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!YS(a)){u=Dh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var T=t;u=Vo;var P=T.current.memoizedState.isDehydrated;if(P&&(Ar(T,v).flags|=256),v=Dh(T,v,!1),v!==2&&v!==6){if(bh&&!P){T.errorRecoveryDisabledLanes|=f,Us|=f,u=4;break t}f=Wn,Wn=u,f!==null&&(Wn===null?Wn=f:Wn.push.apply(Wn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Ar(t,0),Ya(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ya(r,n,si,!Xa);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Ru+300-Y(),10<u)){if(Ya(r,n,si,!Xa),ds(r,0,!0)!==0)break t;Yi=n,r.timeoutHandle=Zh(nv.bind(null,r,a,Wn,wu,Ah,n,si,Us,Sr,Xa,f,"Throttled",-0,0),u);break t}nv(r,a,Wn,wu,Ah,n,si,Us,Sr,Xa,f,null,-0,0)}}break}while(!0);ji(t)}function nv(t,n,a,r,u,f,v,T,P,Q,lt,yt,W,it){t.timeoutHandle=-1;var It=n.subtreeFlags,Zt=(f&335544064)===f;if(yt=null,(Zt||It&8192||(It&16785408)===16785408)&&(yt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ii=null,W0(n,f,yt),Zt&&(It=yt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(It.count++,It.waitingForViewTransition=!0,It=Qo.bind(It),Zt.finished.then(It,It))),It=(f&62914560)===f?Ru-Y():(f&4194048)===f?J0-Y():0,It=KM(yt,It),It!==null)){Yi=f,t.cancelPendingCommit=It(cv.bind(null,t,n,f,a,r,u,v,T,P,Q,lt,yt,null,W,it)),Ya(t,f,v,!Q);return}cv(t,n,f,a,r,u,v,T,P,Q,lt,yt)}function YS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ei(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ya(t,n,a,r){n=Rl(t,n),n&=~Au,n&=~Us,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Un(u),v=1<<f;r[f]=-1,u&=~v}a!==0&&C(t,a,n)}function Nu(){return(Pe&6)===0?(ko(0),!1):!0}function wh(){if(Te!==null){if(Fe===0)var t=Te.return;else t=Te,la=ys=null,If(t),hr=null,Ro=0,t=Te;for(;t!==null;)b0(t.alternate,t),t=t.return;Te=null}}function Ar(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,gM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,wh(),je=t,Te=a=ra(t.current,null),Re=n,Fe=0,ai=null,Xa=!1,yr=Aa(t,n),bh=!1,Sr=si=Au=Us=ka=on=0,Wn=Vo=null,Ah=!1,pa=Rl(t,n),Fl(),a}function iv(t,n){de=null,ht.H=cu,n===fr||n===Kl?(n=cg(),Fe=3):n===Tf?(n=cg(),Fe=4):Fe=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Te===null&&(on=1,fu(t,di(n,t.current)))}function av(){var t=Rn.current;return t===null?!0:(Re&4194048)===Re?On===null:(Re&62914560)===Re||(Re&536870912)!==0?t===On:!1}function sv(){var t=ht.H;return ht.H=cu,t===null?cu:t}function rv(){var t=ht.A;return ht.A=kS,t}function Uu(){on=4,Xa||(Re&4194048)!==Re&&Rn.current!==null||(yr=!0),(ka&134217727)===0&&(Us&134217727)===0||je===null||Ya(je,Re,si,!1)}function Dh(t,n,a){var r=Pe;Pe|=2;var u=sv(),f=rv();(je!==t||Re!==n)&&(wu=null,Ar(t,n)),n=!1;var v=on;t:do try{if(Fe!==0&&Te!==null){var T=Te,P=ai;switch(Fe){case 8:wh(),v=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var Q=Fe;if(Fe=0,ai=null,Rr(t,T,P,Q),a&&yr){v=0;break t}break;default:Q=Fe,Fe=0,ai=null,Rr(t,T,P,Q)}}jS(),v=on;break}catch(lt){iv(t,lt)}while(!0);return n&&t.shellSuspendCounter++,la=ys=null,Pe=r,ht.H=u,ht.A=f,Te===null&&(je=null,Re=0,Fl()),v}function jS(){for(;Te!==null;)ov(Te)}function WS(t,n){var a=Pe;Pe|=2;var r=sv(),u=rv();je!==t||Re!==n?(wu=null,Cu=Y()+500,Ar(t,n)):yr=Aa(t,n);t:do try{if(Fe!==0&&Te!==null){n=Te;var f=ai;e:switch(Fe){case 1:Fe=0,ai=null,Rr(t,n,f,1);break;case 2:case 9:if(lg(f)){Fe=0,ai=null,lv(n);break}n=function(){Fe!==2&&Fe!==9||je!==t||(Fe=7),ji(t)},f.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:lg(f)?(Fe=0,ai=null,lv(n)):(Fe=0,ai=null,Rr(t,n,f,7));break;case 5:var v=null;switch(Te.tag){case 26:v=Te.memoizedState;case 5:case 27:var T=Te;if(v?$v(v):T.stateNode.complete){Fe=0,ai=null;var P=T.sibling;if(P!==null)Te=P;else{var Q=T.return;Q!==null?(Te=Q,Lu(Q)):Te=null}break e}}Fe=0,ai=null,Rr(t,n,f,5);break;case 6:Fe=0,ai=null,Rr(t,n,f,6);break;case 8:wh(),on=6;break t;default:throw Error(s(462))}}ZS();break}catch(lt){iv(t,lt)}while(!0);return la=ys=null,ht.H=r,ht.A=u,Pe=a,Te!==null?0:(je=null,Re=0,Fl(),on)}function ZS(){for(;Te!==null&&!Ft();)ov(Te)}function ov(t){var n=E0(t.alternate,t,pa);t.memoizedProps=t.pendingProps,n===null?Lu(t):Te=n}function lv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=g0(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=g0(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:If(n);var r=n;r===Sn&&(xe?(ql(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(ql(r),xe=!0));default:b0(a,n),n=Te=Qm(n,pa),n=E0(a,n,pa)}t.memoizedProps=t.pendingProps,n===null?Lu(t):Te=n}function Rr(t,n,a,r){la=ys=null,If(n),hr=null,Ro=0;var u=n.return;try{if(PS(t,u,n,a,Re)){on=1,fu(t,di(a,t.current)),Te=null;return}}catch(f){if(u!==null)throw Te=u,f;on=1,fu(t,di(a,t.current)),Te=null;return}n.flags&32768?(xe||r===1?t=!0:yr||(Re&536870912)!==0?t=!1:(Xa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Rn.current,r!==null&&r.tag===13&&(r.flags|=16384))),uv(n,t)):Lu(n)}function Lu(t){var n=t;do{if((n.flags&32768)!==0){uv(n,Xa);return}t=n.return;var a=HS(n.alternate,n,pa);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);on===0&&(on=5)}function uv(t,n){do{var a=GS(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);on=6,Te=null}function cv(t,n,a,r,u,f,v,T,P,Q,lt,yt){t.cancelPendingCommit=null;do Ou();while(nn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(Te=je=null,Re=0),Ls=n,Ri=t,Yi=a,Ch=u,$0=r,KS(t,n,a,v,T,P,yt)}}function KS(t,n,a,r,u,f,v){var T=n.lanes|n.childLanes;if(Rh=T,T|=ff,Gc(t,a,T,r,u,f),Er=null,(a&335544064)===a?(Tr=TS(t),r=10262):(Tr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,nM(Rt,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),xu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=ht.T,ht.T=null,u=Tt.p,Tt.p=2,f=Pe,Pe|=4;try{VS(t,n,a)}finally{Pe=f,Tt.p=u,ht.T=r}}nn=1,xu?Mr=MM(v,t.containerInfo,Tr,Nh,Uh,JS,Lh,Oh,QS):(Nh(),Uh(),Lh())}function QS(t){if(nn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function JS(){nn===3&&(nn=0,Y0(Ls,Ri),nn=4)}function Nh(){if(nn===1){nn=0;var t=Ri,n=Ls,a=Yi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=ht.T,ht.T=null;var u=Tt.p;Tt.p=2;var f=Pe;Pe|=4;try{Fo=Mu=!1,k0(n,t,a),a=Yh;var v=Gm(t.containerInfo),T=a.focusedElem,P=a.selectionRange;if(v!==T&&T&&T.ownerDocument&&Hm(T.ownerDocument.documentElement,T)){if(P!==null&&rf(T)){var Q=P.start,lt=P.end;if(lt===void 0&&(lt=Q),"selectionStart"in T)T.selectionStart=Q,T.selectionEnd=Math.min(lt,T.value.length);else{var yt=T.ownerDocument||document,W=yt&&yt.defaultView||window;if(W.getSelection){var it=W.getSelection(),It=T.textContent.length,Zt=Math.min(P.start,It),pe=P.end===void 0?Zt:Math.min(P.end,It);!it.extend&&Zt>pe&&(v=pe,pe=Zt,Zt=v);var K=Fm(T,Zt),k=Fm(T,pe);if(K&&k&&(it.rangeCount!==1||it.anchorNode!==K.node||it.anchorOffset!==K.offset||it.focusNode!==k.node||it.focusOffset!==k.offset)){var nt=yt.createRange();nt.setStart(K.node,K.offset),it.removeAllRanges(),Zt>pe?(it.addRange(nt),it.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),it.addRange(nt))}}}}for(yt=[],it=T;it=it.parentNode;)it.nodeType===1&&yt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<yt.length;T++){var _t=yt[T];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}zr=!!qh,Yh=qh=null}finally{Pe=f,Tt.p=u,ht.T=r}}t.current=n,nn=2}}function Uh(){if(nn===2){nn=0;var t=Ri,n=Ls,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ht.T,ht.T=null;var r=Tt.p;Tt.p=2;var u=Pe;Pe|=4;try{B0(t,n.alternate,n)}finally{Pe=u,Tt.p=r,ht.T=a}}nn=3}}function Lh(){if(nn===4||nn===3){nn=0;var t=Mr;Mr=null,he();var n=Ri,a=Ls,r=Yi,u=$0,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?nn=5:(nn=0,Ls=Ri=null,fv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(qa=null),$(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=ht.T,f=Tt.p,Tt.p=2,ht.T=null;try{for(var v=n.onRecoverableError,T=0;T<u.length;T++){var P=u[T];v(P.value,{componentStack:P.stack})}}finally{ht.T=a,Tt.p=f}}if(u=Er,v=Tr,Tr=null,u!==null&&(Er=null,v===null&&(v=[]),t!==null))for(P=0;P<u.length;P++)a=(0,u[P])(v),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&Ou(),ji(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Du?Xo++:(Xo=0,Du=n):(Xo=0,Du=null),ko(0)}}function fv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,To(n)))}function Ou(){return Mr!==null&&(Mr.skipTransition(),Mr=null),Nh(),Uh(),Lh(),Oh()}function Oh(){if(nn!==5)return!1;var t=Ri,n=Rh;Rh=0;var a=$(Yi),r=ht.T,u=Tt.p;try{Tt.p=32>a?32:a,ht.T=null,a=Ch,Ch=null;var f=Ri,v=Yi;if(nn=0,Ls=Ri=null,Yi=0,(Pe&6)!==0)throw Error(s(331));var T=Pe;if(Pe|=4,K0(f.current),j0(f,f.current,v,a),Pe=T,ko(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{Tt.p=u,ht.T=r,fv(t,n)}}function hv(t,n,a){n=di(a,n),n=Qf(t.stateNode,n,2),t=Ia(t,n,2),t!==null&&(ps(t,2),ji(t))}function He(t,n,a){if(t.tag===3)hv(t,t,a);else for(;n!==null;){if(n.tag===3){hv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qa===null||!qa.has(r))){t=di(a,t),a=l0(2),r=Ia(n,a,2),r!==null&&(u0(a,r,n,t),ps(r,2),ji(r));break}}n=n.return}}function zh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new qS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(bh=!0,u.add(a),t=$S.bind(null,t,n,a),n.then(t,t))}function $S(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(Re&a)===a&&((on===4||on===3&&(Re&62914560)===Re&&300>Y()-Ru)&&(Pe&2)===0?Ar(t,0):Au|=a,Sr===Re&&(Sr=0)),ji(t)}function dv(t,n){n===0&&(n=Cl()),t=vs(t,n),t!==null&&(ps(t,n),ji(t))}function tM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),dv(t,a)}function eM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),dv(t,a)}function nM(t,n){return re(t,n)}var Cr=null,wr=null,Ph=!1,zu=!1,Ih=!1,ja=0;function ji(t){t!==wr&&t.next===null&&(wr===null?Cr=wr=t:wr=wr.next=t),zu=!0,Ph||(Ph=!0,aM())}function ko(t,n){if(!Ih&&zu){Ih=!0;do for(var a=!1,r=Cr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var v=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-Un(42|t)+1)-1,f&=u&~(v&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,vv(r,f))}else f=Re,f=ds(r,r===je?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Aa(r,f)||(a=!0,vv(r,f));r=r.next}while(a);Ih=!1}}function iM(){pv()}function pv(){zu=Ph=!1;var t=0;ja!==0&&mM()&&(t=ja);for(var n=Y(),a=null,r=Cr;r!==null;){var u=r.next,f=mv(r,n);f===0?(r.next=null,a===null?Cr=u:a.next=u,u===null&&(wr=a)):(a=r,(t!==0||(f&3)!==0)&&(zu=!0)),r=u}nn!==0&&nn!==5||ko(t),ja!==0&&(ja=0)}function mv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-Un(f),T=1<<v,P=u[v];P===-1?((T&a)===0||(T&r)!==0)&&(u[v]=Hc(T,n)):P<=n&&(t.expiredLanes|=T),f&=~T}if(n=je,a=Re,a=ds(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Jt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Aa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Jt(r),$(a)){case 2:case 8:a=Yt;break;case 32:a=Rt;break;case 268435456:a=Kt;break;default:a=Rt}return r=gv.bind(null,t),a=re(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Jt(r),t.callbackPriority=2,t.callbackNode=null,2}function gv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ou()&&t.callbackNode!==a)return null;var r=Re;return r=ds(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(ev(t,r,n),mv(t,Y()),t.callbackNode!=null&&t.callbackNode===a?gv.bind(null,t):null)}function vv(t,n){if(Ou())return null;ev(t,n,!0)}function aM(){vM(function(){(Pe&6)!==0?re(Pt,iM):pv()})}function Bh(){if(ja===0){var t=Es;t===0&&(t=fs,fs<<=1,(fs&261888)===0&&(fs=256)),ja=t}return ja}function _v(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Nl(t)}function sM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=_v((u[Wt]||null).action),v=r.submitter;v&&(n=(n=v[Wt]||null)?_v(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var T=new zl("action","action",null,r,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var P=new FormData(u,v);Yf(a,{pending:!0,data:P,method:u.method,action:f},null,P)}}else typeof f=="function"&&(T.preventDefault(),P=new FormData(u,v),Yf(a,{pending:!0,data:P,method:u.method,action:f},f,P))},currentTarget:u}]})}}for(var Fh=0;Fh<cf.length;Fh++){var Hh=cf[Fh],rM=Hh.toLowerCase(),oM=Hh[0].toUpperCase()+Hh.slice(1);Ei(rM,"on"+oM)}Ei(km,"onAnimationEnd"),Ei(qm,"onAnimationIteration"),Ei(Ym,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(gS,"onTransitionRun"),Ei(vS,"onTransitionStart"),Ei(_S,"onTransitionCancel"),Ei(jm,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function xv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var T=r[v],P=T.instance,Q=T.currentTarget;if(T=T.listener,P!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=Q;try{f(u)}catch(lt){Bl(lt)}u.currentTarget=null,f=P}else for(v=0;v<r.length;v++){if(T=r[v],P=T.instance,Q=T.currentTarget,T=T.listener,P!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=Q;try{f(u)}catch(lt){Bl(lt)}u.currentTarget=null,f=P}}}}function be(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var r=t+"__bubble";a.has(r)||(yv(n,t,2,!1),a.add(r))}function Gh(t,n,a){var r=0;n&&(r|=4),yv(a,t,r,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Pu]){t[Pu]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(lM.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Gh("selectionchange",!1,n))}}function yv(t,n,a,r){switch(u_(n)){case 2:var u=tE;break;case 8:u=eE;break;default:u=ld}a=u.bind(null,n,a,t),u=void 0,!Zc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Xh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var T=r.stateNode.containerInfo;if(T===u)break;if(v===4)for(v=r.return;v!==null;){var P=v.tag;if((P===3||P===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;T!==null;){if(v=ze(T),v===null)return;if(P=v.tag,P===5||P===6||P===26||P===27){r=f=v;continue t}T=T.parentNode}}r=r.return}ym(function(){var Q=f,lt=jc(a),yt=[];t:{var W=Wm.get(t);if(W!==void 0){var it=zl,It=t;switch(t){case"keypress":if(Ll(a)===0)break t;case"keydown":case"keyup":it=Yy;break;case"focusin":It="focus",it=$c;break;case"focusout":It="blur",it=$c;break;case"beforeblur":case"afterblur":it=$c;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Oy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Qy;break;case km:case qm:case Ym:it=Iy;break;case jm:it=$y;break;case"scroll":case"scrollend":it=Uy;break;case"wheel":it=eS;break;case"copy":case"cut":case"paste":it=Fy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=bm;break;case"submit":it=Zy;break;case"toggle":case"beforetoggle":it=iS}var Zt=(n&4)!==0,pe=!Zt&&(t==="scroll"||t==="scrollend"),K=Zt?W!==null?W+"Capture":null:W;Zt=[];for(var k=Q,nt;k!==null;){var _t=k;if(nt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||nt===null||K===null||(_t=ho(k,K),_t!=null&&Zt.push(Yo(k,_t,nt))),pe)break;k=k.return}0<Zt.length&&(W=new it(W,It,null,a,lt),yt.push({event:W,listeners:Zt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==Yc&&(It=a.relatedTarget||a.fromElement)&&(ze(It)||It[ae]))break t;(W||it)&&(It=lt.window===lt?lt:(it=lt.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=Q,it=it?ze(it):null,it!==null&&(pe=c(it),Zt=it.tag,it!==pe||Zt!==5&&Zt!==27&&Zt!==6)&&(it=null)):(W=null,it=Q),W!==it&&(Zt=Em,_t="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=bm,_t="onPointerLeave",K="onPointerEnter",k="pointer"),pe=W==null?It:gn(W),nt=it==null?It:gn(it),It=new Zt(_t,k+"leave",W,a,lt),It.target=pe,It.relatedTarget=nt,_t=null,ze(lt)===Q&&(Zt=new Zt(K,k+"enter",it,a,lt),Zt.target=nt,Zt.relatedTarget=pe,_t=Zt),pe=_t,Zt=W&&it?B(W,it,uM):null,W!==null&&Sv(yt,It,W,Zt,!1),it!==null&&pe!==null&&Sv(yt,pe,it,Zt,!0)))}t:{if(W=Q?gn(Q):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var qt=Lm;else if(Nm(W))if(Om)qt=dS;else{qt=fS;var Ce=cS}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&qc(Q.elementType)&&(qt=Lm):qt=hS;if(qt&&(qt=qt(t,Q))){Um(yt,qt,a,lt);break t}Ce&&Ce(t,W,Q)}switch(Ce=Q?gn(Q):window,t){case"focusin":(Nm(Ce)||Ce.contentEditable==="true")&&(ir=Ce,of=Q,So=null);break;case"focusout":So=of=ir=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Vm(yt,a,lt);break;case"selectionchange":if(mS)break;case"keydown":case"keyup":Vm(yt,a,lt)}var ee;if(ef)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else nr?wm(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(Am&&a.locale!=="ko"&&(nr||le!=="onCompositionStart"?le==="onCompositionEnd"&&nr&&(ee=Sm()):(Ca=lt,Kc="value"in Ca?Ca.value:Ca.textContent,nr=!0)),Ce=Iu(Q,le),0<Ce.length&&(le=new Tm(le,t,null,a,lt),yt.push({event:le,listeners:Ce}),ee?le.data=ee:(ee=Dm(a),ee!==null&&(le.data=ee)))),(ee=sS?rS(t,a):oS(t,a))&&(le=Iu(Q,"onBeforeInput"),0<le.length&&(Ce=new Tm("onBeforeInput","beforeinput",null,a,lt),yt.push({event:Ce,listeners:le}),Ce.data=ee)),sM(yt,t,Q,a,lt)}xv(yt,n)})}function Yo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Iu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=ho(t,a),u!=null&&r.unshift(Yo(t,u,f)),u=ho(t,n),u!=null&&r.push(Yo(t,u,f))),t.tag===3)return r;t=t.return}return[]}function uM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Sv(t,n,a,r,u){for(var f=n._reactName,v=[];a!==null&&a!==r;){var T=a,P=T.alternate,Q=T.stateNode;if(T=T.tag,P!==null&&P===r)break;T!==5&&T!==26&&T!==27||Q===null||(P=Q,u?(Q=ho(a,f),Q!=null&&v.unshift(Yo(a,Q,P))):u||(Q=ho(a,f),Q!=null&&v.push(Yo(a,Q,P)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var cM=/\r\n?/g,fM=/\u0000|\uFFFD/g;function Mv(t){return(typeof t=="string"?t:""+t).replace(cM,`
`).replace(fM,"")}function Ev(t,n){return n=Mv(n),Mv(t)===n}function Ge(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||$s(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&$s(t,""+r);else return;break;case"className":Dl(t,"class",r);break;case"tabIndex":Dl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,a,r);break;case"style":_m(t,r,f);return;case"data":if(n!=="object"){Dl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Nl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Nl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),wl(t,"popover",r);break;case"xlinkActuate":na(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":na(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":na(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":na(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":na(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":na(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":na(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":na(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":na(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":wl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Dy.get(a)||a,wl(t,a,r);else return}Ue=!0}function kh(t,n,a,r,u,f){switch(a){case"style":_m(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")$s(t,r);else if(typeof r=="number"||typeof r=="bigint")$s(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):wl(t,a,r)}return}Ue=!0}function Dn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,v,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var T=f=v=u=null,P=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":v=lt;break;case"checked":P=lt;break;case"defaultChecked":Q=lt;break;case"value":f=lt;break;case"defaultValue":T=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,lt,a,null)}}pm(t,f,T,P,Q,v,u,!1);return;case"select":be("invalid",t),r=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":v=T;break;case"multiple":r=T;default:Ge(t,n,u,T,a,null)}n=f,a=v,t.multiple=!!r,n!=null?Js(t,!!r,n,!1):a!=null&&Js(t,!!r,a,!0);return;case"textarea":be("invalid",t),f=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(T=a[v],T!=null))switch(v){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ge(t,n,v,T,a,null)}gm(t,r,u,f);return;case"option":for(P in a)a.hasOwnProperty(P)&&(r=a[P],r!=null)&&(P==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ge(t,n,P,r,a,null));return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)be(qo[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,Q,r,a,null)}return;default:if(qc(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&kh(t,n,lt,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Ge(t,n,T,r,a,null))}var hM={};function dM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,T=null,P=null,Q=null,lt=null;for(it in a){var yt=a[it];if(a.hasOwnProperty(it)&&yt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":P=yt;default:r.hasOwnProperty(it)||Ge(t,n,it,null,r,yt)}}for(var W in r){var it=r[W];if(yt=a[W],r.hasOwnProperty(W)&&(it!=null||yt!=null))switch(W){case"type":it!==yt&&(Ue=!0),f=it;break;case"name":it!==yt&&(Ue=!0),u=it;break;case"checked":it!==yt&&(Ue=!0),Q=it;break;case"defaultChecked":it!==yt&&(Ue=!0),lt=it;break;case"value":it!==yt&&(Ue=!0),v=it;break;case"defaultValue":it!==yt&&(Ue=!0),T=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==yt&&Ge(t,n,W,it,r,yt)}}Xc(t,v,T,P,Q,lt,f,u);return;case"select":it=v=T=W=null;for(f in a)if(P=a[f],a.hasOwnProperty(f)&&P!=null)switch(f){case"value":break;case"multiple":it=P;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,P)}for(u in r)if(f=r[u],P=a[u],r.hasOwnProperty(u)&&(f!=null||P!=null))switch(u){case"value":f!==P&&(Ue=!0),W=f;break;case"defaultValue":f!==P&&(Ue=!0),T=f;break;case"multiple":f!==P&&(Ue=!0),v=f;default:f!==P&&Ge(t,n,u,f,r,P)}n=T,a=v,r=it,W!=null?Js(t,!!a,W,!1):!!r!=!!a&&(n!=null?Js(t,!!a,n,!0):Js(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ge(t,n,T,null,r,u)}for(v in r)if(u=r[v],f=a[v],r.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Ue=!0),W=u;break;case"defaultValue":u!==f&&(Ue=!0),it=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ge(t,n,v,u,r,f)}mm(t,W,it);return;case"option":for(var It in a)W=a[It],a.hasOwnProperty(It)&&W!=null&&!r.hasOwnProperty(It)&&(It==="selected"?t.selected=!1:Ge(t,n,It,null,r,W));for(P in r)W=r[P],it=a[P],r.hasOwnProperty(P)&&W!==it&&(W!=null||it!=null)&&(P==="selected"?(W!==it&&(Ue=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):Ge(t,n,P,W,r,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)W=a[Zt],a.hasOwnProperty(Zt)&&W!=null&&!r.hasOwnProperty(Zt)&&Ge(t,n,Zt,null,r,W);for(Q in r)if(W=r[Q],it=a[Q],r.hasOwnProperty(Q)&&W!==it&&(W!=null||it!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Ge(t,n,Q,W,r,it)}return;default:if(qc(n)){for(var pe in a)W=a[pe],a.hasOwnProperty(pe)&&W!==void 0&&!r.hasOwnProperty(pe)&&kh(t,n,pe,void 0,r,W);for(lt in r)W=r[lt],it=a[lt],!r.hasOwnProperty(lt)||W===it||W===void 0&&it===void 0||kh(t,n,lt,W,r,it);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!r.hasOwnProperty(K)&&Ge(t,n,K,null,r,W);for(yt in r)W=r[yt],it=a[yt],!r.hasOwnProperty(yt)||W===it||W==null&&it==null||Ge(t,n,yt,W,r,it)}function Tv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,v=u.initiatorType,T=u.duration;if(f&&T&&Tv(v)){for(v=0,T=u.responseEnd,r+=1;r<a.length;r++){var P=a[r],Q=P.startTime;if(Q>T)break;var lt=P.transferSize,yt=P.initiatorType;lt&&Tv(yt)&&(P=P.responseEnd,v+=lt*(P<T?1:(T-Q)/(P-Q)))}if(--r,n+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qh=null,Yh=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function bv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Av(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Rv(t,n,a,r){return a=jo(a).createElement(t),a[zt]=r,a[Wt]=n,Dn(a,t,n),Ne(a),a}function jh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wh=null;function mM(){var t=window.event;return t&&t.type==="popstate"?t===Wh?!1:(Wh=t,!0):(Wh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,gM=typeof clearTimeout=="function"?clearTimeout:void 0,Cv=typeof Promise=="function"?Promise:void 0,wv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof Cv<"u"?function(t){return Cv.resolve(null).then(t).catch(_M)}:Zh;function _M(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function Dv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Pr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var f=a.firstChild;f;){var v=f.nextSibling,T=f.nodeName;f[Oe]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&id(t.ownerDocument.body);a=u}while(a);Pr(n)}function Nv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Uv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Lv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function xM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return xM(n,a,t)}function yM(t){return t.documentElement.clientHeight}function SM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function MM(t,n,a,r,u,f,v,T,P){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var W=Q.defaultView,it=W.navigation&&W.navigation.transition,It=Q.fonts.status;r();var Zt=[];if(It==="loaded"&&(yM(Q),Q.fonts.status==="loading"&&Zt.push(Q.fonts.ready)),It=Zt.length,t!==null)for(var pe=t.suspenseyImages,K=0,k=0;k<pe.length;k++){var nt=pe[k];if(!nt.complete){var _t=nt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<W.innerHeight&&_t.left<W.innerWidth){if(K+=t_(nt),K>Hu){Zt.length=It;break}nt=new Promise(SM.bind(nt)),Zt.push(nt)}}}if(0<Zt.length)return W=Promise.race([Promise.all(Zt),new Promise(function(qt){return setTimeout(qt,500)})]).then(u,u),(it?Promise.allSettled([it.finished,W]):W).then(f,f);if(u(),it)return it.finished.then(f,f);f()},types:a});Q.__reactViewTransition=lt;var yt=[];return lt.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var It=W[it],Zt=It.effect,pe=Zt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){yt.push(It),It=Zt.getKeyframes();for(var K=pe=void 0,k=!0,nt=0;nt<It.length;nt++){var _t=It[nt],qt=_t.width;if(pe===void 0)pe=qt;else if(pe!==qt){k=!1;break}if(qt=_t.height,K===void 0)K=qt;else if(K!==qt){k=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}k&&pe!==void 0&&K!==void 0&&(Zt.setKeyframes(It),k=getComputedStyle(Zt.target,Zt.pseudoElement),k.width!==pe||k.height!==K)&&(k=It[0],k.width=pe,k.height=K,k=It[It.length-1],k.width=pe,k.height=K,Zt.setKeyframes(It))}}v()},function(W){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&P(W)}finally{r(),u(),v()}}),lt.finished.finally(function(){for(var W=0;W<yt.length;W++)yt[W].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),T()}),lt}catch{return r(),u(),v(),null}}function Os(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Os.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Os.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Os.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ov(t){return{name:t,group:new Os("group",t),imagePair:new Os("image-pair",t),old:new Os("old",t),new:new Os("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Pv(f,t,n,a)===-1){var v=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(P){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(u=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Dr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),g(this._fragmentFiber.child,!1,EM,t,T,r)}this._eventListeners=f}};function EM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}oi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Pv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Dr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,TM,t,a,u),r.splice(n,1),f!==null&&f()}};function TM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Dr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function zv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Pv(t,n,a,r){if(t.length===0)return-1;r=zv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&zv(f.optionsOrUseCapture)===r)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Dr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Dr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Iv,t,void 0,void 0)};function Iv(t,n){return t.tag===6?!1:(t=M(t),PM(t,n))}oi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Iv(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=jo(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,bM,t,void 0,void 0))};function bM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,AM,t,void 0,void 0)};function AM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,RM,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function RM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ci=[],Jh=!1;function CM(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,IM(function(){Jh=!1;var r=Ci;Ci=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,wM,t,void 0,void 0),t};function wM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),P=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||P||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||DM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function DM(t,n,a,r,u){var f=ze(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=B(a,f,H),n===null?n=!1:(g(n,!0,N,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=B(r,f,H),n===null?n=!1:(g(n,!0,D,f,r),f=y,U=y=null,n=f!==null)),n):!1}function Bv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Bv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Bv(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function NM(t,n){return t=M(t),Fv(t,n),!1}function Fv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Hv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Dr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,T=0;T<Ci.length;T++){var P=Ci[T];(P.fragmentInstance!==n||P.observer!==f||P.instance!==t)&&(Ci[v++]=P)}Ci.length=v,f.observe(t)}),Fv(t,n))}function UM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Dr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?CM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),ie(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function LM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Oe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function OM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=_i(t.nextSibling),t===null))return null;return t}function Gv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function zM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Vv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return _i(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Xv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function PM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function IM(t){wv(function(){wv(function(n){return t(n)})})}function kv(t,n,a){switch(n=jo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function qv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,hM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),ie(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ie(t)}var xi=new Map,Yv=new Set;function Wo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ma=Tt.d;Tt.d={f:BM,r:FM,D:HM,C:GM,L:VM,m:XM,X:qM,S:kM,M:YM};function BM(){var t=ma.f(),n=Nu();return t||n}function FM(t){var n=_e(t);n!==null&&n.tag===5&&n.type==="form"?Wg(n):ma.r(t)}var Nr=typeof document>"u"?null:document;function jv(t,n,a){var r=Nr;if(r&&typeof n=="string"&&n){var u=fi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Yv.has(u)||(Yv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Dn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function HM(t){ma.D(t),jv("dns-prefetch",t,null)}function GM(t,n){ma.C(t,n),jv("preconnect",t,n)}function VM(t,n,a){ma.L(t,n,a);var r=Nr;if(r&&t&&n){var u='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fi(a.imageSizes)+'"]')):u+='[href="'+fi(t)+'"]';var f=u;switch(n){case"style":f=Ur(t);break;case"script":f=Lr(t)}if(!(xi.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),xi.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(Zo(f))||n==="script"&&r.querySelector(Ko(f))))){var v=r.createElement("link");Dn(v,"link",t),n==="style"&&(v[De]=!0,v.onload=v.onerror=function(){Ra(v)}),Ne(v),r.head.appendChild(v)}}}function XM(t,n){ma.m(t,n);var a=Nr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fi(r)+'"][href="'+fi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Lr(t)}if(!xi.has(f)&&(t=O({rel:"modulepreload",href:t},n),xi.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ko(f)))return}r=a.createElement("link"),Dn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function kM(t,n,a){ma.S(t,n,a);var r=Nr;if(r&&t){var u=$n(r).hoistableStyles,f=Ur(t);n=n||"default";var v=u.get(f);if(!v){var T={loading:0,preload:null};if(v=r.querySelector(Zo(f)))T.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=xi.get(f))&&ad(t,a);var P=v=r.createElement("link");Ne(P),Dn(P,"link",t),P._p=new Promise(function(Q,lt){P.onload=Q,P.onerror=lt}),P.addEventListener("load",function(){T.loading|=1}),P.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Bu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:T},u.set(f,v)}}}function qM(t,n){ma.X(t,n);var a=Nr;if(a&&t){var r=$n(a).hoistableScripts,u=Lr(t),f=r.get(u);f||(f=a.querySelector(Ko(u)),f||(t=O({src:t,async:!0},n),(n=xi.get(u))&&sd(t,n),f=a.createElement("script"),Ne(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function YM(t,n){ma.M(t,n);var a=Nr;if(a&&t){var r=$n(a).hoistableScripts,u=Lr(t),f=r.get(u);f||(f=a.querySelector(Ko(u)),f||(t=O({src:t,async:!0,type:"module"},n),(n=xi.get(u))&&sd(t,n),f=a.createElement("script"),Ne(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Wv(t,n,a,r){var u=(u=Ye.current)?Wo(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ur(a.href),n=$n(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ur(a.href);var f=$n(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(Zo(t)))?f._p||(v.instance=f,v.state.loading=5):(f=xi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xi.set(t,f)),jM(u,t,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Lr(a),n=$n(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ur(t){return'href="'+fi(t)+'"'}function Zo(t){return'link[rel="stylesheet"]['+t+"]"}function Zv(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function jM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[De]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[De]=!0,n.onload=n.onerror=Ra.bind(null,n),Dn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Lr(t){return'[src="'+fi(t)+'"]'}function Ko(t){return"script[async]"+t}function Kv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+fi(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Dn(r,"style",u),Bu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Ur(a.href);var f=t.querySelector(Zo(u));if(f)return n.state.loading|=4,n.instance=f,Ne(f),f;r=Zv(a),(u=xi.get(u))&&ad(r,u),f=(t.ownerDocument||t).createElement("link"),Ne(f);var v=f;return v._p=new Promise(function(T,P){v.onload=T,v.onerror=P}),Dn(f,"link",r),n.state.loading|=4,Bu(f,a.precedence,t),n.instance=f;case"script":return f=Lr(a.src),(u=t.querySelector(Ko(f)))?(n.instance=u,Ne(u),u):(r=a,(u=xi.get(f))&&(r=O({},a),sd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ne(u),Dn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Bu(r,a.precedence,t));return n.instance}function Bu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,v=0;v<r.length;v++){var T=r[v];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fu=null;function Qv(t,n,a){if(Fu===null){var r=new Map,u=Fu=new Map;u.set(a,r)}else u=Fu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Oe]||f[zt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var T=r.get(v);T?T.push(f):r.set(v,[f])}}return r}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function WM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Jv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function $v(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function t_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function e_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=t_(n),t.suspenseyImages.push(n)),t=QM.bind(t),n.decode().then(t,t))}function ZM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ur(r.href),f=n.querySelector(Zo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Qo.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ne(f);return}f=n.ownerDocument||n,r=Zv(r),(u=xi.get(u))&&ad(r,u),f=f.createElement("link"),Ne(f);var v=f;v._p=new Promise(function(T,P){v.onload=T,v.onerror=P}),Dn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Qo.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hu=0;function KM(t,n){return t.stylesheets&&t.count===0&&Vu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Vu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Hu===0&&(Hu=62500*pM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Hu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function n_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Qo(){this.count--,n_(this)}function QM(){this.imgCount--,n_(this)}var Gu=null;function Vu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gu=new Map,n.forEach(JM,t),Gu=null,Qo.call(t))}function JM(t,n){if(!(n.state.loading&4)){var a=Gu.get(t);if(a)var r=a.get(null);else{a=new Map,Gu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,u),a.set(v,u),this.count++,r=Qo.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Or={$$typeof:ft,Provider:null,Consumer:null,_currentValue:I,_currentValue2:I,_threadCount:0};function $M(t,n,a,r,u,f,v,T,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function i_(t,n,a,r,u,f,v,T,P,Q,lt,yt){return t=new $M(t,n,a,v,P,Q,lt,yt,T),n=1,f===!0&&(n|=24),f=qn(3,null,null,n),t.current=f,f.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},bf(f),t}function a_(t){return t?(t=rr,t):rr}function s_(t,n,a,r,u,f){u=a_(u),r.context===null?r.context=u:r.pendingContext=u,r=Pa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ia(t,r,n),a!==null&&(Zn(a,t,n),Co(a,t,n))}function r_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){r_(t,n),(t=t.alternate)&&r_(t,n)}function o_(t){if(t.tag===13||t.tag===31){var n=vs(t,67108864);n!==null&&Zn(n,t,67108864),od(t,67108864)}}function l_(t){if(t.tag===13||t.tag===31){var n=ri();n=dt(n);var a=vs(t,n);a!==null&&Zn(a,t,n),od(t,n)}}var zr=!0;function tE(t,n,a,r){var u=ht.T;ht.T=null;var f=Tt.p;try{Tt.p=2,ld(t,n,a,r)}finally{Tt.p=f,ht.T=u}}function eE(t,n,a,r){var u=ht.T;ht.T=null;var f=Tt.p;try{Tt.p=8,ld(t,n,a,r)}finally{Tt.p=f,ht.T=u}}function ld(t,n,a,r){if(zr){var u=ud(r);if(u===null)Xh(t,n,r,Xu,a),c_(t,r);else if(iE(u,t,n,a,r))r.stopPropagation();else if(c_(t,r),n&4&&-1<nE.indexOf(t)){for(;u!==null;){var f=_e(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=ci(f.pendingLanes);if(v!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var P=1<<31-Un(v);T.entanglements[1]|=P,v&=~P}ji(f),(Pe&6)===0&&(Cu=Y()+500,ko(0))}}break;case 31:case 13:T=vs(f,2),T!==null&&Zn(T,f,2),Nu(),od(f,2)}if(f=ud(r),f===null&&Xh(t,n,r,Xu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Xh(t,n,r,null,a)}}function ud(t){return t=jc(t),cd(t)}var Xu=null;function cd(t){if(Xu=null,t=ze(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Xu=t,null}function u_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case Pt:return 2;case Yt:return 8;case Rt:case Mt:return 32;case Kt:return 268435456;default:return 32}default:return 32}}var fd=!1,Za=null,Ka=null,Qa=null,Jo=new Map,$o=new Map,Ja=[],nE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function c_(t,n){switch(t){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":Jo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(n.pointerId)}}function tl(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=_e(n),n!==null&&o_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function iE(t,n,a,r,u){switch(n){case"focusin":return Za=tl(Za,t,n,a,r,u),!0;case"dragenter":return Ka=tl(Ka,t,n,a,r,u),!0;case"mouseover":return Qa=tl(Qa,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Jo.set(f,tl(Jo.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,$o.set(f,tl($o.get(f)||null,t,n,a,r,u)),!0}return!1}function f_(t){var n=ze(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Ht(t.priority,function(){l_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Ht(t.priority,function(){l_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ud(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Yc=r,a.target.dispatchEvent(r),Yc=null}else return n=_e(a),n!==null&&o_(n),t.blockedOn=a,!1;n.shift()}return!0}function h_(t,n,a){ku(t)&&a.delete(n)}function aE(){fd=!1,Za!==null&&ku(Za)&&(Za=null),Ka!==null&&ku(Ka)&&(Ka=null),Qa!==null&&ku(Qa)&&(Qa=null),Jo.forEach(h_),$o.forEach(h_)}function qu(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,aE)))}var Yu=null;function d_(t){Yu!==t&&(Yu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(cd(r||a)===null)continue;break}var f=_e(a);f!==null&&(t.splice(n,3),n-=3,Yf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Pr(t){function n(P){return qu(P,t)}Za!==null&&qu(Za,t),Ka!==null&&qu(Ka,t),Qa!==null&&qu(Qa,t),Jo.forEach(n),$o.forEach(n);for(var a=0;a<Ja.length;a++){var r=Ja[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ja.length&&(a=Ja[0],a.blockedOn===null);)f_(a),a.blockedOn===null&&Ja.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],v=u[Wt]||null;if(typeof f=="function")v||d_(a);else if(v){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Wt]||null)T=v.formAction;else if(cd(u)!==null)continue}else T=v.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),d_(a)}}}function p_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function hd(t){this._internalRoot=t}ju.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ri();s_(a,r,t,n,null,null)},ju.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;s_(t.current,2,null,t,null,null),Nu(),n[ae]=null}};function ju(t){this._internalRoot=t}ju.prototype.unstable_scheduleHydration=function(t){if(t){var n=wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ja.length&&n!==0&&n<Ja[a].priority;a++);Ja.splice(a,0,t),a===0&&f_(t)}};var m_=e.version;if(m_!=="19.3.1")throw Error(s(527,m_,"19.3.1"));Tt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var sE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ht,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{Ae=Wu.inject(sE),en=Wu}catch{}}return nl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=a0,f=s0,v=r0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=i_(t,1,!1,null,null,a,r,null,u,f,v,p_),t[ae]=n.current,Vh(t),new hd(n)},nl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=a0,v=s0,T=r0,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=i_(t,1,!0,n,a??null,r,u,P,f,v,T,p_),n.context=a_(null),a=n.current,r=ri(),r=dt(r),u=Pa(r),u.callback=null,Ia(a,u,r),a=r,n.current.lanes=a,ps(n,a),ji(n),t[ae]=n.current,Vh(t),new ju(n)},nl.version="19.3.1",nl}var b_;function vE(){if(b_)return md.exports;b_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=gE(),md.exports}var _E=vE();const Wp="180",xE=0,A_=1,yE=2,Bx=1,Fx=2,Sa=3,us=0,Qn=1,Ma=2,os=0,to=1,R_=2,C_=3,w_=4,SE=5,Xs=100,ME=101,EE=102,TE=103,bE=104,AE=200,RE=201,CE=202,wE=203,ep=204,np=205,DE=206,NE=207,UE=208,LE=209,OE=210,zE=211,PE=212,IE=213,BE=214,ip=0,ap=1,sp=2,no=3,rp=4,op=5,lp=6,up=7,Hx=0,FE=1,HE=2,ls=0,GE=1,VE=2,XE=3,Gx=4,kE=5,qE=6,YE=7,Vx=300,io=301,ao=302,cp=303,fp=304,zc=306,hp=1e3,qs=1001,dp=1002,zi=1003,jE=1004,Zu=1005,Ki=1006,xd=1007,Ys=1008,Ji=1009,Xx=1010,kx=1011,ml=1012,Zp=1013,js=1014,Ea=1015,Sl=1016,Kp=1017,Qp=1018,gl=1020,qx=35902,Yx=35899,jx=1021,Wx=1022,Oi=1023,vl=1026,_l=1027,Zx=1028,Jp=1029,Kx=1030,$p=1031,tm=1033,Ec=33776,Tc=33777,bc=33778,Ac=33779,pp=35840,mp=35841,gp=35842,vp=35843,_p=36196,xp=37492,yp=37496,Sp=37808,Mp=37809,Ep=37810,Tp=37811,bp=37812,Ap=37813,Rp=37814,Cp=37815,wp=37816,Dp=37817,Np=37818,Up=37819,Lp=37820,Op=37821,zp=36492,Pp=36494,Ip=36495,Bp=36283,Fp=36284,Hp=36285,Gp=36286,WE=3200,ZE=3201,Qx=0,KE=1,rs="",Si="srgb",so="srgb-linear",Cc="linear",ke="srgb",Ir=7680,D_=519,QE=512,JE=513,$E=514,Jx=515,tT=516,eT=517,nT=518,iT=519,N_=35044,U_="300 es",Qi=2e3,wc=2001;class oo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let L_=1234567;const cl=Math.PI/180,xl=180/Math.PI;function lo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]).toLowerCase()}function Me(o,e,i){return Math.max(e,Math.min(i,o))}function em(o,e){return(o%e+e)%e}function aT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function sT(o,e,i){return o!==e?(i-o)/(e-o):0}function fl(o,e,i){return(1-i)*o+i*e}function rT(o,e,i,s){return fl(o,e,1-Math.exp(-i*s))}function oT(o,e=1){return e-Math.abs(em(o,e*2)-e)}function lT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function uT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function cT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function fT(o,e){return o+Math.random()*(e-o)}function hT(o){return o*(.5-Math.random())}function dT(o){o!==void 0&&(L_=o);let e=L_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pT(o){return o*cl}function mT(o){return o*xl}function gT(o){return(o&o-1)===0&&o!==0}function vT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function _T(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function xT(o,e,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),m=h(i/2),p=c((e+s)/2),_=h((e+s)/2),g=c((e-s)/2),x=h((e-s)/2),S=c((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*_,m*g,m*x,d*p);break;case"YZY":o.set(m*x,d*_,m*g,d*p);break;case"ZXZ":o.set(m*g,m*x,d*_,d*p);break;case"XZX":o.set(d*_,m*E,m*S,d*p);break;case"YXY":o.set(m*S,d*_,m*E,d*p);break;case"ZYZ":o.set(m*E,m*S,d*_,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Qr(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const yT={DEG2RAD:cl,RAD2DEG:xl,generateUUID:lo,clamp:Me,euclideanModulo:em,mapLinear:aT,inverseLerp:sT,lerp:fl,damp:rT,pingpong:oT,smoothstep:lT,smootherstep:uT,randInt:cT,randFloat:fT,randFloatSpread:hT,seededRandom:dT,degToRad:pT,radToDeg:mT,isPowerOfTwo:gT,ceilPowerOfTwo:vT,floorPowerOfTwo:_T,setQuaternionFromProperEuler:xT,normalize:Xn,denormalize:Qr};class oe{constructor(e=0,i=0){oe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ml{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],_=s[l+2],g=s[l+3];const x=c[h+0],S=c[h+1],E=c[h+2],A=c[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=E,e[i+3]=A;return}if(g!==A||m!==x||p!==S||_!==E){let M=1-d;const y=m*x+p*S+_*E+g*A,U=y>=0?1:-1,N=1-y*y;if(N>Number.EPSILON){const H=Math.sqrt(N),B=Math.atan2(H,y*U);M=Math.sin(M*B)/H,d=Math.sin(d*B)/H}const D=d*U;if(m=m*M+x*D,p=p*M+S*D,_=_*M+E*D,g=g*M+A*D,M===1-d){const H=1/Math.sqrt(m*m+p*p+_*_+g*g);m*=H,p*=H,_*=H,g*=H}}e[i]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],_=s[l+3],g=c[h],x=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+_*g+m*S-p*x,e[i+1]=m*E+_*x+p*g-d*S,e[i+2]=p*E+_*S+d*x-m*g,e[i+3]=_*E-d*g-m*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),_=d(l/2),g=d(c/2),x=m(s/2),S=m(l/2),E=m(c/2);switch(h){case"XYZ":this._x=x*_*g+p*S*E,this._y=p*S*g-x*_*E,this._z=p*_*E+x*S*g,this._w=p*_*g-x*S*E;break;case"YXZ":this._x=x*_*g+p*S*E,this._y=p*S*g-x*_*E,this._z=p*_*E-x*S*g,this._w=p*_*g+x*S*E;break;case"ZXY":this._x=x*_*g-p*S*E,this._y=p*S*g+x*_*E,this._z=p*_*E+x*S*g,this._w=p*_*g-x*S*E;break;case"ZYX":this._x=x*_*g-p*S*E,this._y=p*S*g+x*_*E,this._z=p*_*E-x*S*g,this._w=p*_*g+x*S*E;break;case"YZX":this._x=x*_*g+p*S*E,this._y=p*S*g+x*_*E,this._z=p*_*E-x*S*g,this._w=p*_*g-x*S*E;break;case"XZY":this._x=x*_*g-p*S*E,this._y=p*S*g-x*_*E,this._z=p*_*E+x*S*g,this._w=p*_*g+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],_=i[6],g=i[10],x=s+d+g;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(_-m)*S,this._y=(c-p)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(_-m)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+p)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-p)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(m+_)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+p)/S,this._y=(m+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Me(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,_=i._w;return this._x=s*_+h*d+l*p-c*m,this._y=l*_+h*m+c*d-s*p,this._z=c*_+h*p+s*m-l*d,this._w=h*_-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),_=Math.atan2(p,d),g=Math.sin((1-i)*_)/p,x=Math.sin(i*_)/p;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,i=0,s=0){q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(O_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(O_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),_=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+m*p+h*g-d*_,this.y=s+m*_+d*p-c*g,this.z=l+m*g+c*_-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this.z=Me(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this.z=Me(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Me(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yd=new q,O_=new Ml;class ge{constructor(e,i,s,l,c,h,d,m,p){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p)}set(e,i,s,l,c,h,d,m,p){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=m,_[6]=s,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],_=s[4],g=s[7],x=s[2],S=s[5],E=s[8],A=l[0],M=l[3],y=l[6],U=l[1],N=l[4],D=l[7],H=l[2],B=l[5],O=l[8];return c[0]=h*A+d*U+m*H,c[3]=h*M+d*N+m*B,c[6]=h*y+d*D+m*O,c[1]=p*A+_*U+g*H,c[4]=p*M+_*N+g*B,c[7]=p*y+_*D+g*O,c[2]=x*A+S*U+E*H,c[5]=x*M+S*N+E*B,c[8]=x*y+S*D+E*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8];return i*h*_-i*d*p-s*c*_+s*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=_*h-d*p,x=d*m-_*c,S=p*c-h*m,E=i*g+s*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=g*A,e[1]=(l*p-_*s)*A,e[2]=(d*s-l*h)*A,e[3]=x*A,e[4]=(_*i-l*m)*A,e[5]=(l*c-d*i)*A,e[6]=S*A,e[7]=(s*m-p*i)*A,e[8]=(h*i-s*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Sd.makeScale(e,i)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sd=new ge;function $x(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ST(){const o=Dc("canvas");return o.style.display="block",o}const z_={};function yl(o){o in z_||(z_[o]=!0,console.warn(o))}function MT(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const P_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ET(){const o={enabled:!0,workingColorSpace:so,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===ke&&(l.r=Ta(l.r),l.g=Ta(l.g),l.b=Ta(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=eo(l.r),l.g=eo(l.g),l.b=eo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===rs?Cc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return yl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return yl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[so]:{primaries:e,whitePoint:s,transfer:Cc,toXYZ:P_,fromXYZ:I_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:s,transfer:ke,toXYZ:P_,fromXYZ:I_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),o}const Le=ET();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function eo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Br;class TT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Br===void 0&&(Br=Dc("canvas")),Br.width=e.width,Br.height=e.height;const l=Br.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Br}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Dc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ta(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ta(i[s]/255)*255):i[s]=Ta(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bT=0;class nm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bT++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Md(l[h].image)):c.push(Md(l[h]))}else c=Md(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?TT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let AT=0;const Ed=new q;class Jn extends oo{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=qs,l=qs,c=Ki,h=Ys,d=Oi,m=Ji,p=Jn.DEFAULT_ANISOTROPY,_=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=lo(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ed).x}get height(){return this.source.getSize(Ed).y}get depth(){return this.source.getSize(Ed).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hp:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hp:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Vx;Jn.DEFAULT_ANISOTROPY=1;class qe{constructor(e=0,i=0,s=0,l=1){qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],_=m[4],g=m[8],x=m[1],S=m[5],E=m[9],A=m[2],M=m[6],y=m[10];if(Math.abs(_-x)<.01&&Math.abs(g-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+A)<.1&&Math.abs(E+M)<.1&&Math.abs(p+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(S+1)/2,H=(y+1)/2,B=(_+x)/4,O=(g+A)/4,z=(E+M)/4;return N>D&&N>H?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=B/s,c=O/s):D>H?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=B/l,c=z/l):H<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(H),s=O/c,l=z/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-E)*(M-E)+(g-A)*(g-A)+(x-_)*(x-_));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(g-A)/U,this.z=(x-_)/U,this.w=Math.acos((p+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this.z=Me(this.z,e.z,i.z),this.w=Me(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this.z=Me(this.z,e,i),this.w=Me(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class RT extends oo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new qe(0,0,e,i),this.scissorTest=!1,this.viewport=new qe(0,0,e,i);const l={width:e,height:i,depth:s.depth},c=new Jn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Ki,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends RT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ty extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class CT extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El{constructor(e=new q(1/0,1/0,1/0),i=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,wi):wi.fromBufferAttribute(c,h),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ku.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ku.copy(s.boundingBox)),Ku.applyMatrix4(e.matrixWorld),this.union(Ku)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(il),Qu.subVectors(this.max,il),Fr.subVectors(e.a,il),Hr.subVectors(e.b,il),Gr.subVectors(e.c,il),ts.subVectors(Hr,Fr),es.subVectors(Gr,Hr),zs.subVectors(Fr,Gr);let i=[0,-ts.z,ts.y,0,-es.z,es.y,0,-zs.z,zs.y,ts.z,0,-ts.x,es.z,0,-es.x,zs.z,0,-zs.x,-ts.y,ts.x,0,-es.y,es.x,0,-zs.y,zs.x,0];return!Td(i,Fr,Hr,Gr,Qu)||(i=[1,0,0,0,1,0,0,0,1],!Td(i,Fr,Hr,Gr,Qu))?!1:(Ju.crossVectors(ts,es),i=[Ju.x,Ju.y,Ju.z],Td(i,Fr,Hr,Gr,Qu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ga=[new q,new q,new q,new q,new q,new q,new q,new q],wi=new q,Ku=new El,Fr=new q,Hr=new q,Gr=new q,ts=new q,es=new q,zs=new q,il=new q,Qu=new q,Ju=new q,Ps=new q;function Td(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Ps.fromArray(o,c);const d=l.x*Math.abs(Ps.x)+l.y*Math.abs(Ps.y)+l.z*Math.abs(Ps.z),m=e.dot(Ps),p=i.dot(Ps),_=s.dot(Ps);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const wT=new El,al=new q,bd=new q;class Tl{constructor(e=new q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):wT.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);const i=al.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(al,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(bd)),this.expandByPoint(al.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const va=new q,Ad=new q,$u=new q,ns=new q,Rd=new q,tc=new q,Cd=new q;class Pc{constructor(e=new q,i=new q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Ad.copy(e).add(i).multiplyScalar(.5),$u.copy(i).sub(e).normalize(),ns.copy(this.origin).sub(Ad);const c=e.distanceTo(i)*.5,h=-this.direction.dot($u),d=ns.dot(this.direction),m=-ns.dot($u),p=ns.lengthSq(),_=Math.abs(1-h*h);let g,x,S,E;if(_>0)if(g=h*m-d,x=h*d-m,E=c*_,g>=0)if(x>=-E)if(x<=E){const A=1/_;g*=A,x*=A,S=g*(g+h*x+2*d)+x*(h*g+x+2*m)+p}else x=c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*m)+p;else x=-c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*m)+p;else x<=-E?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-m),c),S=-g*g+x*(x+2*m)+p):x<=E?(g=0,x=Math.min(Math.max(-c,-m),c),S=x*(x+2*m)+p):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-m),c),S=-g*g+x*(x+2*m)+p);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Ad).addScaledVector($u,x),S}intersectSphere(e,i){va.subVectors(e.center,this.origin);const s=va.dot(this.direction),l=va.dot(va)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,m;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return p>=0?(s=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(s=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),_>=0?(c=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(c=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,m=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,m=(e.min.z-x.z)*g),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,s,l,c){Rd.subVectors(i,e),tc.subVectors(s,e),Cd.crossVectors(Rd,tc);let h=this.direction.dot(Cd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ns.subVectors(this.origin,e);const m=d*this.direction.dot(tc.crossVectors(ns,tc));if(m<0)return null;const p=d*this.direction.dot(Rd.cross(ns));if(p<0||m+p>h)return null;const _=-d*ns.dot(Cd);return _<0?null:this.at(_/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,i,s,l,c,h,d,m,p,_,g,x,S,E,A,M){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p,_,g,x,S,E,A,M)}set(e,i,s,l,c,h,d,m,p,_,g,x,S,E,A,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=m,y[2]=p,y[6]=_,y[10]=g,y[14]=x,y[3]=S,y[7]=E,y[11]=A,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Vr.setFromMatrixColumn(e,0).length(),c=1/Vr.setFromMatrixColumn(e,1).length(),h=1/Vr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=h*_,S=h*g,E=d*_,A=d*g;i[0]=m*_,i[4]=-m*g,i[8]=p,i[1]=S+E*p,i[5]=x-A*p,i[9]=-d*m,i[2]=A-x*p,i[6]=E+S*p,i[10]=h*m}else if(e.order==="YXZ"){const x=m*_,S=m*g,E=p*_,A=p*g;i[0]=x+A*d,i[4]=E*d-S,i[8]=h*p,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=S*d-E,i[6]=A+x*d,i[10]=h*m}else if(e.order==="ZXY"){const x=m*_,S=m*g,E=p*_,A=p*g;i[0]=x-A*d,i[4]=-h*g,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*_,i[9]=A-x*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const x=h*_,S=h*g,E=d*_,A=d*g;i[0]=m*_,i[4]=E*p-S,i[8]=x*p+A,i[1]=m*g,i[5]=A*p+x,i[9]=S*p-E,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const x=h*m,S=h*p,E=d*m,A=d*p;i[0]=m*_,i[4]=A-x*g,i[8]=E*g+S,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=S*g+E,i[10]=x-A*g}else if(e.order==="XZY"){const x=h*m,S=h*p,E=d*m,A=d*p;i[0]=m*_,i[4]=-g,i[8]=p*_,i[1]=x*g+A,i[5]=h*_,i[9]=S*g-E,i[2]=E*g-S,i[6]=d*_,i[10]=A*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(DT,e,NT)}lookAt(e,i,s){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),is.crossVectors(s,li),is.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),is.crossVectors(s,li)),is.normalize(),ec.crossVectors(li,is),l[0]=is.x,l[4]=ec.x,l[8]=li.x,l[1]=is.y,l[5]=ec.y,l[9]=li.y,l[2]=is.z,l[6]=ec.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],_=s[1],g=s[5],x=s[9],S=s[13],E=s[2],A=s[6],M=s[10],y=s[14],U=s[3],N=s[7],D=s[11],H=s[15],B=l[0],O=l[4],z=l[8],w=l[12],R=l[1],G=l[5],X=l[9],ut=l[13],gt=l[2],ft=l[6],j=l[10],ot=l[14],Z=l[3],St=l[7],Et=l[11],Vt=l[15];return c[0]=h*B+d*R+m*gt+p*Z,c[4]=h*O+d*G+m*ft+p*St,c[8]=h*z+d*X+m*j+p*Et,c[12]=h*w+d*ut+m*ot+p*Vt,c[1]=_*B+g*R+x*gt+S*Z,c[5]=_*O+g*G+x*ft+S*St,c[9]=_*z+g*X+x*j+S*Et,c[13]=_*w+g*ut+x*ot+S*Vt,c[2]=E*B+A*R+M*gt+y*Z,c[6]=E*O+A*G+M*ft+y*St,c[10]=E*z+A*X+M*j+y*Et,c[14]=E*w+A*ut+M*ot+y*Vt,c[3]=U*B+N*R+D*gt+H*Z,c[7]=U*O+N*G+D*ft+H*St,c[11]=U*z+N*X+D*j+H*Et,c[15]=U*w+N*ut+D*ot+H*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],_=e[2],g=e[6],x=e[10],S=e[14],E=e[3],A=e[7],M=e[11],y=e[15];return E*(+c*m*g-l*p*g-c*d*x+s*p*x+l*d*S-s*m*S)+A*(+i*m*S-i*p*x+c*h*x-l*h*S+l*p*_-c*m*_)+M*(+i*p*g-i*d*S-c*h*g+s*h*S+c*d*_-s*p*_)+y*(-l*d*_-i*m*g+i*d*x+l*h*g-s*h*x+s*m*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=e[9],x=e[10],S=e[11],E=e[12],A=e[13],M=e[14],y=e[15],U=g*M*p-A*x*p+A*m*S-d*M*S-g*m*y+d*x*y,N=E*x*p-_*M*p-E*m*S+h*M*S+_*m*y-h*x*y,D=_*A*p-E*g*p+E*d*S-h*A*S-_*d*y+h*g*y,H=E*g*m-_*A*m-E*d*x+h*A*x+_*d*M-h*g*M,B=i*U+s*N+l*D+c*H;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=U*O,e[1]=(A*x*c-g*M*c-A*l*S+s*M*S+g*l*y-s*x*y)*O,e[2]=(d*M*c-A*m*c+A*l*p-s*M*p-d*l*y+s*m*y)*O,e[3]=(g*m*c-d*x*c-g*l*p+s*x*p+d*l*S-s*m*S)*O,e[4]=N*O,e[5]=(_*M*c-E*x*c+E*l*S-i*M*S-_*l*y+i*x*y)*O,e[6]=(E*m*c-h*M*c-E*l*p+i*M*p+h*l*y-i*m*y)*O,e[7]=(h*x*c-_*m*c+_*l*p-i*x*p-h*l*S+i*m*S)*O,e[8]=D*O,e[9]=(E*g*c-_*A*c-E*s*S+i*A*S+_*s*y-i*g*y)*O,e[10]=(h*A*c-E*d*c+E*s*p-i*A*p-h*s*y+i*d*y)*O,e[11]=(_*d*c-h*g*c-_*s*p+i*g*p+h*s*S-i*d*S)*O,e[12]=H*O,e[13]=(_*A*l-E*g*l+E*s*x-i*A*x-_*s*M+i*g*M)*O,e[14]=(E*d*l-h*A*l-E*s*m+i*A*m+h*s*M-i*d*M)*O,e[15]=(h*g*l-_*d*l+_*s*m-i*g*m-h*s*x+i*d*x)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,m=e.z,p=c*h,_=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,_*d+s,_*m-l*h,0,p*m-l*d,_*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,_=h+h,g=d+d,x=c*p,S=c*_,E=c*g,A=h*_,M=h*g,y=d*g,U=m*p,N=m*_,D=m*g,H=s.x,B=s.y,O=s.z;return l[0]=(1-(A+y))*H,l[1]=(S+D)*H,l[2]=(E-N)*H,l[3]=0,l[4]=(S-D)*B,l[5]=(1-(x+y))*B,l[6]=(M+U)*B,l[7]=0,l[8]=(E+N)*O,l[9]=(M-U)*O,l[10]=(1-(x+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=Vr.set(l[0],l[1],l[2]).length();const h=Vr.set(l[4],l[5],l[6]).length(),d=Vr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Di.copy(this);const p=1/c,_=1/h,g=1/d;return Di.elements[0]*=p,Di.elements[1]*=p,Di.elements[2]*=p,Di.elements[4]*=_,Di.elements[5]*=_,Di.elements[6]*=_,Di.elements[8]*=g,Di.elements[9]*=g,Di.elements[10]*=g,i.setFromRotationMatrix(Di),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=Qi,m=!1){const p=this.elements,_=2*c/(i-e),g=2*c/(s-l),x=(i+e)/(i-e),S=(s+l)/(s-l);let E,A;if(m)E=c/(h-c),A=h*c/(h-c);else if(d===Qi)E=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===wc)E=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=Qi,m=!1){const p=this.elements,_=2/(i-e),g=2/(s-l),x=-(i+e)/(i-e),S=-(s+l)/(s-l);let E,A;if(m)E=1/(h-c),A=h/(h-c);else if(d===Qi)E=-2/(h-c),A=-(h+c)/(h-c);else if(d===wc)E=-1/(h-c),A=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=g,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Vr=new q,Di=new Je,DT=new q(0,0,0),NT=new q(1,1,1),is=new q,ec=new q,li=new q,B_=new Je,F_=new Ml;class $i{constructor(e=0,i=0,s=0,l=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],_=l[9],g=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Me(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return B_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return F_.setFromEuler(this),this.setFromQuaternion(F_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let UT=0;const H_=new q,Xr=new Ml,_a=new Je,nc=new q,sl=new q,LT=new q,OT=new Ml,G_=new q(1,0,0),V_=new q(0,1,0),X_=new q(0,0,1),k_={type:"added"},zT={type:"removed"},kr={type:"childadded",child:null},wd={type:"childremoved",child:null};class _n extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:UT++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new q,i=new $i,s=new Ml,l=new q(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Je},normalMatrix:{value:new ge}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xr.setFromAxisAngle(e,i),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,i){return Xr.setFromAxisAngle(e,i),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(G_,e)}rotateY(e){return this.rotateOnAxis(V_,e)}rotateZ(e){return this.rotateOnAxis(X_,e)}translateOnAxis(e,i){return H_.copy(e).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(G_,e)}translateY(e){return this.translateOnAxis(V_,e)}translateZ(e){return this.translateOnAxis(X_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?nc.copy(e):nc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(sl,nc,this.up):_a.lookAt(nc,sl,this.up),this.quaternion.setFromRotationMatrix(_a),l&&(_a.extractRotation(l.matrixWorld),Xr.setFromRotationMatrix(_a),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k_),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(zT),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k_),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,LT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,OT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const g=m[p];c(e.shapes,g)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}_n.DEFAULT_UP=new q(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new q,xa=new q,Dd=new q,ya=new q,qr=new q,Yr=new q,q_=new q,Nd=new q,Ud=new q,Ld=new q,Od=new qe,zd=new qe,Pd=new qe;class Li{constructor(e=new q,i=new q,s=new q){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ni.subVectors(e,i),l.cross(Ni);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ni.subVectors(l,i),xa.subVectors(s,i),Dd.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(xa),m=Ni.dot(Dd),p=xa.dot(xa),_=xa.dot(Dd),g=h*p-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,S=(p*m-d*_)*x,E=(h*_-d*m)*x;return c.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,s,l,c,h,d,m){return this.getBarycoord(e,i,s,l,ya)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,ya.x),m.addScaledVector(h,ya.y),m.addScaledVector(d,ya.z),m)}static getInterpolatedAttribute(e,i,s,l,c,h){return Od.setScalar(0),zd.setScalar(0),Pd.setScalar(0),Od.fromBufferAttribute(e,i),zd.fromBufferAttribute(e,s),Pd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Od,c.x),h.addScaledVector(zd,c.y),h.addScaledVector(Pd,c.z),h}static isFrontFacing(e,i,s,l){return Ni.subVectors(s,i),xa.subVectors(e,i),Ni.cross(xa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Ni.cross(xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;qr.subVectors(l,s),Yr.subVectors(c,s),Nd.subVectors(e,s);const m=qr.dot(Nd),p=Yr.dot(Nd);if(m<=0&&p<=0)return i.copy(s);Ud.subVectors(e,l);const _=qr.dot(Ud),g=Yr.dot(Ud);if(_>=0&&g<=_)return i.copy(l);const x=m*g-_*p;if(x<=0&&m>=0&&_<=0)return h=m/(m-_),i.copy(s).addScaledVector(qr,h);Ld.subVectors(e,c);const S=qr.dot(Ld),E=Yr.dot(Ld);if(E>=0&&S<=E)return i.copy(c);const A=S*p-m*E;if(A<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(s).addScaledVector(Yr,d);const M=_*E-S*g;if(M<=0&&g-_>=0&&S-E>=0)return q_.subVectors(c,l),d=(g-_)/(g-_+(S-E)),i.copy(l).addScaledVector(q_,d);const y=1/(M+A+x);return h=A*y,d=x*y,i.copy(s).addScaledVector(qr,h).addScaledVector(Yr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ee{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=em(e,1),i=Me(i,0,1),s=Me(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Id(h,c,e+1/3),this.g=Id(h,c,e),this.b=Id(h,c,e-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(e,i=Si){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Si){const s=ey[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return Le.workingToColorSpace(Pn.copy(this),e),Math.round(Me(Pn.r*255,0,255))*65536+Math.round(Me(Pn.g*255,0,255))*256+Math.round(Me(Pn.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.workingToColorSpace(Pn.copy(this),i);const s=Pn.r,l=Pn.g,c=Pn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const _=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=_<=.5?g/(h+d):g/(2-h-d),h){case s:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-s)/g+2;break;case c:m=(s-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,i=Le.workingColorSpace){return Le.workingToColorSpace(Pn.copy(this),i),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Si){Le.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,l=Pn.b;return e!==Si?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(as),this.setHSL(as.h+e,as.s+i,as.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(as),e.getHSL(ic);const s=fl(as.h,ic.h,i),l=fl(as.s,ic.s,i),c=fl(as.l,ic.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Ee;Ee.NAMES=ey;let PT=0;class Zs extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=to,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ep,this.blendDst=np,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(s.blending=this.blending),this.side!==us&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ep&&(s.blendSrc=this.blendSrc),this.blendDst!==np&&(s.blendDst=this.blendDst),this.blendEquation!==Xs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==D_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ny extends Zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Hx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new q,ac=new oe;let IT=0;class Mi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:IT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=N_,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(e),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Qr(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Qr(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Qr(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Qr(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Qr(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array),c=Xn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==N_&&(e.usage=this.usage),e}}class iy extends Mi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ay extends Mi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class an extends Mi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let BT=0;const yi=new Je,Bd=new _n,jr=new q,ui=new El,rl=new El,Tn=new q;class In extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BT++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($x(e)?ay:iy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ge().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,i,s){return yi.makeTranslation(e,i,s),this.applyMatrix4(yi),this}scale(e,i,s){return yi.makeScale(e,i,s),this.applyMatrix4(yi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new an(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new El);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const s=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];rl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ui.min,rl.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,rl.max),ui.expandByPoint(Tn)):(ui.expandByPoint(rl.min),ui.expandByPoint(rl.max))}ui.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)Tn.fromBufferAttribute(d,p),m&&(jr.fromBufferAttribute(e,p),Tn.add(jr)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let z=0;z<s.count;z++)d[z]=new q,m[z]=new q;const p=new q,_=new q,g=new q,x=new oe,S=new oe,E=new oe,A=new q,M=new q;function y(z,w,R){p.fromBufferAttribute(s,z),_.fromBufferAttribute(s,w),g.fromBufferAttribute(s,R),x.fromBufferAttribute(c,z),S.fromBufferAttribute(c,w),E.fromBufferAttribute(c,R),_.sub(p),g.sub(p),S.sub(x),E.sub(x);const G=1/(S.x*E.y-E.x*S.y);isFinite(G)&&(A.copy(_).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(G),M.copy(g).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(G),d[z].add(A),d[w].add(A),d[R].add(A),m[z].add(M),m[w].add(M),m[R].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let z=0,w=U.length;z<w;++z){const R=U[z],G=R.start,X=R.count;for(let ut=G,gt=G+X;ut<gt;ut+=3)y(e.getX(ut+0),e.getX(ut+1),e.getX(ut+2))}const N=new q,D=new q,H=new q,B=new q;function O(z){H.fromBufferAttribute(l,z),B.copy(H);const w=d[z];N.copy(w),N.sub(H.multiplyScalar(H.dot(w))).normalize(),D.crossVectors(B,w);const G=D.dot(m[z])<0?-1:1;h.setXYZW(z,N.x,N.y,N.z,G)}for(let z=0,w=U.length;z<w;++z){const R=U[z],G=R.start,X=R.count;for(let ut=G,gt=G+X;ut<gt;ut+=3)O(e.getX(ut+0)),O(e.getX(ut+1)),O(e.getX(ut+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Mi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new q,c=new q,h=new q,d=new q,m=new q,p=new q,_=new q,g=new q;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),A=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),p.fromBufferAttribute(s,M),d.add(_),m.add(_),p.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,m){const p=d.array,_=d.itemSize,g=d.normalized,x=new p.constructor(m.length*_);let S=0,E=0;for(let A=0,M=m.length;A<M;A++){d.isInterleavedBufferAttribute?S=m[A]*d.data.stride+d.offset:S=m[A]*_;for(let y=0;y<_;y++)x[E++]=p[S++]}return new Mi(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new In,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,g=p.length;_<g;_++){const x=p[_],S=e(x,s);m.push(S)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let g=0,x=p.length;g<x;g++){const S=p[g];_.push(S.toJSON(e.data))}_.length>0&&(l[m]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=e.morphAttributes;for(const p in c){const _=[],g=c[p];for(let x=0,S=g.length;x<S;x++)_.push(g[x].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,_=h.length;p<_;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Y_=new Je,Is=new Pc,sc=new Tl,j_=new q,rc=new q,oc=new q,lc=new q,Fd=new q,uc=new q,W_=new q,cc=new q;class bn extends _n{constructor(e=new In,i=new ny){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){uc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],g=c[m];_!==0&&(Fd.fromBufferAttribute(g,e),h?uc.addScaledVector(Fd,_):uc.addScaledVector(Fd.sub(i),_))}i.add(uc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(c),Is.copy(e.ray).recast(e.near),!(sc.containsPoint(Is.origin)===!1&&(Is.intersectSphere(sc,j_)===null||Is.origin.distanceToSquared(j_)>(e.far-e.near)**2))&&(Y_.copy(c).invert(),Is.copy(e.ray).applyMatrix4(Y_),!(s.boundingBox!==null&&Is.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Is)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,x=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=U,H=N;D<H;D+=3){const B=d.getX(D),O=d.getX(D+1),z=d.getX(D+2);l=fc(this,y,e,s,p,_,g,B,O,z),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(d.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const U=d.getX(M),N=d.getX(M+1),D=d.getX(M+2);l=fc(this,h,e,s,p,_,g,U,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(m.count,Math.min(M.start+M.count,S.start+S.count));for(let D=U,H=N;D<H;D+=3){const B=D,O=D+1,z=D+2;l=fc(this,y,e,s,p,_,g,B,O,z),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(m.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const U=M,N=M+1,D=M+2;l=fc(this,h,e,s,p,_,g,U,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function FT(o,e,i,s,l,c,h,d){let m;if(e.side===Qn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,e.side===us,d),m===null)return null;cc.copy(d),cc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(cc);return p<i.near||p>i.far?null:{distance:p,point:cc.clone(),object:o}}function fc(o,e,i,s,l,c,h,d,m,p){o.getVertexPosition(d,rc),o.getVertexPosition(m,oc),o.getVertexPosition(p,lc);const _=FT(o,e,i,s,rc,oc,lc,W_);if(_){const g=new q;Li.getBarycoord(W_,rc,oc,lc,g),l&&(_.uv=Li.getInterpolatedAttribute(l,d,m,p,g,new oe)),c&&(_.uv1=Li.getInterpolatedAttribute(c,d,m,p,g,new oe)),h&&(_.normal=Li.getInterpolatedAttribute(h,d,m,p,g,new q),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new q,materialIndex:0};Li.getNormal(rc,oc,lc,x.normal),_.face=x,_.barycoord=g}return _}class Ks extends In{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],_=[],g=[];let x=0,S=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(g,2));function E(A,M,y,U,N,D,H,B,O,z,w){const R=D/O,G=H/z,X=D/2,ut=H/2,gt=B/2,ft=O+1,j=z+1;let ot=0,Z=0;const St=new q;for(let Et=0;Et<j;Et++){const Vt=Et*G-ut;for(let se=0;se<ft;se++){const me=se*R-X;St[A]=me*U,St[M]=Vt*N,St[y]=gt,p.push(St.x,St.y,St.z),St[A]=0,St[M]=0,St[y]=B>0?1:-1,_.push(St.x,St.y,St.z),g.push(se/O),g.push(1-Et/z),ot+=1}}for(let Et=0;Et<z;Et++)for(let Vt=0;Vt<O;Vt++){const se=x+Vt+ft*Et,me=x+Vt+ft*(Et+1),F=x+(Vt+1)+ft*(Et+1),pt=x+(Vt+1)+ft*Et;m.push(se,me,pt),m.push(me,F,pt),Z+=6}d.addGroup(S,Z,w),S+=Z,x+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const s=ro(o[i]);for(const l in s)e[l]=s[l]}return e}function HT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function sy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const GT={clone:ro,merge:kn};var VT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cs extends Zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VT,this.fragmentShader=XT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=HT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ry extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new q,Z_=new oe,K_=new oe;class Kn extends ry{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,i){return this.getViewBounds(e,Z_,K_),i.subVectors(K_,Z_)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(cl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Wr=-90,Zr=1;class kT extends _n{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Kn(Wr,Zr,e,i);l.layers=this.layers,this.add(l);const c=new Kn(Wr,Zr,e,i);c.layers=this.layers,this.add(c);const h=new Kn(Wr,Zr,e,i);h.layers=this.layers,this.add(h);const d=new Kn(Wr,Zr,e,i);d.layers=this.layers,this.add(d);const m=new Kn(Wr,Zr,e,i);m.layers=this.layers,this.add(m);const p=new Kn(Wr,Zr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===Qi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===wc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(g,x,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class oy extends Jn{constructor(e=[],i=io,s,l,c,h,d,m,p,_){super(e,i,s,l,c,h,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qT extends Ws{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new oy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Ks(5,5,5),c=new cs({name:"CubemapFromEquirect",uniforms:ro(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Qn,blending:os});c.uniforms.tEquirect.value=i;const h=new bn(l,c),d=i.minFilter;return i.minFilter===Ys&&(i.minFilter=Ki),new kT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Zi extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YT={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,s),y=this._getHandJoint(p,A);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],x=_.position.distanceTo(g.position),S=.02,E=.005;p.inputState.pinching&&x>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(YT)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Zi;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Ic{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=i}clone(){return new Ic(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ly extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gd=new q,jT=new q,WT=new ge;class Gs{constructor(e=new q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Gd.subVectors(s,i).cross(jT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Gd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||WT.getNormalMatrix(e),l=this.coplanarPoint(Gd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bs=new Tl,ZT=new oe(.5,.5),hc=new q;class am{constructor(e=new Gs,i=new Gs,s=new Gs,l=new Gs,c=new Gs,h=new Gs){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Qi,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],m=c[2],p=c[3],_=c[4],g=c[5],x=c[6],S=c[7],E=c[8],A=c[9],M=c[10],y=c[11],U=c[12],N=c[13],D=c[14],H=c[15];if(l[0].setComponents(p-h,S-_,y-E,H-U).normalize(),l[1].setComponents(p+h,S+_,y+E,H+U).normalize(),l[2].setComponents(p+d,S+g,y+A,H+N).normalize(),l[3].setComponents(p-d,S-g,y-A,H-N).normalize(),s)l[4].setComponents(m,x,M,D).normalize(),l[5].setComponents(p-m,S-x,y-M,H-D).normalize();else if(l[4].setComponents(p-m,S-x,y-M,H-D).normalize(),i===Qi)l[5].setComponents(p+m,S+x,y+M,H+D).normalize();else if(i===wc)l[5].setComponents(m,x,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);const i=ZT.distanceTo(e.center);return Bs.radius=.7071067811865476+i,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(hc.x=l.normal.x>0?e.max.x:e.min.x,hc.y=l.normal.y>0?e.max.y:e.min.y,hc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class uy extends Zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nc=new q,Uc=new q,Q_=new Je,ol=new Pc,dc=new Tl,Vd=new q,J_=new q;class KT extends _n{constructor(e=new In,i=new uy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Nc.fromBufferAttribute(i,l-1),Uc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Nc.distanceTo(Uc);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(l),dc.radius+=c,e.ray.intersectsSphere(dc)===!1)return;Q_.copy(l).invert(),ol.copy(e.ray).applyMatrix4(Q_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,_=s.index,x=s.attributes.position;if(_!==null){const S=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let A=S,M=E-1;A<M;A+=p){const y=_.getX(A),U=_.getX(A+1),N=pc(this,e,ol,m,y,U,A);N&&i.push(N)}if(this.isLineLoop){const A=_.getX(E-1),M=_.getX(S),y=pc(this,e,ol,m,A,M,E-1);y&&i.push(y)}}else{const S=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let A=S,M=E-1;A<M;A+=p){const y=pc(this,e,ol,m,A,A+1,A);y&&i.push(y)}if(this.isLineLoop){const A=pc(this,e,ol,m,E-1,S,E-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function pc(o,e,i,s,l,c,h){const d=o.geometry.attributes.position;if(Nc.fromBufferAttribute(d,l),Uc.fromBufferAttribute(d,c),i.distanceSqToSegment(Nc,Uc,Vd,J_)>s)return;Vd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Vd);if(!(p<e.near||p>e.far))return{distance:p,point:J_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const $_=new q,tx=new q;class QT extends KT{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)$_.fromBufferAttribute(i,l),tx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+$_.distanceTo(tx);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sm extends Zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ex=new Je,Vp=new Pc,mc=new Tl,gc=new q;class cy extends _n{constructor(e=new In,i=new sm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(l),mc.radius+=c,e.ray.intersectsSphere(mc)===!1)return;ex.copy(l).invert(),Vp.copy(e.ray).applyMatrix4(ex);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,g=s.attributes.position;if(p!==null){const x=Math.max(0,h.start),S=Math.min(p.count,h.start+h.count);for(let E=x,A=S;E<A;E++){const M=p.getX(E);gc.fromBufferAttribute(g,M),nx(gc,M,m,l,e,i,this)}}else{const x=Math.max(0,h.start),S=Math.min(g.count,h.start+h.count);for(let E=x,A=S;E<A;E++)gc.fromBufferAttribute(g,E),nx(gc,E,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function nx(o,e,i,s,l,c,h){const d=Vp.distanceSqToPoint(o);if(d<i){const m=new q;Vp.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class fy extends Jn{constructor(e,i,s=js,l,c,h,d=zi,m=zi,p,_=vl,g=1){if(_!==vl&&_!==_l)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,l,c,h,d,m,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class hy extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rm extends In{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const _=[],g=[],x=[],S=[];let E=0;const A=[],M=s/2;let y=0;U(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(S,2));function U(){const D=new q,H=new q;let B=0;const O=(i-e)/s;for(let z=0;z<=c;z++){const w=[],R=z/c,G=R*(i-e)+e;for(let X=0;X<=l;X++){const ut=X/l,gt=ut*m+d,ft=Math.sin(gt),j=Math.cos(gt);H.x=G*ft,H.y=-R*s+M,H.z=G*j,g.push(H.x,H.y,H.z),D.set(ft,O,j).normalize(),x.push(D.x,D.y,D.z),S.push(ut,1-R),w.push(E++)}A.push(w)}for(let z=0;z<l;z++)for(let w=0;w<c;w++){const R=A[w][z],G=A[w+1][z],X=A[w+1][z+1],ut=A[w][z+1];(e>0||w!==0)&&(_.push(R,G,ut),B+=3),(i>0||w!==c-1)&&(_.push(G,X,ut),B+=3)}p.addGroup(y,B,0),y+=B}function N(D){const H=E,B=new oe,O=new q;let z=0;const w=D===!0?e:i,R=D===!0?1:-1;for(let X=1;X<=l;X++)g.push(0,M*R,0),x.push(0,R,0),S.push(.5,.5),E++;const G=E;for(let X=0;X<=l;X++){const gt=X/l*m+d,ft=Math.cos(gt),j=Math.sin(gt);O.x=w*j,O.y=M*R,O.z=w*ft,g.push(O.x,O.y,O.z),x.push(0,R,0),B.x=ft*.5+.5,B.y=j*.5*R+.5,S.push(B.x,B.y),E++}for(let X=0;X<l;X++){const ut=H+X,gt=G+X;D===!0?_.push(gt,gt+1,ut):_.push(gt+1,gt,ut),z+=3}p.addGroup(y,z,D===!0?1:2),y+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ba{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=e*s[c-1];let d=0,m=c-1,p;for(;d<=m;)if(l=Math.floor(d+(m-d)/2),p=s[l]-h,p<0)d=l+1;else if(p>0)m=l-1;else{m=l;break}if(l=m,s[l]===h)return l/(c-1);const _=s[l],x=s[l+1]-_,S=(h-_)/x;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),m=i||(h.isVector2?new oe:new q);return m.copy(d).sub(h).normalize(),m}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new q,l=[],c=[],h=[],d=new q,m=new Je;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new q)}c[0]=new q,h[0]=new q;let p=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),x=Math.abs(l[0].z);_<=p&&(p=_,s.set(1,0,0)),g<=p&&(p=g,s.set(0,1,0)),x<=p&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Me(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(m.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(Me(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(m.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class dy extends ba{constructor(e=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=m}getPoint(e,i=new oe){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let m=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=m-this.aX,S=p-this.aY;m=x*_-S*g+this.aX,p=x*g+S*_+this.aY}return s.set(m,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class JT extends dy{constructor(e,i,s,l,c,h){super(e,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function om(){let o=0,e=0,i=0,s=0;function l(c,h,d,m){o=c,e=d,i=-3*c+3*h-2*d-m,s=2*c-2*h+d+m}return{initCatmullRom:function(c,h,d,m,p){l(h,d,p*(d-c),p*(m-h))},initNonuniformCatmullRom:function(c,h,d,m,p,_,g){let x=(h-c)/p-(d-c)/(p+_)+(d-h)/_,S=(d-h)/_-(m-h)/(_+g)+(m-d)/g;x*=_,S*=_,l(h,d,x,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+s*d}}}const vc=new q,Xd=new om,kd=new om,qd=new om;class Xp extends ba{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new q){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),m=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:m===0&&d===c-1&&(d=c-2,m=1);let p,_;this.closed||d>0?p=l[(d-1)%c]:(vc.subVectors(l[0],l[1]).add(l[0]),p=vc);const g=l[d%c],x=l[(d+1)%c];if(this.closed||d+2<c?_=l[(d+2)%c]:(vc.subVectors(l[c-1],l[c-2]).add(l[c-1]),_=vc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(g),S),A=Math.pow(g.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(_),S);A<1e-4&&(A=1),E<1e-4&&(E=A),M<1e-4&&(M=A),Xd.initNonuniformCatmullRom(p.x,g.x,x.x,_.x,E,A,M),kd.initNonuniformCatmullRom(p.y,g.y,x.y,_.y,E,A,M),qd.initNonuniformCatmullRom(p.z,g.z,x.z,_.z,E,A,M)}else this.curveType==="catmullrom"&&(Xd.initCatmullRom(p.x,g.x,x.x,_.x,this.tension),kd.initCatmullRom(p.y,g.y,x.y,_.y,this.tension),qd.initCatmullRom(p.z,g.z,x.z,_.z,this.tension));return s.set(Xd.calc(m),kd.calc(m),qd.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new q().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ix(o,e,i,s,l){const c=(s-e)*.5,h=(l-i)*.5,d=o*o,m=o*d;return(2*i-2*s+c+h)*m+(-3*i+3*s-2*c-h)*d+c*o+i}function $T(o,e){const i=1-o;return i*i*e}function t1(o,e){return 2*(1-o)*o*e}function e1(o,e){return o*o*e}function hl(o,e,i,s){return $T(o,e)+t1(o,i)+e1(o,s)}function n1(o,e){const i=1-o;return i*i*i*e}function i1(o,e){const i=1-o;return 3*i*i*o*e}function a1(o,e){return 3*(1-o)*o*o*e}function s1(o,e){return o*o*o*e}function dl(o,e,i,s,l){return n1(o,e)+i1(o,i)+a1(o,s)+s1(o,l)}class r1 extends ba{constructor(e=new oe,i=new oe,s=new oe,l=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new oe){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(dl(e,l.x,c.x,h.x,d.x),dl(e,l.y,c.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class o1 extends ba{constructor(e=new q,i=new q,s=new q,l=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new q){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(dl(e,l.x,c.x,h.x,d.x),dl(e,l.y,c.y,h.y,d.y),dl(e,l.z,c.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l1 extends ba{constructor(e=new oe,i=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new oe){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new oe){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class u1 extends ba{constructor(e=new q,i=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new q){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new q){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c1 extends ba{constructor(e=new oe,i=new oe,s=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new oe){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(hl(e,l.x,c.x,h.x),hl(e,l.y,c.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class py extends ba{constructor(e=new q,i=new q,s=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new q){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(hl(e,l.x,c.x,h.x),hl(e,l.y,c.y,h.y),hl(e,l.z,c.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class f1 extends ba{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new oe){const s=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,m=l[h===0?h:h-1],p=l[h],_=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(ix(d,m.x,p.x,_.x,g.x),ix(d,m.y,p.y,_.y,g.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new oe().fromArray(l))}return this}}var h1=Object.freeze({__proto__:null,ArcCurve:JT,CatmullRomCurve3:Xp,CubicBezierCurve:r1,CubicBezierCurve3:o1,EllipseCurve:dy,LineCurve:l1,LineCurve3:u1,QuadraticBezierCurve:c1,QuadraticBezierCurve3:py,SplineCurve:f1});class bl extends In{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,_=m+1,g=e/d,x=i/m,S=[],E=[],A=[],M=[];for(let y=0;y<_;y++){const U=y*x-h;for(let N=0;N<p;N++){const D=N*g-c;E.push(D,-U,0),A.push(0,0,1),M.push(N/d),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let U=0;U<d;U++){const N=U+p*y,D=U+p*(y+1),H=U+1+p*(y+1),B=U+1+p*y;S.push(N,D,B),S.push(D,H,B)}this.setIndex(S),this.setAttribute("position",new an(E,3)),this.setAttribute("normal",new an(A,3)),this.setAttribute("uv",new an(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bc extends In{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],m=[],p=[],_=new q,g=new q,x=new q;for(let S=0;S<=s;S++)for(let E=0;E<=l;E++){const A=E/l*c,M=S/s*Math.PI*2;g.x=(e+i*Math.cos(M))*Math.cos(A),g.y=(e+i*Math.cos(M))*Math.sin(A),g.z=i*Math.sin(M),d.push(g.x,g.y,g.z),_.x=e*Math.cos(A),_.y=e*Math.sin(A),x.subVectors(g,_).normalize(),m.push(x.x,x.y,x.z),p.push(E/l),p.push(S/s)}for(let S=1;S<=s;S++)for(let E=1;E<=l;E++){const A=(l+1)*S+E-1,M=(l+1)*(S-1)+E-1,y=(l+1)*(S-1)+E,U=(l+1)*S+E;h.push(A,M,U),h.push(M,y,U)}this.setIndex(h),this.setAttribute("position",new an(d,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lm extends In{constructor(e=1,i=.4,s=64,l=8,c=2,h=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:s,radialSegments:l,p:c,q:h},s=Math.floor(s),l=Math.floor(l);const d=[],m=[],p=[],_=[],g=new q,x=new q,S=new q,E=new q,A=new q,M=new q,y=new q;for(let N=0;N<=s;++N){const D=N/s*c*Math.PI*2;U(D,c,h,e,S),U(D+.01,c,h,e,E),M.subVectors(E,S),y.addVectors(E,S),A.crossVectors(M,y),y.crossVectors(A,M),A.normalize(),y.normalize();for(let H=0;H<=l;++H){const B=H/l*Math.PI*2,O=-i*Math.cos(B),z=i*Math.sin(B);g.x=S.x+(O*y.x+z*A.x),g.y=S.y+(O*y.y+z*A.y),g.z=S.z+(O*y.z+z*A.z),m.push(g.x,g.y,g.z),x.subVectors(g,S).normalize(),p.push(x.x,x.y,x.z),_.push(N/s),_.push(H/l)}}for(let N=1;N<=s;N++)for(let D=1;D<=l;D++){const H=(l+1)*(N-1)+(D-1),B=(l+1)*N+(D-1),O=(l+1)*N+D,z=(l+1)*(N-1)+D;d.push(H,B,z),d.push(B,O,z)}this.setIndex(d),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(_,2));function U(N,D,H,B,O){const z=Math.cos(N),w=Math.sin(N),R=H/D*N,G=Math.cos(R);O.x=B*(2+G)*.5*z,O.y=B*(2+G)*w*.5,O.z=B*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Lc extends In{constructor(e=new py(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),i=64,s=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:s,radialSegments:l,closed:c};const h=e.computeFrenetFrames(i,c);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new q,m=new q,p=new oe;let _=new q;const g=[],x=[],S=[],E=[];A(),this.setIndex(E),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(S,2));function A(){for(let N=0;N<i;N++)M(N);M(c===!1?i:0),U(),y()}function M(N){_=e.getPointAt(N/i,_);const D=h.normals[N],H=h.binormals[N];for(let B=0;B<=l;B++){const O=B/l*Math.PI*2,z=Math.sin(O),w=-Math.cos(O);m.x=w*D.x+z*H.x,m.y=w*D.y+z*H.y,m.z=w*D.z+z*H.z,m.normalize(),x.push(m.x,m.y,m.z),d.x=_.x+s*m.x,d.y=_.y+s*m.y,d.z=_.z+s*m.z,g.push(d.x,d.y,d.z)}}function y(){for(let N=1;N<=i;N++)for(let D=1;D<=l;D++){const H=(l+1)*(N-1)+(D-1),B=(l+1)*N+(D-1),O=(l+1)*N+D,z=(l+1)*(N-1)+D;E.push(H,B,z),E.push(B,O,z)}}function U(){for(let N=0;N<=i;N++)for(let D=0;D<=l;D++)p.x=N/i,p.y=D/l,S.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Lc(new h1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class pl extends Zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qx,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class d1 extends Zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=WE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class p1 extends Zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class um extends _n{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class my extends um{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Yd=new Je,ax=new q,sx=new q;class gy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new am,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;ax.setFromMatrixPosition(e.matrixWorld),i.position.copy(ax),sx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(sx),i.updateMatrixWorld(),Yd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rx=new Je,ll=new q,jd=new q;class m1 extends gy{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),ll.setFromMatrixPosition(e.matrixWorld),s.position.copy(ll),jd.copy(s.position),jd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(jd),s.updateMatrixWorld(),l.makeTranslation(-ll.x,-ll.y,-ll.z),rx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rx,s.coordinateSystem,s.reversedDepth)}}class kp extends um{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new m1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vy extends ry{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class g1 extends gy{constructor(){super(new vy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class v1 extends um{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new g1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _1 extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class _y{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}const ox=new Je;class x1{constructor(e,i,s=0,l=1/0){this.ray=new Pc(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ox.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ox),this}intersectObject(e,i=!0,s=[]){return qp(e,this,s,i),s.sort(lx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)qp(e[l],this,s,i);return s.sort(lx),s}}function lx(o,e){return o.distance-e.distance}function qp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)qp(c[h],e,i,!0)}}class y1 extends QT{constructor(e=10,i=10,s=4473924,l=8947848){s=new Ee(s),l=new Ee(l);const c=i/2,h=e/i,d=e/2,m=[],p=[];for(let x=0,S=0,E=-d;x<=i;x++,E+=h){m.push(-d,0,E,d,0,E),m.push(E,0,-d,E,0,d);const A=x===c?s:l;A.toArray(p,S),S+=3,A.toArray(p,S),S+=3,A.toArray(p,S),S+=3,A.toArray(p,S),S+=3}const _=new In;_.setAttribute("position",new an(m,3)),_.setAttribute("color",new an(p,3));const g=new uy({vertexColors:!0,toneMapped:!1});super(_,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function ux(o,e,i,s){const l=S1(s);switch(i){case jx:return o*e;case Zx:return o*e/l.components*l.byteLength;case Jp:return o*e/l.components*l.byteLength;case Kx:return o*e*2/l.components*l.byteLength;case $p:return o*e*2/l.components*l.byteLength;case Wx:return o*e*3/l.components*l.byteLength;case Oi:return o*e*4/l.components*l.byteLength;case tm:return o*e*4/l.components*l.byteLength;case Ec:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bc:case Ac:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:case vp:return Math.max(o,16)*Math.max(e,8)/4;case pp:case gp:return Math.max(o,8)*Math.max(e,8)/2;case _p:case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case zp:case Pp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function S1(o){switch(o){case Ji:case Xx:return{byteLength:1,components:1};case ml:case kx:case Sl:return{byteLength:2,components:1};case Kp:case Qp:return{byteLength:2,components:4};case js:case Zp:case Ea:return{byteLength:4,components:1};case qx:case Yx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);function xy(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function M1(o){const e=new WeakMap;function i(d,m){const p=d.array,_=d.usage,g=p.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,p,_),d.onUploadCallback();let S;if(p instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=o.SHORT;else if(p instanceof Uint32Array)S=o.UNSIGNED_INT;else if(p instanceof Int32Array)S=o.INT;else if(p instanceof Int8Array)S=o.BYTE;else if(p instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,m,p){const _=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,_);else{g.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<g.length;S++){const E=g[x],A=g[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,g[x]=A)}g.length=x+1;for(let S=0,E=g.length;S<E;S++){const A=g[S];o.bufferSubData(p,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,D1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,P1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,I1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Y1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,W1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$1="gl_FragColor = linearToOutputTexel( gl_FragColor );",tb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ob=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_b=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ub=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ob=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,SA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,DA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,NA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,PA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,IA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,GA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,XA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ve={alphahash_fragment:E1,alphahash_pars_fragment:T1,alphamap_fragment:b1,alphamap_pars_fragment:A1,alphatest_fragment:R1,alphatest_pars_fragment:C1,aomap_fragment:w1,aomap_pars_fragment:D1,batching_pars_vertex:N1,batching_vertex:U1,begin_vertex:L1,beginnormal_vertex:O1,bsdfs:z1,iridescence_fragment:P1,bumpmap_pars_fragment:I1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:G1,color_fragment:V1,color_pars_fragment:X1,color_pars_vertex:k1,color_vertex:q1,common:Y1,cube_uv_reflection_fragment:j1,defaultnormal_vertex:W1,displacementmap_pars_vertex:Z1,displacementmap_vertex:K1,emissivemap_fragment:Q1,emissivemap_pars_fragment:J1,colorspace_fragment:$1,colorspace_pars_fragment:tb,envmap_fragment:eb,envmap_common_pars_fragment:nb,envmap_pars_fragment:ib,envmap_pars_vertex:ab,envmap_physical_pars_fragment:mb,envmap_vertex:sb,fog_vertex:rb,fog_pars_vertex:ob,fog_fragment:lb,fog_pars_fragment:ub,gradientmap_pars_fragment:cb,lightmap_pars_fragment:fb,lights_lambert_fragment:hb,lights_lambert_pars_fragment:db,lights_pars_begin:pb,lights_toon_fragment:gb,lights_toon_pars_fragment:vb,lights_phong_fragment:_b,lights_phong_pars_fragment:xb,lights_physical_fragment:yb,lights_physical_pars_fragment:Sb,lights_fragment_begin:Mb,lights_fragment_maps:Eb,lights_fragment_end:Tb,logdepthbuf_fragment:bb,logdepthbuf_pars_fragment:Ab,logdepthbuf_pars_vertex:Rb,logdepthbuf_vertex:Cb,map_fragment:wb,map_pars_fragment:Db,map_particle_fragment:Nb,map_particle_pars_fragment:Ub,metalnessmap_fragment:Lb,metalnessmap_pars_fragment:Ob,morphinstance_vertex:zb,morphcolor_vertex:Pb,morphnormal_vertex:Ib,morphtarget_pars_vertex:Bb,morphtarget_vertex:Fb,normal_fragment_begin:Hb,normal_fragment_maps:Gb,normal_pars_fragment:Vb,normal_pars_vertex:Xb,normal_vertex:kb,normalmap_pars_fragment:qb,clearcoat_normal_fragment_begin:Yb,clearcoat_normal_fragment_maps:jb,clearcoat_pars_fragment:Wb,iridescence_pars_fragment:Zb,opaque_fragment:Kb,packing:Qb,premultiplied_alpha_fragment:Jb,project_vertex:$b,dithering_fragment:tA,dithering_pars_fragment:eA,roughnessmap_fragment:nA,roughnessmap_pars_fragment:iA,shadowmap_pars_fragment:aA,shadowmap_pars_vertex:sA,shadowmap_vertex:rA,shadowmask_pars_fragment:oA,skinbase_vertex:lA,skinning_pars_vertex:uA,skinning_vertex:cA,skinnormal_vertex:fA,specularmap_fragment:hA,specularmap_pars_fragment:dA,tonemapping_fragment:pA,tonemapping_pars_fragment:mA,transmission_fragment:gA,transmission_pars_fragment:vA,uv_pars_fragment:_A,uv_pars_vertex:xA,uv_vertex:yA,worldpos_vertex:SA,background_vert:MA,background_frag:EA,backgroundCube_vert:TA,backgroundCube_frag:bA,cube_vert:AA,cube_frag:RA,depth_vert:CA,depth_frag:wA,distanceRGBA_vert:DA,distanceRGBA_frag:NA,equirect_vert:UA,equirect_frag:LA,linedashed_vert:OA,linedashed_frag:zA,meshbasic_vert:PA,meshbasic_frag:IA,meshlambert_vert:BA,meshlambert_frag:FA,meshmatcap_vert:HA,meshmatcap_frag:GA,meshnormal_vert:VA,meshnormal_frag:XA,meshphong_vert:kA,meshphong_frag:qA,meshphysical_vert:YA,meshphysical_frag:jA,meshtoon_vert:WA,meshtoon_frag:ZA,points_vert:KA,points_frag:QA,shadow_vert:JA,shadow_frag:$A,sprite_vert:tR,sprite_frag:eR},Gt={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Wi={basic:{uniforms:kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:kn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:kn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:kn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:kn([Gt.points,Gt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:kn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:kn([Gt.common,Gt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:kn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:kn([Gt.sprite,Gt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:kn([Gt.common,Gt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:kn([Gt.lights,Gt.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Wi.physical={uniforms:kn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const _c={r:0,b:0,g:0},Fs=new $i,nR=new Je;function iR(o,e,i,s,l,c,h){const d=new Ee(0);let m=c===!0?0:1,p,_,g=null,x=0,S=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function A(N){let D=!1;const H=E(N);H===null?y(d,m):H&&H.isColor&&(y(H,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,D){const H=E(D);H&&(H.isCubeTexture||H.mapping===zc)?(_===void 0&&(_=new bn(new Ks(1,1,1),new cs({name:"BackgroundCubeMaterial",uniforms:ro(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,O,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Fs.copy(D.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(nR.makeRotationFromEuler(Fs)),_.material.toneMapped=Le.getTransfer(H.colorSpace)!==ke,(g!==H||x!==H.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,g=H,x=H.version,S=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(p===void 0&&(p=new bn(new bl(2,2),new cs({name:"BackgroundMaterial",uniforms:ro(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=H,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Le.getTransfer(H.colorSpace)!==ke,H.matrixAutoUpdate===!0&&H.updateMatrix(),p.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||x!==H.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,g=H,x=H.version,S=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function y(N,D){N.getRGB(_c,sy(o)),s.buffers.color.setClear(_c.r,_c.g,_c.b,D,h)}function U(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),m=D,y(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(N){m=N,y(d,m)},render:A,addToRenderList:M,dispose:U}}function aR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(R,G,X,ut,gt){let ft=!1;const j=g(ut,X,G);c!==j&&(c=j,p(c.object)),ft=S(R,ut,X,gt),ft&&E(R,ut,X,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,D(R,G,X,ut),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function m(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function g(R,G,X){const ut=X.wireframe===!0;let gt=s[R.id];gt===void 0&&(gt={},s[R.id]=gt);let ft=gt[G.id];ft===void 0&&(ft={},gt[G.id]=ft);let j=ft[ut];return j===void 0&&(j=x(m()),ft[ut]=j),j}function x(R){const G=[],X=[],ut=[];for(let gt=0;gt<i;gt++)G[gt]=0,X[gt]=0,ut[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:ut,object:R,attributes:{},index:null}}function S(R,G,X,ut){const gt=c.attributes,ft=G.attributes;let j=0;const ot=X.getAttributes();for(const Z in ot)if(ot[Z].location>=0){const Et=gt[Z];let Vt=ft[Z];if(Vt===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Vt=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Vt=R.instanceColor)),Et===void 0||Et.attribute!==Vt||Vt&&Et.data!==Vt.data)return!0;j++}return c.attributesNum!==j||c.index!==ut}function E(R,G,X,ut){const gt={},ft=G.attributes;let j=0;const ot=X.getAttributes();for(const Z in ot)if(ot[Z].location>=0){let Et=ft[Z];Et===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Et=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Et=R.instanceColor));const Vt={};Vt.attribute=Et,Et&&Et.data&&(Vt.data=Et.data),gt[Z]=Vt,j++}c.attributes=gt,c.attributesNum=j,c.index=ut}function A(){const R=c.newAttributes;for(let G=0,X=R.length;G<X;G++)R[G]=0}function M(R){y(R,0)}function y(R,G){const X=c.newAttributes,ut=c.enabledAttributes,gt=c.attributeDivisors;X[R]=1,ut[R]===0&&(o.enableVertexAttribArray(R),ut[R]=1),gt[R]!==G&&(o.vertexAttribDivisor(R,G),gt[R]=G)}function U(){const R=c.newAttributes,G=c.enabledAttributes;for(let X=0,ut=G.length;X<ut;X++)G[X]!==R[X]&&(o.disableVertexAttribArray(X),G[X]=0)}function N(R,G,X,ut,gt,ft,j){j===!0?o.vertexAttribIPointer(R,G,X,gt,ft):o.vertexAttribPointer(R,G,X,ut,gt,ft)}function D(R,G,X,ut){A();const gt=ut.attributes,ft=X.getAttributes(),j=G.defaultAttributeValues;for(const ot in ft){const Z=ft[ot];if(Z.location>=0){let St=gt[ot];if(St===void 0&&(ot==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),ot==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),St!==void 0){const Et=St.normalized,Vt=St.itemSize,se=e.get(St);if(se===void 0)continue;const me=se.buffer,F=se.type,pt=se.bytesPerElement,tt=F===o.INT||F===o.UNSIGNED_INT||St.gpuType===Zp;if(St.isInterleavedBufferAttribute){const at=St.data,At=at.stride,st=St.offset;if(at.isInstancedInterleavedBuffer){for(let mt=0;mt<Z.locationSize;mt++)y(Z.location+mt,at.meshPerAttribute);R.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let mt=0;mt<Z.locationSize;mt++)M(Z.location+mt);o.bindBuffer(o.ARRAY_BUFFER,me);for(let mt=0;mt<Z.locationSize;mt++)N(Z.location+mt,Vt/Z.locationSize,F,Et,At*pt,(st+Vt/Z.locationSize*mt)*pt,tt)}else{if(St.isInstancedBufferAttribute){for(let at=0;at<Z.locationSize;at++)y(Z.location+at,St.meshPerAttribute);R.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let at=0;at<Z.locationSize;at++)M(Z.location+at);o.bindBuffer(o.ARRAY_BUFFER,me);for(let at=0;at<Z.locationSize;at++)N(Z.location+at,Vt/Z.locationSize,F,Et,Vt*pt,Vt/Z.locationSize*at*pt,tt)}}else if(j!==void 0){const Et=j[ot];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(Z.location,Et);break;case 3:o.vertexAttrib3fv(Z.location,Et);break;case 4:o.vertexAttrib4fv(Z.location,Et);break;default:o.vertexAttrib1fv(Z.location,Et)}}}}U()}function H(){z();for(const R in s){const G=s[R];for(const X in G){const ut=G[X];for(const gt in ut)_(ut[gt].object),delete ut[gt];delete G[X]}delete s[R]}}function B(R){if(s[R.id]===void 0)return;const G=s[R.id];for(const X in G){const ut=G[X];for(const gt in ut)_(ut[gt].object),delete ut[gt];delete G[X]}delete s[R.id]}function O(R){for(const G in s){const X=s[G];if(X[R.id]===void 0)continue;const ut=X[R.id];for(const gt in ut)_(ut[gt].object),delete ut[gt];delete X[R.id]}}function z(){w(),h=!0,c!==l&&(c=l,p(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:w,dispose:H,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:M,disableUnusedAttributes:U}}function sR(o,e,i){let s;function l(p){s=p}function c(p,_){o.drawArrays(s,p,_),i.update(_,s,1)}function h(p,_,g){g!==0&&(o.drawArraysInstanced(s,p,_,g),i.update(_,s,g))}function d(p,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,_,0,g);let S=0;for(let E=0;E<g;E++)S+=_[E];i.update(S,s,1)}function m(p,_,g,x){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)h(p[E],_[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(s,p,0,_,0,x,0,g);let E=0;for(let A=0;A<g;A++)E+=_[A]*x[A];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function rR(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Oi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const z=O===Sl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Ji&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ea&&!z)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:H,maxSamples:B}}function oR(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Gs,d=new ge,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const S=g.length!==0||x||s!==0||l;return l=x,s=g.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,S){const E=g.clippingPlanes,A=g.clipIntersection,M=g.clipShadows,y=o.get(g);if(!l||E===null||E.length===0||c&&!M)c?_(null):p();else{const U=c?0:s,N=U*4;let D=y.clippingState||null;m.value=D,D=_(E,x,N,S);for(let H=0;H!==N;++H)D[H]=i[H];y.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,x,S,E){const A=g!==null?g.length:0;let M=null;if(A!==0){if(M=m.value,E!==!0||M===null){const y=S+A*4,U=x.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let N=0,D=S;N!==A;++N,D+=4)h.copy(g[N]).applyMatrix4(U,d),h.normal.toArray(M,D),M[D+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function lR(o){let e=new WeakMap;function i(h,d){return d===cp?h.mapping=io:d===fp&&(h.mapping=ao),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===cp||d===fp)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new qT(m.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const $r=4,cx=[.125,.215,.35,.446,.526,.582],ks=20,Wd=new vy,fx=new Ee;let Zd=null,Kd=0,Qd=0,Jd=!1;const Vs=(1+Math.sqrt(5))/2,Kr=1/Vs,hx=[new q(-Vs,Kr,0),new q(Vs,Kr,0),new q(-Kr,0,Vs),new q(Kr,0,Vs),new q(0,Vs,-Kr),new q(0,Vs,Kr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],uR=new q;class dx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=uR}=c;Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zd,Kd,Qd),this._renderer.xr.enabled=Jd,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===io||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Sl,format:Oi,colorSpace:so,depthBuffer:!1},l=px(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=px(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cR(c)),this._blurMaterial=fR(c,e,i)}return l}_compileMaterial(e){const i=new bn(this._lodPlanes[0],e);this._renderer.compile(i,Wd)}_sceneToCubeUV(e,i,s,l,c){const m=new Kn(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,S=g.toneMapping;g.getClearColor(fx),g.toneMapping=ls,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const A=new ny({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),M=new bn(new Ks,A);let y=!1;const U=e.background;U?U.isColor&&(A.color.copy(U),e.background=null,y=!0):(A.color.copy(fx),y=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+_[N],c.y,c.z)):D===1?(m.up.set(0,0,p[N]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+_[N],c.z)):(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+_[N]));const H=this._cubeSize;xc(l,D*H,N>2?H:0,H,H),g.setRenderTarget(l),y&&g.render(M,m),g.render(e,m)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=S,g.autoClear=x,e.background=U}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===io||e.mapping===ao;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=gx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new bn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;xc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,Wd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=hx[(l-c-1)%hx.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new bn(this._lodPlanes[l],p),x=p.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*ks-1),A=c/E,M=isFinite(c)?1+Math.floor(_*A):ks;M>ks&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ks}`);const y=[];let U=0;for(let O=0;O<ks;++O){const z=O/A,w=Math.exp(-z*z/2);y.push(w),O===0?U+=w:O<M&&(U+=2*w)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=E,x.mipInt.value=N-s;const D=this._sizeLods[l],H=3*D*(l>N-$r?l-N+$r:0),B=4*(this._cubeSize-D);xc(i,H,B,3*D,2*D),m.setRenderTarget(i),m.render(g,Wd)}}function cR(o){const e=[],i=[],s=[];let l=o;const c=o-$r+1+cx.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-$r?m=cx[h-o+$r-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),_=-p,g=1+p,x=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,E=6,A=3,M=2,y=1,U=new Float32Array(A*E*S),N=new Float32Array(M*E*S),D=new Float32Array(y*E*S);for(let B=0;B<S;B++){const O=B%3*2/3-1,z=B>2?0:-1,w=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];U.set(w,A*E*B),N.set(x,M*E*B);const R=[B,B,B,B,B,B];D.set(R,y*E*B)}const H=new In;H.setAttribute("position",new Mi(U,A)),H.setAttribute("uv",new Mi(N,M)),H.setAttribute("faceIndex",new Mi(D,y)),e.push(H),l>$r&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function px(o,e,i){const s=new Ws(o,e,i);return s.texture.mapping=zc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function xc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function fR(o,e,i){const s=new Float32Array(ks),l=new q(0,1,0);return new cs({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function mx(){return new cs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function gx(){return new cs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function cm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===cp||m===fp,_=m===io||m===ao;if(p||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new dx(o)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return p&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new dx(o)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let m=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function dR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&yl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function pR(o,e,i,s){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const S=c.get(x);S&&(e.remove(S),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(g){const x=g.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function p(g){const x=[],S=g.index,E=g.attributes.position;let A=0;if(S!==null){const U=S.array;A=S.version;for(let N=0,D=U.length;N<D;N+=3){const H=U[N+0],B=U[N+1],O=U[N+2];x.push(H,B,B,O,O,H)}}else if(E!==void 0){const U=E.array;A=E.version;for(let N=0,D=U.length/3-1;N<D;N+=3){const H=N+0,B=N+1,O=N+2;x.push(H,B,B,O,O,H)}}else return;const M=new($x(x)?ay:iy)(x,1);M.version=A;const y=c.get(g);y&&e.remove(y),c.set(g,M)}function _(g){const x=c.get(g);if(x){const S=g.index;S!==null&&x.version<S.version&&p(g)}else p(g);return c.get(g)}return{get:d,update:m,getWireframeAttribute:_}}function mR(o,e,i){let s;function l(x){s=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function m(x,S){o.drawElements(s,S,c,x*h),i.update(S,s,1)}function p(x,S,E){E!==0&&(o.drawElementsInstanced(s,S,c,x*h,E),i.update(S,s,E))}function _(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,x,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function g(x,S,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)p(x[y]/h,S[y],A[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,x,0,A,0,E);let y=0;for(let U=0;U<E;U++)y+=S[U]*A[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function gR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function vR(o,e,i){const s=new WeakMap,l=new qe;function c(h,d,m){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let R=function(){z.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var S=R;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),M===!0&&(D=3);let H=d.attributes.position.count*D,B=1;H>e.maxTextureSize&&(B=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const O=new Float32Array(H*B*4*g),z=new ty(O,H,B,g);z.type=Ea,z.needsUpdate=!0;const w=D*4;for(let G=0;G<g;G++){const X=y[G],ut=U[G],gt=N[G],ft=H*B*4*G;for(let j=0;j<X.count;j++){const ot=j*w;E===!0&&(l.fromBufferAttribute(X,j),O[ft+ot+0]=l.x,O[ft+ot+1]=l.y,O[ft+ot+2]=l.z,O[ft+ot+3]=0),A===!0&&(l.fromBufferAttribute(ut,j),O[ft+ot+4]=l.x,O[ft+ot+5]=l.y,O[ft+ot+6]=l.z,O[ft+ot+7]=0),M===!0&&(l.fromBufferAttribute(gt,j),O[ft+ot+8]=l.x,O[ft+ot+9]=l.y,O[ft+ot+10]=l.z,O[ft+ot+11]=gt.itemSize===4?l.w:1)}}x={count:g,texture:z,size:new oe(H,B)},s.set(d,x),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<p.length;M++)E+=p[M];const A=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function _R(o,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,_=m.geometry,g=e.get(m,_);if(l.get(g)!==p&&(e.update(g),l.set(g,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return g}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const yy=new Jn,vx=new fy(1,1),Sy=new ty,My=new CT,Ey=new oy,_x=[],xx=[],yx=new Float32Array(16),Sx=new Float32Array(9),Mx=new Float32Array(4);function uo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=_x[l];if(c===void 0&&(c=new Float32Array(l),_x[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function xn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Fc(o,e){let i=xx[e];i===void 0&&(i=new Int32Array(e),xx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function xR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function ER(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;Mx.set(s),o.uniformMatrix2fv(this.addr,!1,Mx),yn(i,s)}}function TR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;Sx.set(s),o.uniformMatrix3fv(this.addr,!1,Sx),yn(i,s)}}function bR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;yx.set(s),o.uniformMatrix4fv(this.addr,!1,yx),yn(i,s)}}function AR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function DR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function OR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(vx.compareFunction=Jx,c=vx):c=yy,i.setTexture2D(e||c,l)}function zR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||My,l)}function PR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Ey,l)}function IR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Sy,l)}function BR(o){switch(o){case 5126:return xR;case 35664:return yR;case 35665:return SR;case 35666:return MR;case 35674:return ER;case 35675:return TR;case 35676:return bR;case 5124:case 35670:return AR;case 35667:case 35671:return RR;case 35668:case 35672:return CR;case 35669:case 35673:return wR;case 5125:return DR;case 36294:return NR;case 36295:return UR;case 36296:return LR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return zR;case 35680:case 36300:case 36308:case 36293:return PR;case 36289:case 36303:case 36311:case 36292:return IR}}function FR(o,e){o.uniform1fv(this.addr,e)}function HR(o,e){const i=uo(e,this.size,2);o.uniform2fv(this.addr,i)}function GR(o,e){const i=uo(e,this.size,3);o.uniform3fv(this.addr,i)}function VR(o,e){const i=uo(e,this.size,4);o.uniform4fv(this.addr,i)}function XR(o,e){const i=uo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function kR(o,e){const i=uo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function qR(o,e){const i=uo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function YR(o,e){o.uniform1iv(this.addr,e)}function jR(o,e){o.uniform2iv(this.addr,e)}function WR(o,e){o.uniform3iv(this.addr,e)}function ZR(o,e){o.uniform4iv(this.addr,e)}function KR(o,e){o.uniform1uiv(this.addr,e)}function QR(o,e){o.uniform2uiv(this.addr,e)}function JR(o,e){o.uniform3uiv(this.addr,e)}function $R(o,e){o.uniform4uiv(this.addr,e)}function t2(o,e,i){const s=this.cache,l=e.length,c=Fc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||yy,c[h])}function e2(o,e,i){const s=this.cache,l=e.length,c=Fc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||My,c[h])}function n2(o,e,i){const s=this.cache,l=e.length,c=Fc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Ey,c[h])}function i2(o,e,i){const s=this.cache,l=e.length,c=Fc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Sy,c[h])}function a2(o){switch(o){case 5126:return FR;case 35664:return HR;case 35665:return GR;case 35666:return VR;case 35674:return XR;case 35675:return kR;case 35676:return qR;case 5124:case 35670:return YR;case 35667:case 35671:return jR;case 35668:case 35672:return WR;case 35669:case 35673:return ZR;case 5125:return KR;case 36294:return QR;case 36295:return JR;case 36296:return $R;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}class s2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=BR(i.type)}}class r2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=a2(i.type)}}class o2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const $d=/(\w+)(\])?(\[|\.)?/g;function Ex(o,e){o.seq.push(e),o.map[e.id]=e}function l2(o,e,i){const s=o.name,l=s.length;for($d.lastIndex=0;;){const c=$d.exec(s),h=$d.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){Ex(i,p===void 0?new s2(d,o,e):new r2(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new o2(d),Ex(i,g)),i=g}}}class Rc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);l2(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Tx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const u2=37297;let c2=0;function f2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const bx=new ge;function h2(o){Le._getMatrix(bx,Le.workingColorSpace,o);const e=`mat3( ${bx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Cc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ax(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+f2(o.getShaderSource(e),d)}else return c}function d2(o,e){const i=h2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function p2(o,e){let i;switch(e){case GE:i="Linear";break;case VE:i="Reinhard";break;case XE:i="Cineon";break;case Gx:i="ACESFilmic";break;case qE:i="AgX";break;case YE:i="Neutral";break;case kE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yc=new q;function m2(){Le.getLuminanceCoefficients(yc);const o=yc.x.toFixed(4),e=yc.y.toFixed(4),i=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function v2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function _2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function ul(o){return o!==""}function Rx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(o){return o.replace(x2,S2)}const y2=new Map;function S2(o,e){let i=ve[e];if(i===void 0){const s=y2.get(e);if(s!==void 0)i=ve[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Yp(i)}const M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wx(o){return o.replace(M2,E2)}function E2(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Dx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function T2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Bx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Fx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Sa&&(e="SHADOWMAP_TYPE_VSM"),e}function b2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case io:case ao:e="ENVMAP_TYPE_CUBE";break;case zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A2(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===ao&&(e="ENVMAP_MODE_REFRACTION"),e}function R2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Hx:e="ENVMAP_BLENDING_MULTIPLY";break;case FE:e="ENVMAP_BLENDING_MIX";break;case HE:e="ENVMAP_BLENDING_ADD";break}return e}function C2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function w2(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=T2(i),p=b2(i),_=A2(i),g=R2(i),x=C2(i),S=g2(i),E=v2(c),A=l.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ul).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ul).join(`
`),y.length>0&&(y+=`
`)):(M=[Dx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),y=[Dx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ls?"#define TONE_MAPPING":"",i.toneMapping!==ls?ve.tonemapping_pars_fragment:"",i.toneMapping!==ls?p2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,d2("linearToOutputTexel",i.outputColorSpace),m2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ul).join(`
`)),h=Yp(h),h=Rx(h,i),h=Cx(h,i),d=Yp(d),d=Rx(d,i),d=Cx(d,i),h=wx(h),d=wx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===U_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===U_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=U+M+h,D=U+y+d,H=Tx(l,l.VERTEX_SHADER,N),B=Tx(l,l.FRAGMENT_SHADER,D);l.attachShader(A,H),l.attachShader(A,B),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(G){if(o.debug.checkShaderErrors){const X=l.getProgramInfoLog(A)||"",ut=l.getShaderInfoLog(H)||"",gt=l.getShaderInfoLog(B)||"",ft=X.trim(),j=ut.trim(),ot=gt.trim();let Z=!0,St=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,H,B);else{const Et=Ax(l,H,"vertex"),Vt=Ax(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ft+`
`+Et+`
`+Vt)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(j===""||ot==="")&&(St=!1);St&&(G.diagnostics={runnable:Z,programLog:ft,vertexShader:{log:j,prefix:M},fragmentShader:{log:ot,prefix:y}})}l.deleteShader(H),l.deleteShader(B),z=new Rc(l,A),w=_2(l,A)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,u2)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=H,this.fragmentShader=B,this}let D2=0;class N2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new U2(e),i.set(e,s)),s}}class U2{constructor(e){this.id=D2++,this.code=e,this.usedTimes=0}}function L2(o,e,i,s,l,c,h){const d=new im,m=new N2,p=new Set,_=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return p.add(w),w===0?"uv":`uv${w}`}function M(w,R,G,X,ut){const gt=X.fog,ft=ut.geometry,j=w.isMeshStandardMaterial?X.environment:null,ot=(w.isMeshStandardMaterial?i:e).get(w.envMap||j),Z=ot&&ot.mapping===zc?ot.image.height:null,St=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const Et=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Vt=Et!==void 0?Et.length:0;let se=0;ft.morphAttributes.position!==void 0&&(se=1),ft.morphAttributes.normal!==void 0&&(se=2),ft.morphAttributes.color!==void 0&&(se=3);let me,F,pt,tt;if(St){const Ae=Wi[St];me=Ae.vertexShader,F=Ae.fragmentShader}else me=w.vertexShader,F=w.fragmentShader,m.update(w),pt=m.getVertexShaderID(w),tt=m.getFragmentShaderID(w);const at=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),st=ut.isInstancedMesh===!0,mt=ut.isBatchedMesh===!0,ht=!!w.map,Tt=!!w.matcap,I=!!ot,et=!!w.aoMap,Ct=!!w.lightMap,Dt=!!w.bumpMap,Nt=!!w.normalMap,te=!!w.displacementMap,kt=!!w.emissiveMap,ue=!!w.metalnessMap,Ye=!!w.roughnessMap,We=w.anisotropy>0,L=w.clearcoat>0,b=w.dispersion>0,rt=w.iridescence>0,xt=w.sheen>0,bt=w.transmission>0,vt=We&&!!w.anisotropyMap,jt=L&&!!w.clearcoatMap,Ot=L&&!!w.clearcoatNormalMap,Qt=L&&!!w.clearcoatRoughnessMap,$t=rt&&!!w.iridescenceMap,Ut=rt&&!!w.iridescenceThicknessMap,Bt=xt&&!!w.sheenColorMap,re=xt&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,Ft=!!w.specularColorMap,he=!!w.specularIntensityMap,Y=bt&&!!w.transmissionMap,Lt=bt&&!!w.thicknessMap,Pt=!!w.gradientMap,Yt=!!w.alphaMap,Rt=w.alphaTest>0,Mt=!!w.alphaHash,Kt=!!w.extensions;let fe=ls;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(fe=o.toneMapping);const Ve={shaderID:St,shaderType:w.type,shaderName:w.name,vertexShader:me,fragmentShader:F,defines:w.defines,customVertexShaderID:pt,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:mt,batchingColor:mt&&ut._colorsTexture!==null,instancing:st,instancingColor:st&&ut.instanceColor!==null,instancingMorph:st&&ut.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:so,alphaToCoverage:!!w.alphaToCoverage,map:ht,matcap:Tt,envMap:I,envMapMode:I&&ot.mapping,envMapCubeUVHeight:Z,aoMap:et,lightMap:Ct,bumpMap:Dt,normalMap:Nt,displacementMap:x&&te,emissiveMap:kt,normalMapObjectSpace:Nt&&w.normalMapType===KE,normalMapTangentSpace:Nt&&w.normalMapType===Qx,metalnessMap:ue,roughnessMap:Ye,anisotropy:We,anisotropyMap:vt,clearcoat:L,clearcoatMap:jt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Qt,dispersion:b,iridescence:rt,iridescenceMap:$t,iridescenceThicknessMap:Ut,sheen:xt,sheenColorMap:Bt,sheenRoughnessMap:re,specularMap:Jt,specularColorMap:Ft,specularIntensityMap:he,transmission:bt,transmissionMap:Y,thicknessMap:Lt,gradientMap:Pt,opaque:w.transparent===!1&&w.blending===to&&w.alphaToCoverage===!1,alphaMap:Yt,alphaTest:Rt,alphaHash:Mt,combine:w.combine,mapUv:ht&&A(w.map.channel),aoMapUv:et&&A(w.aoMap.channel),lightMapUv:Ct&&A(w.lightMap.channel),bumpMapUv:Dt&&A(w.bumpMap.channel),normalMapUv:Nt&&A(w.normalMap.channel),displacementMapUv:te&&A(w.displacementMap.channel),emissiveMapUv:kt&&A(w.emissiveMap.channel),metalnessMapUv:ue&&A(w.metalnessMap.channel),roughnessMapUv:Ye&&A(w.roughnessMap.channel),anisotropyMapUv:vt&&A(w.anisotropyMap.channel),clearcoatMapUv:jt&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:re&&A(w.sheenRoughnessMap.channel),specularMapUv:Jt&&A(w.specularMap.channel),specularColorMapUv:Ft&&A(w.specularColorMap.channel),specularIntensityMapUv:he&&A(w.specularIntensityMap.channel),transmissionMapUv:Y&&A(w.transmissionMap.channel),thicknessMapUv:Lt&&A(w.thicknessMap.channel),alphaMapUv:Yt&&A(w.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Nt||We),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:ut.isPoints===!0&&!!ft.attributes.uv&&(ht||Yt),fog:!!gt,useFog:w.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:At,skinning:ut.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:se,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:ht&&w.map.isVideoTexture===!0&&Le.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&Le.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ma,flipSided:w.side===Qn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Kt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&w.extensions.multiDraw===!0||mt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=p.has(1),Ve.vertexUv2s=p.has(2),Ve.vertexUv3s=p.has(3),p.clear(),Ve}function y(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)R.push(G),R.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(U(R,w),N(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function U(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function N(w,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const R=E[w.type];let G;if(R){const X=Wi[R];G=GT.clone(X.uniforms)}else G=w.uniforms;return G}function H(w,R){let G;for(let X=0,ut=_.length;X<ut;X++){const gt=_[X];if(gt.cacheKey===R){G=gt,++G.usedTimes;break}}return G===void 0&&(G=new w2(o,R,w,c),_.push(G)),G}function B(w){if(--w.usedTimes===0){const R=_.indexOf(w);_[R]=_[_.length-1],_.pop(),w.destroy()}}function O(w){m.remove(w)}function z(){m.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:D,acquireProgram:H,releaseProgram:B,releaseShaderCache:O,programs:_,dispose:z}}function O2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function z2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Nx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ux(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(g,x,S,E,A,M){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:x,material:S,groupOrder:E,renderOrder:g.renderOrder,z:A,group:M},o[e]=y):(y.id=g.id,y.object=g,y.geometry=x,y.material=S,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=A,y.group=M),e++,y}function d(g,x,S,E,A,M){const y=h(g,x,S,E,A,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function m(g,x,S,E,A,M){const y=h(g,x,S,E,A,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function p(g,x){i.length>1&&i.sort(g||z2),s.length>1&&s.sort(x||Nx),l.length>1&&l.sort(x||Nx)}function _(){for(let g=e,x=o.length;g<x;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:m,finish:_,sort:p}}function P2(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new Ux,o.set(s,[h])):l>=c.length?(h=new Ux,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function I2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new q,color:new Ee};break;case"SpotLight":i={position:new q,direction:new q,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":i={color:new Ee,position:new q,halfWidth:new q,halfHeight:new q};break}return o[e.id]=i,i}}}function B2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let F2=0;function H2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function G2(o){const e=new I2,i=B2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new q);const l=new q,c=new Je,h=new Je;function d(p){let _=0,g=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let S=0,E=0,A=0,M=0,y=0,U=0,N=0,D=0,H=0,B=0,O=0;p.sort(H2);for(let w=0,R=p.length;w<R;w++){const G=p[w],X=G.color,ut=G.intensity,gt=G.distance,ft=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=X.r*ut,g+=X.g*ut,x+=X.b*ut;else if(G.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(G.sh.coefficients[j],ut);O++}else if(G.isDirectionalLight){const j=e.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ot=G.shadow,Z=i.get(G);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=ft,s.directionalShadowMatrix[S]=G.shadow.matrix,U++}s.directional[S]=j,S++}else if(G.isSpotLight){const j=e.get(G);j.position.setFromMatrixPosition(G.matrixWorld),j.color.copy(X).multiplyScalar(ut),j.distance=gt,j.coneCos=Math.cos(G.angle),j.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),j.decay=G.decay,s.spot[A]=j;const ot=G.shadow;if(G.map&&(s.spotLightMap[H]=G.map,H++,ot.updateMatrices(G),G.castShadow&&B++),s.spotLightMatrix[A]=ot.matrix,G.castShadow){const Z=i.get(G);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=ft,D++}A++}else if(G.isRectAreaLight){const j=e.get(G);j.color.copy(X).multiplyScalar(ut),j.halfWidth.set(G.width*.5,0,0),j.halfHeight.set(0,G.height*.5,0),s.rectArea[M]=j,M++}else if(G.isPointLight){const j=e.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),j.distance=G.distance,j.decay=G.decay,G.castShadow){const ot=G.shadow,Z=i.get(G);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,Z.shadowCameraNear=ot.camera.near,Z.shadowCameraFar=ot.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=ft,s.pointShadowMatrix[E]=G.shadow.matrix,N++}s.point[E]=j,E++}else if(G.isHemisphereLight){const j=e.get(G);j.skyColor.copy(G.color).multiplyScalar(ut),j.groundColor.copy(G.groundColor).multiplyScalar(ut),s.hemi[y]=j,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=x;const z=s.hash;(z.directionalLength!==S||z.pointLength!==E||z.spotLength!==A||z.rectAreaLength!==M||z.hemiLength!==y||z.numDirectionalShadows!==U||z.numPointShadows!==N||z.numSpotShadows!==D||z.numSpotMaps!==H||z.numLightProbes!==O)&&(s.directional.length=S,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+H-B,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=O,z.directionalLength=S,z.pointLength=E,z.spotLength=A,z.rectAreaLength=M,z.hemiLength=y,z.numDirectionalShadows=U,z.numPointShadows=N,z.numSpotShadows=D,z.numSpotMaps=H,z.numLightProbes=O,s.version=F2++)}function m(p,_){let g=0,x=0,S=0,E=0,A=0;const M=_.matrixWorldInverse;for(let y=0,U=p.length;y<U;y++){const N=p[y];if(N.isDirectionalLight){const D=s.directional[g];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),g++}else if(N.isSpotLight){const D=s.spot[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const D=s.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),A++}}}return{setup:d,setupView:m,state:s}}function Lx(o){const e=new G2(o),i=[],s=[];function l(_){p.camera=_,i.length=0,s.length=0}function c(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function m(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:h}}function V2(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Lx(o),e.set(l,[d])):c>=h.length?(d=new Lx(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const X2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q2(o,e,i){let s=new am;const l=new oe,c=new oe,h=new qe,d=new d1({depthPacking:ZE}),m=new p1,p={},_=i.maxTextureSize,g={[us]:Qn,[Qn]:us,[Ma]:Ma},x=new cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:X2,fragmentShader:k2}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new In;E.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new bn(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bx;let y=this.type;this.render=function(B,O,z){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),X=o.state;X.setBlending(os),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const ut=y!==Sa&&this.type===Sa,gt=y===Sa&&this.type!==Sa;for(let ft=0,j=B.length;ft<j;ft++){const ot=B[ft],Z=ot.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const St=Z.getFrameExtents();if(l.multiply(St),c.copy(Z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/St.x),l.x=c.x*St.x,Z.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/St.y),l.y=c.y*St.y,Z.mapSize.y=c.y)),Z.map===null||ut===!0||gt===!0){const Vt=this.type!==Sa?{minFilter:zi,magFilter:zi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ws(l.x,l.y,Vt),Z.map.texture.name=ot.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const Et=Z.getViewportCount();for(let Vt=0;Vt<Et;Vt++){const se=Z.getViewport(Vt);h.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),X.viewport(h),Z.updateMatrices(ot,Vt),s=Z.getFrustum(),D(O,z,Z.camera,ot,this.type)}Z.isPointLightShadow!==!0&&this.type===Sa&&U(Z,z),Z.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(w,R,G)};function U(B,O){const z=e.update(A);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Ws(l.x,l.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(O,null,z,x,A,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(O,null,z,S,A,null)}function N(B,O,z,w){let R=null;const G=z.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(G!==void 0)R=G;else if(R=z.isPointLight===!0?m:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const X=R.uuid,ut=O.uuid;let gt=p[X];gt===void 0&&(gt={},p[X]=gt);let ft=gt[ut];ft===void 0&&(ft=R.clone(),gt[ut]=ft,O.addEventListener("dispose",H)),R=ft}if(R.visible=O.visible,R.wireframe=O.wireframe,w===Sa?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:g[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,z.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const X=o.properties.get(R);X.light=z}return R}function D(B,O,z,w,R){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&R===Sa)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,B.matrixWorld);const ut=e.update(B),gt=B.material;if(Array.isArray(gt)){const ft=ut.groups;for(let j=0,ot=ft.length;j<ot;j++){const Z=ft[j],St=gt[Z.materialIndex];if(St&&St.visible){const Et=N(B,St,w,R);B.onBeforeShadow(o,B,O,z,ut,Et,Z),o.renderBufferDirect(z,null,ut,Et,B,Z),B.onAfterShadow(o,B,O,z,ut,Et,Z)}}}else if(gt.visible){const ft=N(B,gt,w,R);B.onBeforeShadow(o,B,O,z,ut,ft,null),o.renderBufferDirect(z,null,ut,ft,B,null),B.onAfterShadow(o,B,O,z,ut,ft,null)}}const X=B.children;for(let ut=0,gt=X.length;ut<gt;ut++)D(X[ut],O,z,w,R)}function H(B){B.target.removeEventListener("dispose",H);for(const z in p){const w=p[z],R=B.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const Y2={[ip]:ap,[sp]:lp,[rp]:up,[no]:op,[ap]:ip,[lp]:sp,[up]:rp,[op]:no};function j2(o,e){function i(){let Y=!1;const Lt=new qe;let Pt=null;const Yt=new qe(0,0,0,0);return{setMask:function(Rt){Pt!==Rt&&!Y&&(o.colorMask(Rt,Rt,Rt,Rt),Pt=Rt)},setLocked:function(Rt){Y=Rt},setClear:function(Rt,Mt,Kt,fe,Ve){Ve===!0&&(Rt*=fe,Mt*=fe,Kt*=fe),Lt.set(Rt,Mt,Kt,fe),Yt.equals(Lt)===!1&&(o.clearColor(Rt,Mt,Kt,fe),Yt.copy(Lt))},reset:function(){Y=!1,Pt=null,Yt.set(-1,0,0,0)}}}function s(){let Y=!1,Lt=!1,Pt=null,Yt=null,Rt=null;return{setReversed:function(Mt){if(Lt!==Mt){const Kt=e.get("EXT_clip_control");Mt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Lt=Mt;const fe=Rt;Rt=null,this.setClear(fe)}},getReversed:function(){return Lt},setTest:function(Mt){Mt?at(o.DEPTH_TEST):At(o.DEPTH_TEST)},setMask:function(Mt){Pt!==Mt&&!Y&&(o.depthMask(Mt),Pt=Mt)},setFunc:function(Mt){if(Lt&&(Mt=Y2[Mt]),Yt!==Mt){switch(Mt){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case sp:o.depthFunc(o.LESS);break;case no:o.depthFunc(o.LEQUAL);break;case rp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Yt=Mt}},setLocked:function(Mt){Y=Mt},setClear:function(Mt){Rt!==Mt&&(Lt&&(Mt=1-Mt),o.clearDepth(Mt),Rt=Mt)},reset:function(){Y=!1,Pt=null,Yt=null,Rt=null,Lt=!1}}}function l(){let Y=!1,Lt=null,Pt=null,Yt=null,Rt=null,Mt=null,Kt=null,fe=null,Ve=null;return{setTest:function(Ae){Y||(Ae?at(o.STENCIL_TEST):At(o.STENCIL_TEST))},setMask:function(Ae){Lt!==Ae&&!Y&&(o.stencilMask(Ae),Lt=Ae)},setFunc:function(Ae,en,mn){(Pt!==Ae||Yt!==en||Rt!==mn)&&(o.stencilFunc(Ae,en,mn),Pt=Ae,Yt=en,Rt=mn)},setOp:function(Ae,en,mn){(Mt!==Ae||Kt!==en||fe!==mn)&&(o.stencilOp(Ae,en,mn),Mt=Ae,Kt=en,fe=mn)},setLocked:function(Ae){Y=Ae},setClear:function(Ae){Ve!==Ae&&(o.clearStencil(Ae),Ve=Ae)},reset:function(){Y=!1,Lt=null,Pt=null,Yt=null,Rt=null,Mt=null,Kt=null,fe=null,Ve=null}}}const c=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let _={},g={},x=new WeakMap,S=[],E=null,A=!1,M=null,y=null,U=null,N=null,D=null,H=null,B=null,O=new Ee(0,0,0),z=0,w=!1,R=null,G=null,X=null,ut=null,gt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ot=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=ot>=2);let St=null,Et={};const Vt=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),me=new qe().fromArray(Vt),F=new qe().fromArray(se);function pt(Y,Lt,Pt,Yt){const Rt=new Uint8Array(4),Mt=o.createTexture();o.bindTexture(Y,Mt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<Pt;Kt++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,Yt,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(Lt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return Mt}const tt={};tt[o.TEXTURE_2D]=pt(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=pt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=pt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=pt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),at(o.DEPTH_TEST),h.setFunc(no),Dt(!1),Nt(A_),at(o.CULL_FACE),et(os);function at(Y){_[Y]!==!0&&(o.enable(Y),_[Y]=!0)}function At(Y){_[Y]!==!1&&(o.disable(Y),_[Y]=!1)}function st(Y,Lt){return g[Y]!==Lt?(o.bindFramebuffer(Y,Lt),g[Y]=Lt,Y===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Lt),Y===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function mt(Y,Lt){let Pt=S,Yt=!1;if(Y){Pt=x.get(Lt),Pt===void 0&&(Pt=[],x.set(Lt,Pt));const Rt=Y.textures;if(Pt.length!==Rt.length||Pt[0]!==o.COLOR_ATTACHMENT0){for(let Mt=0,Kt=Rt.length;Mt<Kt;Mt++)Pt[Mt]=o.COLOR_ATTACHMENT0+Mt;Pt.length=Rt.length,Yt=!0}}else Pt[0]!==o.BACK&&(Pt[0]=o.BACK,Yt=!0);Yt&&o.drawBuffers(Pt)}function ht(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const Tt={[Xs]:o.FUNC_ADD,[ME]:o.FUNC_SUBTRACT,[EE]:o.FUNC_REVERSE_SUBTRACT};Tt[TE]=o.MIN,Tt[bE]=o.MAX;const I={[AE]:o.ZERO,[RE]:o.ONE,[CE]:o.SRC_COLOR,[ep]:o.SRC_ALPHA,[OE]:o.SRC_ALPHA_SATURATE,[UE]:o.DST_COLOR,[DE]:o.DST_ALPHA,[wE]:o.ONE_MINUS_SRC_COLOR,[np]:o.ONE_MINUS_SRC_ALPHA,[LE]:o.ONE_MINUS_DST_COLOR,[NE]:o.ONE_MINUS_DST_ALPHA,[zE]:o.CONSTANT_COLOR,[PE]:o.ONE_MINUS_CONSTANT_COLOR,[IE]:o.CONSTANT_ALPHA,[BE]:o.ONE_MINUS_CONSTANT_ALPHA};function et(Y,Lt,Pt,Yt,Rt,Mt,Kt,fe,Ve,Ae){if(Y===os){A===!0&&(At(o.BLEND),A=!1);return}if(A===!1&&(at(o.BLEND),A=!0),Y!==SE){if(Y!==M||Ae!==w){if((y!==Xs||D!==Xs)&&(o.blendEquation(o.FUNC_ADD),y=Xs,D=Xs),Ae)switch(Y){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case R_:o.blendFunc(o.ONE,o.ONE);break;case C_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case R_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case C_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case w_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}U=null,N=null,H=null,B=null,O.set(0,0,0),z=0,M=Y,w=Ae}return}Rt=Rt||Lt,Mt=Mt||Pt,Kt=Kt||Yt,(Lt!==y||Rt!==D)&&(o.blendEquationSeparate(Tt[Lt],Tt[Rt]),y=Lt,D=Rt),(Pt!==U||Yt!==N||Mt!==H||Kt!==B)&&(o.blendFuncSeparate(I[Pt],I[Yt],I[Mt],I[Kt]),U=Pt,N=Yt,H=Mt,B=Kt),(fe.equals(O)===!1||Ve!==z)&&(o.blendColor(fe.r,fe.g,fe.b,Ve),O.copy(fe),z=Ve),M=Y,w=!1}function Ct(Y,Lt){Y.side===Ma?At(o.CULL_FACE):at(o.CULL_FACE);let Pt=Y.side===Qn;Lt&&(Pt=!Pt),Dt(Pt),Y.blending===to&&Y.transparent===!1?et(os):et(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const Yt=Y.stencilWrite;d.setTest(Yt),Yt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),kt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):At(o.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(Y){R!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),R=Y)}function Nt(Y){Y!==xE?(at(o.CULL_FACE),Y!==G&&(Y===A_?o.cullFace(o.BACK):Y===yE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):At(o.CULL_FACE),G=Y}function te(Y){Y!==X&&(j&&o.lineWidth(Y),X=Y)}function kt(Y,Lt,Pt){Y?(at(o.POLYGON_OFFSET_FILL),(ut!==Lt||gt!==Pt)&&(o.polygonOffset(Lt,Pt),ut=Lt,gt=Pt)):At(o.POLYGON_OFFSET_FILL)}function ue(Y){Y?at(o.SCISSOR_TEST):At(o.SCISSOR_TEST)}function Ye(Y){Y===void 0&&(Y=o.TEXTURE0+ft-1),St!==Y&&(o.activeTexture(Y),St=Y)}function We(Y,Lt,Pt){Pt===void 0&&(St===null?Pt=o.TEXTURE0+ft-1:Pt=St);let Yt=Et[Pt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Et[Pt]=Yt),(Yt.type!==Y||Yt.texture!==Lt)&&(St!==Pt&&(o.activeTexture(Pt),St=Pt),o.bindTexture(Y,Lt||tt[Y]),Yt.type=Y,Yt.texture=Lt)}function L(){const Y=Et[St];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function vt(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function jt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ot(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $t(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ut(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Bt(Y){me.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),me.copy(Y))}function re(Y){F.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),F.copy(Y))}function Jt(Y,Lt){let Pt=p.get(Lt);Pt===void 0&&(Pt=new WeakMap,p.set(Lt,Pt));let Yt=Pt.get(Y);Yt===void 0&&(Yt=o.getUniformBlockIndex(Lt,Y.name),Pt.set(Y,Yt))}function Ft(Y,Lt){const Yt=p.get(Lt).get(Y);m.get(Lt)!==Yt&&(o.uniformBlockBinding(Lt,Yt,Y.__bindingPointIndex),m.set(Lt,Yt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},St=null,Et={},g={},x=new WeakMap,S=[],E=null,A=!1,M=null,y=null,U=null,N=null,D=null,H=null,B=null,O=new Ee(0,0,0),z=0,w=!1,R=null,G=null,X=null,ut=null,gt=null,me.set(0,0,o.canvas.width,o.canvas.height),F.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:at,disable:At,bindFramebuffer:st,drawBuffers:mt,useProgram:ht,setBlending:et,setMaterial:Ct,setFlipSided:Dt,setCullFace:Nt,setLineWidth:te,setPolygonOffset:kt,setScissorTest:ue,activeTexture:Ye,bindTexture:We,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:rt,texImage2D:$t,texImage3D:Ut,updateUBOMapping:Jt,uniformBlockBinding:Ft,texStorage2D:Ot,texStorage3D:Qt,texSubImage2D:xt,texSubImage3D:bt,compressedTexSubImage2D:vt,compressedTexSubImage3D:jt,scissor:Bt,viewport:re,reset:he}}function W2(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new oe,_=new WeakMap;let g;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,b){return S?new OffscreenCanvas(L,b):Dc("canvas")}function A(L,b,rt){let xt=1;const bt=We(L);if((bt.width>rt||bt.height>rt)&&(xt=rt/Math.max(bt.width,bt.height)),xt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const vt=Math.floor(xt*bt.width),jt=Math.floor(xt*bt.height);g===void 0&&(g=E(vt,jt));const Ot=b?E(vt,jt):g;return Ot.width=vt,Ot.height=jt,Ot.getContext("2d").drawImage(L,0,0,vt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+vt+"x"+jt+")."),Ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){o.generateMipmap(L)}function U(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(L,b,rt,xt,bt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt=b;if(b===o.RED&&(rt===o.FLOAT&&(vt=o.R32F),rt===o.HALF_FLOAT&&(vt=o.R16F),rt===o.UNSIGNED_BYTE&&(vt=o.R8)),b===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(vt=o.R8UI),rt===o.UNSIGNED_SHORT&&(vt=o.R16UI),rt===o.UNSIGNED_INT&&(vt=o.R32UI),rt===o.BYTE&&(vt=o.R8I),rt===o.SHORT&&(vt=o.R16I),rt===o.INT&&(vt=o.R32I)),b===o.RG&&(rt===o.FLOAT&&(vt=o.RG32F),rt===o.HALF_FLOAT&&(vt=o.RG16F),rt===o.UNSIGNED_BYTE&&(vt=o.RG8)),b===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(vt=o.RG8UI),rt===o.UNSIGNED_SHORT&&(vt=o.RG16UI),rt===o.UNSIGNED_INT&&(vt=o.RG32UI),rt===o.BYTE&&(vt=o.RG8I),rt===o.SHORT&&(vt=o.RG16I),rt===o.INT&&(vt=o.RG32I)),b===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(vt=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(vt=o.RGB16UI),rt===o.UNSIGNED_INT&&(vt=o.RGB32UI),rt===o.BYTE&&(vt=o.RGB8I),rt===o.SHORT&&(vt=o.RGB16I),rt===o.INT&&(vt=o.RGB32I)),b===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(vt=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(vt=o.RGBA16UI),rt===o.UNSIGNED_INT&&(vt=o.RGBA32UI),rt===o.BYTE&&(vt=o.RGBA8I),rt===o.SHORT&&(vt=o.RGBA16I),rt===o.INT&&(vt=o.RGBA32I)),b===o.RGB&&(rt===o.UNSIGNED_INT_5_9_9_9_REV&&(vt=o.RGB9_E5),rt===o.UNSIGNED_INT_10F_11F_11F_REV&&(vt=o.R11F_G11F_B10F)),b===o.RGBA){const jt=bt?Cc:Le.getTransfer(xt);rt===o.FLOAT&&(vt=o.RGBA32F),rt===o.HALF_FLOAT&&(vt=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(vt=jt===ke?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(vt=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(vt=o.RGB5_A1)}return(vt===o.R16F||vt===o.R32F||vt===o.RG16F||vt===o.RG32F||vt===o.RGBA16F||vt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function D(L,b){let rt;return L?b===null||b===js||b===gl?rt=o.DEPTH24_STENCIL8:b===Ea?rt=o.DEPTH32F_STENCIL8:b===ml&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===js||b===gl?rt=o.DEPTH_COMPONENT24:b===Ea?rt=o.DEPTH_COMPONENT32F:b===ml&&(rt=o.DEPTH_COMPONENT16),rt}function H(L,b){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==zi&&L.minFilter!==Ki?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function B(L){const b=L.target;b.removeEventListener("dispose",B),z(b),b.isVideoTexture&&_.delete(b)}function O(L){const b=L.target;b.removeEventListener("dispose",O),R(b)}function z(L){const b=s.get(L);if(b.__webglInit===void 0)return;const rt=L.source,xt=x.get(rt);if(xt){const bt=xt[b.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&w(L),Object.keys(xt).length===0&&x.delete(rt)}s.remove(L)}function w(L){const b=s.get(L);o.deleteTexture(b.__webglTexture);const rt=L.source,xt=x.get(rt);delete xt[b.__cacheKey],h.memory.textures--}function R(L){const b=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(b.__webglFramebuffer[xt]))for(let bt=0;bt<b.__webglFramebuffer[xt].length;bt++)o.deleteFramebuffer(b.__webglFramebuffer[xt][bt]);else o.deleteFramebuffer(b.__webglFramebuffer[xt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[xt])}else{if(Array.isArray(b.__webglFramebuffer))for(let xt=0;xt<b.__webglFramebuffer.length;xt++)o.deleteFramebuffer(b.__webglFramebuffer[xt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xt=0;xt<b.__webglColorRenderbuffer.length;xt++)b.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[xt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const rt=L.textures;for(let xt=0,bt=rt.length;xt<bt;xt++){const vt=s.get(rt[xt]);vt.__webglTexture&&(o.deleteTexture(vt.__webglTexture),h.memory.textures--),s.remove(rt[xt])}s.remove(L)}let G=0;function X(){G=0}function ut(){const L=G;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),G+=1,L}function gt(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ft(L,b){const rt=s.get(L);if(L.isVideoTexture&&ue(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&rt.__version!==L.version){const xt=L.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(rt,L,b);return}}else L.isExternalTexture&&(rt.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+b)}function j(L,b){const rt=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){tt(rt,L,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+b)}function ot(L,b){const rt=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&rt.__version!==L.version){tt(rt,L,b);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+b)}function Z(L,b){const rt=s.get(L);if(L.version>0&&rt.__version!==L.version){at(rt,L,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+b)}const St={[hp]:o.REPEAT,[qs]:o.CLAMP_TO_EDGE,[dp]:o.MIRRORED_REPEAT},Et={[zi]:o.NEAREST,[jE]:o.NEAREST_MIPMAP_NEAREST,[Zu]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[xd]:o.LINEAR_MIPMAP_NEAREST,[Ys]:o.LINEAR_MIPMAP_LINEAR},Vt={[QE]:o.NEVER,[iT]:o.ALWAYS,[JE]:o.LESS,[Jx]:o.LEQUAL,[$E]:o.EQUAL,[nT]:o.GEQUAL,[tT]:o.GREATER,[eT]:o.NOTEQUAL};function se(L,b){if(b.type===Ea&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ki||b.magFilter===xd||b.magFilter===Zu||b.magFilter===Ys||b.minFilter===Ki||b.minFilter===xd||b.minFilter===Zu||b.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,St[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,St[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,St[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Et[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zi||b.minFilter!==Zu&&b.minFilter!==Ys||b.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function me(L,b){let rt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",B));const xt=b.source;let bt=x.get(xt);bt===void 0&&(bt={},x.set(xt,bt));const vt=gt(b);if(vt!==L.__cacheKey){bt[vt]===void 0&&(bt[vt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,rt=!0),bt[vt].usedTimes++;const jt=bt[L.__cacheKey];jt!==void 0&&(bt[L.__cacheKey].usedTimes--,jt.usedTimes===0&&w(b)),L.__cacheKey=vt,L.__webglTexture=bt[vt].texture}return rt}function F(L,b,rt){return Math.floor(Math.floor(L/rt)/b)}function pt(L,b,rt,xt){const vt=L.updateRanges;if(vt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,rt,xt,b.data);else{vt.sort((Ut,Bt)=>Ut.start-Bt.start);let jt=0;for(let Ut=1;Ut<vt.length;Ut++){const Bt=vt[jt],re=vt[Ut],Jt=Bt.start+Bt.count,Ft=F(re.start,b.width,4),he=F(Bt.start,b.width,4);re.start<=Jt+1&&Ft===he&&F(re.start+re.count-1,b.width,4)===Ft?Bt.count=Math.max(Bt.count,re.start+re.count-Bt.start):(++jt,vt[jt]=re)}vt.length=jt+1;const Ot=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),$t=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Ut=0,Bt=vt.length;Ut<Bt;Ut++){const re=vt[Ut],Jt=Math.floor(re.start/4),Ft=Math.ceil(re.count/4),he=Jt%b.width,Y=Math.floor(Jt/b.width),Lt=Ft,Pt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,Y),i.texSubImage2D(o.TEXTURE_2D,0,he,Y,Lt,Pt,rt,xt,b.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ot),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,$t)}}function tt(L,b,rt){let xt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xt=o.TEXTURE_3D);const bt=me(L,b),vt=b.source;i.bindTexture(xt,L.__webglTexture,o.TEXTURE0+rt);const jt=s.get(vt);if(vt.version!==jt.__version||bt===!0){i.activeTexture(o.TEXTURE0+rt);const Ot=Le.getPrimaries(Le.workingColorSpace),Qt=b.colorSpace===rs?null:Le.getPrimaries(b.colorSpace),$t=b.colorSpace===rs||Ot===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Ut=A(b.image,!1,l.maxTextureSize);Ut=Ye(b,Ut);const Bt=c.convert(b.format,b.colorSpace),re=c.convert(b.type);let Jt=N(b.internalFormat,Bt,re,b.colorSpace,b.isVideoTexture);se(xt,b);let Ft;const he=b.mipmaps,Y=b.isVideoTexture!==!0,Lt=jt.__version===void 0||bt===!0,Pt=vt.dataReady,Yt=H(b,Ut);if(b.isDepthTexture)Jt=D(b.format===_l,b.type),Lt&&(Y?i.texStorage2D(o.TEXTURE_2D,1,Jt,Ut.width,Ut.height):i.texImage2D(o.TEXTURE_2D,0,Jt,Ut.width,Ut.height,0,Bt,re,null));else if(b.isDataTexture)if(he.length>0){Y&&Lt&&i.texStorage2D(o.TEXTURE_2D,Yt,Jt,he[0].width,he[0].height);for(let Rt=0,Mt=he.length;Rt<Mt;Rt++)Ft=he[Rt],Y?Pt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Ft.width,Ft.height,Bt,re,Ft.data):i.texImage2D(o.TEXTURE_2D,Rt,Jt,Ft.width,Ft.height,0,Bt,re,Ft.data);b.generateMipmaps=!1}else Y?(Lt&&i.texStorage2D(o.TEXTURE_2D,Yt,Jt,Ut.width,Ut.height),Pt&&pt(b,Ut,Bt,re)):i.texImage2D(o.TEXTURE_2D,0,Jt,Ut.width,Ut.height,0,Bt,re,Ut.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Y&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,Jt,he[0].width,he[0].height,Ut.depth);for(let Rt=0,Mt=he.length;Rt<Mt;Rt++)if(Ft=he[Rt],b.format!==Oi)if(Bt!==null)if(Y){if(Pt)if(b.layerUpdates.size>0){const Kt=ux(Ft.width,Ft.height,b.format,b.type);for(const fe of b.layerUpdates){const Ve=Ft.data.subarray(fe*Kt/Ft.data.BYTES_PER_ELEMENT,(fe+1)*Kt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,fe,Ft.width,Ft.height,1,Bt,Ve)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Ft.width,Ft.height,Ut.depth,Bt,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Rt,Jt,Ft.width,Ft.height,Ut.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Pt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Ft.width,Ft.height,Ut.depth,Bt,re,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Rt,Jt,Ft.width,Ft.height,Ut.depth,0,Bt,re,Ft.data)}else{Y&&Lt&&i.texStorage2D(o.TEXTURE_2D,Yt,Jt,he[0].width,he[0].height);for(let Rt=0,Mt=he.length;Rt<Mt;Rt++)Ft=he[Rt],b.format!==Oi?Bt!==null?Y?Pt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Rt,0,0,Ft.width,Ft.height,Bt,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,Rt,Jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Pt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Ft.width,Ft.height,Bt,re,Ft.data):i.texImage2D(o.TEXTURE_2D,Rt,Jt,Ft.width,Ft.height,0,Bt,re,Ft.data)}else if(b.isDataArrayTexture)if(Y){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,Jt,Ut.width,Ut.height,Ut.depth),Pt)if(b.layerUpdates.size>0){const Rt=ux(Ut.width,Ut.height,b.format,b.type);for(const Mt of b.layerUpdates){const Kt=Ut.data.subarray(Mt*Rt/Ut.data.BYTES_PER_ELEMENT,(Mt+1)*Rt/Ut.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,Ut.width,Ut.height,1,Bt,re,Kt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ut.width,Ut.height,Ut.depth,Bt,re,Ut.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,Ut.width,Ut.height,Ut.depth,0,Bt,re,Ut.data);else if(b.isData3DTexture)Y?(Lt&&i.texStorage3D(o.TEXTURE_3D,Yt,Jt,Ut.width,Ut.height,Ut.depth),Pt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ut.width,Ut.height,Ut.depth,Bt,re,Ut.data)):i.texImage3D(o.TEXTURE_3D,0,Jt,Ut.width,Ut.height,Ut.depth,0,Bt,re,Ut.data);else if(b.isFramebufferTexture){if(Lt)if(Y)i.texStorage2D(o.TEXTURE_2D,Yt,Jt,Ut.width,Ut.height);else{let Rt=Ut.width,Mt=Ut.height;for(let Kt=0;Kt<Yt;Kt++)i.texImage2D(o.TEXTURE_2D,Kt,Jt,Rt,Mt,0,Bt,re,null),Rt>>=1,Mt>>=1}}else if(he.length>0){if(Y&&Lt){const Rt=We(he[0]);i.texStorage2D(o.TEXTURE_2D,Yt,Jt,Rt.width,Rt.height)}for(let Rt=0,Mt=he.length;Rt<Mt;Rt++)Ft=he[Rt],Y?Pt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Bt,re,Ft):i.texImage2D(o.TEXTURE_2D,Rt,Jt,Bt,re,Ft);b.generateMipmaps=!1}else if(Y){if(Lt){const Rt=We(Ut);i.texStorage2D(o.TEXTURE_2D,Yt,Jt,Rt.width,Rt.height)}Pt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Bt,re,Ut)}else i.texImage2D(o.TEXTURE_2D,0,Jt,Bt,re,Ut);M(b)&&y(xt),jt.__version=vt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function at(L,b,rt){if(b.image.length!==6)return;const xt=me(L,b),bt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+rt);const vt=s.get(bt);if(bt.version!==vt.__version||xt===!0){i.activeTexture(o.TEXTURE0+rt);const jt=Le.getPrimaries(Le.workingColorSpace),Ot=b.colorSpace===rs?null:Le.getPrimaries(b.colorSpace),Qt=b.colorSpace===rs||jt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const $t=b.isCompressedTexture||b.image[0].isCompressedTexture,Ut=b.image[0]&&b.image[0].isDataTexture,Bt=[];for(let Mt=0;Mt<6;Mt++)!$t&&!Ut?Bt[Mt]=A(b.image[Mt],!0,l.maxCubemapSize):Bt[Mt]=Ut?b.image[Mt].image:b.image[Mt],Bt[Mt]=Ye(b,Bt[Mt]);const re=Bt[0],Jt=c.convert(b.format,b.colorSpace),Ft=c.convert(b.type),he=N(b.internalFormat,Jt,Ft,b.colorSpace),Y=b.isVideoTexture!==!0,Lt=vt.__version===void 0||xt===!0,Pt=bt.dataReady;let Yt=H(b,re);se(o.TEXTURE_CUBE_MAP,b);let Rt;if($t){Y&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,he,re.width,re.height);for(let Mt=0;Mt<6;Mt++){Rt=Bt[Mt].mipmaps;for(let Kt=0;Kt<Rt.length;Kt++){const fe=Rt[Kt];b.format!==Oi?Jt!==null?Y?Pt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,fe.width,fe.height,Jt,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,he,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,fe.width,fe.height,Jt,Ft,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,he,fe.width,fe.height,0,Jt,Ft,fe.data)}}}else{if(Rt=b.mipmaps,Y&&Lt){Rt.length>0&&Yt++;const Mt=We(Bt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,he,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ut){Y?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Bt[Mt].width,Bt[Mt].height,Jt,Ft,Bt[Mt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,he,Bt[Mt].width,Bt[Mt].height,0,Jt,Ft,Bt[Mt].data);for(let Kt=0;Kt<Rt.length;Kt++){const Ve=Rt[Kt].image[Mt].image;Y?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,Ve.width,Ve.height,Jt,Ft,Ve.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,he,Ve.width,Ve.height,0,Jt,Ft,Ve.data)}}else{Y?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Jt,Ft,Bt[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,he,Jt,Ft,Bt[Mt]);for(let Kt=0;Kt<Rt.length;Kt++){const fe=Rt[Kt];Y?Pt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,Jt,Ft,fe.image[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,he,Jt,Ft,fe.image[Mt])}}}M(b)&&y(o.TEXTURE_CUBE_MAP),vt.__version=bt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function At(L,b,rt,xt,bt,vt){const jt=c.convert(rt.format,rt.colorSpace),Ot=c.convert(rt.type),Qt=N(rt.internalFormat,jt,Ot,rt.colorSpace),$t=s.get(b),Ut=s.get(rt);if(Ut.__renderTarget=b,!$t.__hasExternalTextures){const Bt=Math.max(1,b.width>>vt),re=Math.max(1,b.height>>vt);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,vt,Qt,Bt,re,b.depth,0,jt,Ot,null):i.texImage2D(bt,vt,Qt,Bt,re,0,jt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),kt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,bt,Ut.__webglTexture,0,te(b)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,bt,Ut.__webglTexture,vt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function st(L,b,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer){const xt=b.depthTexture,bt=xt&&xt.isDepthTexture?xt.type:null,vt=D(b.stencilBuffer,bt),jt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=te(b);kt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,vt,b.width,b.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,vt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,vt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,L)}else{const xt=b.textures;for(let bt=0;bt<xt.length;bt++){const vt=xt[bt],jt=c.convert(vt.format,vt.colorSpace),Ot=c.convert(vt.type),Qt=N(vt.internalFormat,jt,Ot,vt.colorSpace),$t=te(b);rt&&kt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Qt,b.width,b.height):kt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,Qt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function mt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(b.depthTexture);xt.__renderTarget=b,(!xt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ft(b.depthTexture,0);const bt=xt.__webglTexture,vt=te(b);if(b.depthTexture.format===vl)kt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,bt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,bt,0);else if(b.depthTexture.format===_l)kt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,bt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function ht(L){const b=s.get(L),rt=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const xt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xt){const bt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xt.removeEventListener("dispose",bt)};xt.addEventListener("dispose",bt),b.__depthDisposeCallback=bt}b.__boundDepthTexture=xt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");const xt=L.texture.mipmaps;xt&&xt.length>0?mt(b.__webglFramebuffer[0],L):mt(b.__webglFramebuffer,L)}else if(rt){b.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[xt]),b.__webglDepthbuffer[xt]===void 0)b.__webglDepthbuffer[xt]=o.createRenderbuffer(),st(b.__webglDepthbuffer[xt],L,!1);else{const bt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,vt)}}else{const xt=L.texture.mipmaps;if(xt&&xt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),st(b.__webglDepthbuffer,L,!1);else{const bt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,vt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(L,b,rt){const xt=s.get(L);b!==void 0&&At(xt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&ht(L)}function I(L){const b=L.texture,rt=s.get(L),xt=s.get(b);L.addEventListener("dispose",O);const bt=L.textures,vt=L.isWebGLCubeRenderTarget===!0,jt=bt.length>1;if(jt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=b.version,h.memory.textures++),vt){rt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0){rt.__webglFramebuffer[Ot]=[];for(let Qt=0;Qt<b.mipmaps.length;Qt++)rt.__webglFramebuffer[Ot][Qt]=o.createFramebuffer()}else rt.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)rt.__webglFramebuffer[Ot]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Ot=0,Qt=bt.length;Ot<Qt;Ot++){const $t=s.get(bt[Ot]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&kt(L)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<bt.length;Ot++){const Qt=bt[Ot];rt.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot]);const $t=c.convert(Qt.format,Qt.colorSpace),Ut=c.convert(Qt.type),Bt=N(Qt.internalFormat,$t,Ut,Qt.colorSpace,L.isXRRenderTarget===!0),re=te(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,re,Bt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),st(rt.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(vt){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),se(o.TEXTURE_CUBE_MAP,b);for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let Qt=0;Qt<b.mipmaps.length;Qt++)At(rt.__webglFramebuffer[Ot][Qt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Qt);else At(rt.__webglFramebuffer[Ot],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);M(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Ot=0,Qt=bt.length;Ot<Qt;Ot++){const $t=bt[Ot],Ut=s.get($t);let Bt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Bt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Bt,Ut.__webglTexture),se(Bt,$t),At(rt.__webglFramebuffer,L,$t,o.COLOR_ATTACHMENT0+Ot,Bt,0),M($t)&&y(Bt)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ot=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,xt.__webglTexture),se(Ot,b),b.mipmaps&&b.mipmaps.length>0)for(let Qt=0;Qt<b.mipmaps.length;Qt++)At(rt.__webglFramebuffer[Qt],L,b,o.COLOR_ATTACHMENT0,Ot,Qt);else At(rt.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,Ot,0);M(b)&&y(Ot),i.unbindTexture()}L.depthBuffer&&ht(L)}function et(L){const b=L.textures;for(let rt=0,xt=b.length;rt<xt;rt++){const bt=b[rt];if(M(bt)){const vt=U(L),jt=s.get(bt).__webglTexture;i.bindTexture(vt,jt),y(vt),i.unbindTexture()}}}const Ct=[],Dt=[];function Nt(L){if(L.samples>0){if(kt(L)===!1){const b=L.textures,rt=L.width,xt=L.height;let bt=o.COLOR_BUFFER_BIT;const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(L),Ot=b.length>1;if(Ot)for(let $t=0;$t<b.length;$t++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Qt=L.texture.mipmaps;Qt&&Qt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let $t=0;$t<b.length;$t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[$t]);const Ut=s.get(b[$t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ut,0)}o.blitFramebuffer(0,0,rt,xt,0,0,rt,xt,bt,o.NEAREST),m===!0&&(Ct.length=0,Dt.length=0,Ct.push(o.COLOR_ATTACHMENT0+$t),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ct.push(vt),Dt.push(vt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Dt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ct))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let $t=0;$t<b.length;$t++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,jt.__webglColorRenderbuffer[$t]);const Ut=s.get(b[$t]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,Ut,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const b=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function te(L){return Math.min(l.maxSamples,L.samples)}function kt(L){const b=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ue(L){const b=h.render.frame;_.get(L)!==b&&(_.set(L,b),L.update())}function Ye(L,b){const rt=L.colorSpace,xt=L.format,bt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||rt!==so&&rt!==rs&&(Le.getTransfer(rt)===ke?(xt!==Oi||bt!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),b}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=ut,this.resetTextureUnits=X,this.setTexture2D=ft,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=Tt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=At,this.useMultisampledRTT=kt}function Z2(o,e){function i(s,l=rs){let c;const h=Le.getTransfer(l);if(s===Ji)return o.UNSIGNED_BYTE;if(s===Kp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Qp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===qx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Yx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Xx)return o.BYTE;if(s===kx)return o.SHORT;if(s===ml)return o.UNSIGNED_SHORT;if(s===Zp)return o.INT;if(s===js)return o.UNSIGNED_INT;if(s===Ea)return o.FLOAT;if(s===Sl)return o.HALF_FLOAT;if(s===jx)return o.ALPHA;if(s===Wx)return o.RGB;if(s===Oi)return o.RGBA;if(s===vl)return o.DEPTH_COMPONENT;if(s===_l)return o.DEPTH_STENCIL;if(s===Zx)return o.RED;if(s===Jp)return o.RED_INTEGER;if(s===Kx)return o.RG;if(s===$p)return o.RG_INTEGER;if(s===tm)return o.RGBA_INTEGER;if(s===Ec||s===Tc||s===bc||s===Ac)if(h===ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Ec)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ac)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Ec)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===bc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ac)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===pp||s===mp||s===gp||s===vp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===pp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===mp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===gp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===vp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===_p||s===xp||s===yp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===_p||s===xp)return h===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===yp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp||s===Op)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Sp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Mp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ep)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Tp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===bp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ap)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Cp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===wp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Dp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Np)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Up)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Lp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Op)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===zp||s===Pp||s===Ip)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===zp)return h===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Pp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ip)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bp||s===Fp||s===Hp||s===Gp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Bp)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Hp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===gl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class J2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new hy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new cs({vertexShader:K2,fragmentShader:Q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new bn(new bl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $2 extends oo{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,_=null,g=null,x=null,S=null,E=null;const A=typeof XRWebGLBinding<"u",M=new J2,y={},U=i.getContextAttributes();let N=null,D=null;const H=[],B=[],O=new oe;let z=null;const w=new Kn;w.viewport=new qe;const R=new Kn;R.viewport=new qe;const G=[w,R],X=new _1;let ut=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let at=H[tt];return at===void 0&&(at=new Hd,H[tt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(tt){let at=H[tt];return at===void 0&&(at=new Hd,H[tt]=at),at.getGripSpace()},this.getHand=function(tt){let at=H[tt];return at===void 0&&(at=new Hd,H[tt]=at),at.getHandSpace()};function ft(tt){const at=B.indexOf(tt.inputSource);if(at===-1)return;const At=H[at];At!==void 0&&(At.update(tt.inputSource,tt.frame,p||h),At.dispatchEvent({type:tt.type,data:tt.inputSource}))}function j(){l.removeEventListener("select",ft),l.removeEventListener("selectstart",ft),l.removeEventListener("selectend",ft),l.removeEventListener("squeeze",ft),l.removeEventListener("squeezestart",ft),l.removeEventListener("squeezeend",ft),l.removeEventListener("end",j),l.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<H.length;tt++){const at=B[tt];at!==null&&(B[tt]=null,H[tt].disconnect(at))}ut=null,gt=null,M.reset();for(const tt in y)delete y[tt];e.setRenderTarget(N),S=null,x=null,g=null,l=null,D=null,pt.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){c=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){d=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(tt){p=tt},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(tt){if(l=tt,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",ft),l.addEventListener("selectstart",ft),l.addEventListener("selectend",ft),l.addEventListener("squeeze",ft),l.addEventListener("squeezestart",ft),l.addEventListener("squeezeend",ft),l.addEventListener("end",j),l.addEventListener("inputsourceschange",ot),U.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(O),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,st=null,mt=null;U.depth&&(mt=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,At=U.stencil?_l:vl,st=U.stencil?gl:js);const ht={colorFormat:i.RGBA8,depthFormat:mt,scaleFactor:c};g=this.getBinding(),x=g.createProjectionLayer(ht),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new Ws(x.textureWidth,x.textureHeight,{format:Oi,type:Ji,depthTexture:new fy(x.textureWidth,x.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const At={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,At),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new Ws(S.framebufferWidth,S.framebufferHeight,{format:Oi,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),pt.setContext(l),pt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot(tt){for(let at=0;at<tt.removed.length;at++){const At=tt.removed[at],st=B.indexOf(At);st>=0&&(B[st]=null,H[st].disconnect(At))}for(let at=0;at<tt.added.length;at++){const At=tt.added[at];let st=B.indexOf(At);if(st===-1){for(let ht=0;ht<H.length;ht++)if(ht>=B.length){B.push(At),st=ht;break}else if(B[ht]===null){B[ht]=At,st=ht;break}if(st===-1)break}const mt=H[st];mt&&mt.connect(At)}}const Z=new q,St=new q;function Et(tt,at,At){Z.setFromMatrixPosition(at.matrixWorld),St.setFromMatrixPosition(At.matrixWorld);const st=Z.distanceTo(St),mt=at.projectionMatrix.elements,ht=At.projectionMatrix.elements,Tt=mt[14]/(mt[10]-1),I=mt[14]/(mt[10]+1),et=(mt[9]+1)/mt[5],Ct=(mt[9]-1)/mt[5],Dt=(mt[8]-1)/mt[0],Nt=(ht[8]+1)/ht[0],te=Tt*Dt,kt=Tt*Nt,ue=st/(-Dt+Nt),Ye=ue*-Dt;if(at.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ye),tt.translateZ(ue),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),mt[10]===-1)tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const We=Tt+ue,L=I+ue,b=te-Ye,rt=kt+(st-Ye),xt=et*I/L*We,bt=Ct*I/L*We;tt.projectionMatrix.makePerspective(b,rt,xt,bt,We,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Vt(tt,at){at===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(at.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(l===null)return;let at=tt.near,At=tt.far;M.texture!==null&&(M.depthNear>0&&(at=M.depthNear),M.depthFar>0&&(At=M.depthFar)),X.near=R.near=w.near=at,X.far=R.far=w.far=At,(ut!==X.near||gt!==X.far)&&(l.updateRenderState({depthNear:X.near,depthFar:X.far}),ut=X.near,gt=X.far),X.layers.mask=tt.layers.mask|6,w.layers.mask=X.layers.mask&3,R.layers.mask=X.layers.mask&5;const st=tt.parent,mt=X.cameras;Vt(X,st);for(let ht=0;ht<mt.length;ht++)Vt(mt[ht],st);mt.length===2?Et(X,w,R):X.projectionMatrix.copy(w.projectionMatrix),se(tt,X,st)};function se(tt,at,At){At===null?tt.matrix.copy(at.matrixWorld):(tt.matrix.copy(At.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(at.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=xl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(x===null&&S===null))return m},this.setFoveation=function(tt){m=tt,x!==null&&(x.fixedFoveation=tt),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=tt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(X)},this.getCameraTexture=function(tt){return y[tt]};let me=null;function F(tt,at){if(_=at.getViewerPose(p||h),E=at,_!==null){const At=_.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let st=!1;At.length!==X.cameras.length&&(X.cameras.length=0,st=!0);for(let I=0;I<At.length;I++){const et=At[I];let Ct=null;if(S!==null)Ct=S.getViewport(et);else{const Nt=g.getViewSubImage(x,et);Ct=Nt.viewport,I===0&&(e.setRenderTargetTextures(D,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(D))}let Dt=G[I];Dt===void 0&&(Dt=new Kn,Dt.layers.enable(I),Dt.viewport=new qe,G[I]=Dt),Dt.matrix.fromArray(et.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(et.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),I===0&&(X.matrix.copy(Dt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),st===!0&&X.cameras.push(Dt)}const mt=l.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){g=s.getBinding();const I=g.getDepthInformation(At[0]);I&&I.isValid&&I.texture&&M.init(I,l.renderState)}if(mt&&mt.includes("camera-access")&&A){e.state.unbindTexture(),g=s.getBinding();for(let I=0;I<At.length;I++){const et=At[I].camera;if(et){let Ct=y[et];Ct||(Ct=new hy,y[et]=Ct);const Dt=g.getCameraImage(et);Ct.sourceTexture=Dt}}}}for(let At=0;At<H.length;At++){const st=B[At],mt=H[At];st!==null&&mt!==void 0&&mt.update(st,at,p||h)}me&&me(tt,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),E=null}const pt=new xy;pt.setAnimationLoop(F),this.setAnimationLoop=function(tt){me=tt},this.dispose=function(){}}}const Hs=new $i,tC=new Je;function eC(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,sy(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,U,N,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),g(M,y)):y.isMeshPhongMaterial?(c(M,y),_(M,y)):y.isMeshStandardMaterial?(c(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,D)):y.isMeshMatcapMaterial?(c(M,y),E(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),A(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?m(M,y,U,N):y.isSpriteMaterial?p(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Qn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Qn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),N=U.envMap,D=U.envMapRotation;N&&(M.envMap.value=N,Hs.copy(D),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),M.envMapRotation.value.setFromMatrix4(tC.makeRotationFromEuler(Hs)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,U,N){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=N*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function _(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Qn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function A(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function nC(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(U,N){const D=N.program;s.uniformBlockBinding(U,D)}function p(U,N){let D=l[U.id];D===void 0&&(E(U),D=_(U),l[U.id]=D,U.addEventListener("dispose",M));const H=N.program;s.updateUBOMapping(U,H);const B=e.render.frame;c[U.id]!==B&&(x(U),c[U.id]=B)}function _(U){const N=g();U.__bindingPointIndex=N;const D=o.createBuffer(),H=U.__size,B=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,H,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function g(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const N=l[U.id],D=U.uniforms,H=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let B=0,O=D.length;B<O;B++){const z=Array.isArray(D[B])?D[B]:[D[B]];for(let w=0,R=z.length;w<R;w++){const G=z[w];if(S(G,B,w,H)===!0){const X=G.__offset,ut=Array.isArray(G.value)?G.value:[G.value];let gt=0;for(let ft=0;ft<ut.length;ft++){const j=ut[ft],ot=A(j);typeof j=="number"||typeof j=="boolean"?(G.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,X+gt,G.__data)):j.isMatrix3?(G.__data[0]=j.elements[0],G.__data[1]=j.elements[1],G.__data[2]=j.elements[2],G.__data[3]=0,G.__data[4]=j.elements[3],G.__data[5]=j.elements[4],G.__data[6]=j.elements[5],G.__data[7]=0,G.__data[8]=j.elements[6],G.__data[9]=j.elements[7],G.__data[10]=j.elements[8],G.__data[11]=0):(j.toArray(G.__data,gt),gt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,X,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,N,D,H){const B=U.value,O=N+"_"+D;if(H[O]===void 0)return typeof B=="number"||typeof B=="boolean"?H[O]=B:H[O]=B.clone(),!0;{const z=H[O];if(typeof B=="number"||typeof B=="boolean"){if(z!==B)return H[O]=B,!0}else if(z.equals(B)===!1)return z.copy(B),!0}return!1}function E(U){const N=U.uniforms;let D=0;const H=16;for(let O=0,z=N.length;O<z;O++){const w=Array.isArray(N[O])?N[O]:[N[O]];for(let R=0,G=w.length;R<G;R++){const X=w[R],ut=Array.isArray(X.value)?X.value:[X.value];for(let gt=0,ft=ut.length;gt<ft;gt++){const j=ut[gt],ot=A(j),Z=D%H,St=Z%ot.boundary,Et=Z+St;D+=St,Et!==0&&H-Et<ot.storage&&(D+=H-Et),X.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=D,D+=ot.storage}}}const B=D%H;return B>0&&(D+=H-B),U.__size=D,U.__cache={},this}function A(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},c={}}return{bind:m,update:p,dispose:y}}class Ty{constructor(e={}){const{canvas:i=ST(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,y=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let H=!1;this._outputColorSpace=Si;let B=0,O=0,z=null,w=-1,R=null;const G=new qe,X=new qe;let ut=null;const gt=new Ee(0);let ft=0,j=i.width,ot=i.height,Z=1,St=null,Et=null;const Vt=new qe(0,0,j,ot),se=new qe(0,0,j,ot);let me=!1;const F=new am;let pt=!1,tt=!1;const at=new Je,At=new q,st=new qe,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function Tt(){return z===null?Z:1}let I=s;function et(C,J){return i.getContext(C,J)}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Wp}`),i.addEventListener("webglcontextlost",Pt,!1),i.addEventListener("webglcontextrestored",Yt,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),I===null){const J="webgl2";if(I=et(J,C),I===null)throw et(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ct,Dt,Nt,te,kt,ue,Ye,We,L,b,rt,xt,bt,vt,jt,Ot,Qt,$t,Ut,Bt,re,Jt,Ft,he;function Y(){Ct=new dR(I),Ct.init(),Jt=new Z2(I,Ct),Dt=new rR(I,Ct,e,Jt),Nt=new j2(I,Ct),Dt.reversedDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),te=new gR(I),kt=new O2,ue=new W2(I,Ct,Nt,kt,Dt,Jt,te),Ye=new lR(D),We=new hR(D),L=new M1(I),Ft=new aR(I,L),b=new pR(I,L,te,Ft),rt=new _R(I,b,L,te),Ut=new vR(I,Dt,ue),Ot=new oR(kt),xt=new L2(D,Ye,We,Ct,Dt,Ft,Ot),bt=new eC(D,kt),vt=new P2,jt=new V2(Ct),$t=new iR(D,Ye,We,Nt,rt,S,m),Qt=new q2(D,rt,Dt),he=new nC(I,te,Dt,Nt),Bt=new sR(I,Ct,te),re=new mR(I,Ct,te),te.programs=xt.programs,D.capabilities=Dt,D.extensions=Ct,D.properties=kt,D.renderLists=vt,D.shadowMap=Qt,D.state=Nt,D.info=te}Y();const Lt=new $2(D,I);this.xr=Lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=Ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(j,ot,!1))},this.getSize=function(C){return C.set(j,ot)},this.setSize=function(C,J,ct=!0){if(Lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,ot=J,i.width=Math.floor(C*Z),i.height=Math.floor(J*Z),ct===!0&&(i.style.width=C+"px",i.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(j*Z,ot*Z).floor()},this.setDrawingBufferSize=function(C,J,ct){j=C,ot=J,Z=ct,i.width=Math.floor(C*ct),i.height=Math.floor(J*ct),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,J,ct,dt){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,J,ct,dt),Nt.viewport(G.copy(Vt).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(se)},this.setScissor=function(C,J,ct,dt){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,J,ct,dt),Nt.scissor(X.copy(se).multiplyScalar(Z).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){Nt.setScissorTest(me=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Et=C},this.getClearColor=function(C){return C.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,ct=!0){let dt=0;if(C){let $=!1;if(z!==null){const wt=z.texture.format;$=wt===tm||wt===$p||wt===Jp}if($){const wt=z.texture.type,Ht=wt===Ji||wt===js||wt===ml||wt===gl||wt===Kp||wt===Qp,Xt=$t.getClearColor(),zt=$t.getClearAlpha(),Wt=Xt.r,ae=Xt.g,ne=Xt.b;Ht?(E[0]=Wt,E[1]=ae,E[2]=ne,E[3]=zt,I.clearBufferuiv(I.COLOR,0,E)):(A[0]=Wt,A[1]=ae,A[2]=ne,A[3]=zt,I.clearBufferiv(I.COLOR,0,A))}else dt|=I.COLOR_BUFFER_BIT}J&&(dt|=I.DEPTH_BUFFER_BIT),ct&&(dt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Pt,!1),i.removeEventListener("webglcontextrestored",Yt,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),$t.dispose(),vt.dispose(),jt.dispose(),kt.dispose(),Ye.dispose(),We.dispose(),rt.dispose(),Ft.dispose(),he.dispose(),xt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",mn),Lt.removeEventListener("sessionend",Un),ta.stop()};function Pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const C=te.autoReset,J=Qt.enabled,ct=Qt.autoUpdate,dt=Qt.needsUpdate,$=Qt.type;Y(),te.autoReset=C,Qt.enabled=J,Qt.autoUpdate=ct,Qt.needsUpdate=dt,Qt.type=$}function Rt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Mt(C){const J=C.target;J.removeEventListener("dispose",Mt),Kt(J)}function Kt(C){fe(C),kt.remove(C)}function fe(C){const J=kt.get(C).programs;J!==void 0&&(J.forEach(function(ct){xt.releaseProgram(ct)}),C.isShaderMaterial&&xt.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,ct,dt,$,wt){J===null&&(J=mt);const Ht=$.isMesh&&$.matrixWorld.determinant()<0,Xt=Rl(C,J,ct,dt,$);Nt.setMaterial(dt,Ht);let zt=ct.index,Wt=1;if(dt.wireframe===!0){if(zt=b.getWireframeAttribute(ct),zt===void 0)return;Wt=2}const ae=ct.drawRange,ne=ct.attributes.position;let Se=ae.start*Wt,Ie=(ae.start+ae.count)*Wt;wt!==null&&(Se=Math.max(Se,wt.start*Wt),Ie=Math.min(Ie,(wt.start+wt.count)*Wt)),zt!==null?(Se=Math.max(Se,0),Ie=Math.min(Ie,zt.count)):ne!=null&&(Se=Math.max(Se,0),Ie=Math.min(Ie,ne.count));const $e=Ie-Se;if($e<0||$e===1/0)return;Ft.setup($,dt,Xt,ct,zt);let Oe,De=Bt;if(zt!==null&&(Oe=L.get(zt),De=re,De.setIndex(Oe)),$.isMesh)dt.wireframe===!0?(Nt.setLineWidth(dt.wireframeLinewidth*Tt()),De.setMode(I.LINES)):De.setMode(I.TRIANGLES);else if($.isLine){let ie=dt.linewidth;ie===void 0&&(ie=1),Nt.setLineWidth(ie*Tt()),$.isLineSegments?De.setMode(I.LINES):$.isLineLoop?De.setMode(I.LINE_LOOP):De.setMode(I.LINE_STRIP)}else $.isPoints?De.setMode(I.POINTS):$.isSprite&&De.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)yl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const ie=$._multiDrawStarts,ze=$._multiDrawCounts,_e=$._multiDrawCount,gn=zt?L.get(zt).bytesPerElement:1,$n=kt.get(dt).currentProgram.getUniforms();for(let Ne=0;Ne<_e;Ne++)$n.setValue(I,"_gl_DrawID",Ne),De.render(ie[Ne]/gn,ze[Ne])}else if($.isInstancedMesh)De.renderInstances(Se,$e,$.count);else if(ct.isInstancedBufferGeometry){const ie=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ze=Math.min(ct.instanceCount,ie);De.renderInstances(Se,$e,ze)}else De.render(Se,$e)};function Ve(C,J,ct){C.transparent===!0&&C.side===Ma&&C.forceSinglePass===!1?(C.side=Qn,C.needsUpdate=!0,ci(C,J,ct),C.side=us,C.needsUpdate=!0,ci(C,J,ct),C.side=Ma):ci(C,J,ct)}this.compile=function(C,J,ct=null){ct===null&&(ct=C),y=jt.get(ct),y.init(J),N.push(y),ct.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),C!==ct&&C.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const dt=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const wt=$.material;if(wt)if(Array.isArray(wt))for(let Ht=0;Ht<wt.length;Ht++){const Xt=wt[Ht];Ve(Xt,ct,$),dt.add(Xt)}else Ve(wt,ct,$),dt.add(wt)}),y=N.pop(),dt},this.compileAsync=function(C,J,ct=null){const dt=this.compile(C,J,ct);return new Promise($=>{function wt(){if(dt.forEach(function(Ht){kt.get(Ht).currentProgram.isReady()&&dt.delete(Ht)}),dt.size===0){$(C);return}setTimeout(wt,10)}Ct.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ae=null;function en(C){Ae&&Ae(C)}function mn(){ta.stop()}function Un(){ta.start()}const ta=new xy;ta.setAnimationLoop(en),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(C){Ae=C,Lt.setAnimationLoop(C),C===null?ta.stop():ta.start()},Lt.addEventListener("sessionstart",mn),Lt.addEventListener("sessionend",Un),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(J),J=Lt.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,J,z),y=jt.get(C,N.length),y.init(J),N.push(y),at.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F.setFromProjectionMatrix(at,Qi,J.reversedDepth),tt=this.localClippingEnabled,pt=Ot.init(this.clippingPlanes,tt),M=vt.get(C,U.length),M.init(),U.push(M),Lt.enabled===!0&&Lt.isPresenting===!0){const wt=D.xr.getDepthSensingMesh();wt!==null&&co(wt,J,-1/0,D.sortObjects)}co(C,J,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(St,Et),ht=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,ht&&$t.addToRenderList(M,C),this.info.render.frame++,pt===!0&&Ot.beginShadows();const ct=y.state.shadowsArray;Qt.render(ct,C,J),pt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=M.opaque,$=M.transmissive;if(y.setupLights(),J.isArrayCamera){const wt=J.cameras;if($.length>0)for(let Ht=0,Xt=wt.length;Ht<Xt;Ht++){const zt=wt[Ht];fs(dt,$,C,zt)}ht&&$t.render(C);for(let Ht=0,Xt=wt.length;Ht<Xt;Ht++){const zt=wt[Ht];Al(M,C,zt,zt.viewport)}}else $.length>0&&fs(dt,$,C,J),ht&&$t.render(C),Al(M,C,J);z!==null&&O===0&&(ue.updateMultisampleRenderTarget(z),ue.updateRenderTargetMipmap(z)),C.isScene===!0&&C.onAfterRender(D,C,J),Ft.resetDefaultState(),w=-1,R=null,N.pop(),N.length>0?(y=N[N.length-1],pt===!0&&Ot.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function co(C,J,ct,dt){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||F.intersectsSprite(C)){dt&&st.setFromMatrixPosition(C.matrixWorld).applyMatrix4(at);const Ht=rt.update(C),Xt=C.material;Xt.visible&&M.push(C,Ht,Xt,ct,st.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||F.intersectsObject(C))){const Ht=rt.update(C),Xt=C.material;if(dt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),st.copy(C.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),st.copy(Ht.boundingSphere.center)),st.applyMatrix4(C.matrixWorld).applyMatrix4(at)),Array.isArray(Xt)){const zt=Ht.groups;for(let Wt=0,ae=zt.length;Wt<ae;Wt++){const ne=zt[Wt],Se=Xt[ne.materialIndex];Se&&Se.visible&&M.push(C,Ht,Se,ct,st.z,ne)}}else Xt.visible&&M.push(C,Ht,Xt,ct,st.z,null)}}const wt=C.children;for(let Ht=0,Xt=wt.length;Ht<Xt;Ht++)co(wt[Ht],J,ct,dt)}function Al(C,J,ct,dt){const $=C.opaque,wt=C.transmissive,Ht=C.transparent;y.setupLightsView(ct),pt===!0&&Ot.setGlobalState(D.clippingPlanes,ct),dt&&Nt.viewport(G.copy(dt)),$.length>0&&ea($,J,ct),wt.length>0&&ea(wt,J,ct),Ht.length>0&&ea(Ht,J,ct),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function fs(C,J,ct,dt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[dt.id]===void 0&&(y.state.transmissionRenderTarget[dt.id]=new Ws(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?Sl:Ji,minFilter:Ys,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const wt=y.state.transmissionRenderTarget[dt.id],Ht=dt.viewport||G;wt.setSize(Ht.z*D.transmissionResolutionScale,Ht.w*D.transmissionResolutionScale);const Xt=D.getRenderTarget(),zt=D.getActiveCubeFace(),Wt=D.getActiveMipmapLevel();D.setRenderTarget(wt),D.getClearColor(gt),ft=D.getClearAlpha(),ft<1&&D.setClearColor(16777215,.5),D.clear(),ht&&$t.render(ct);const ae=D.toneMapping;D.toneMapping=ls;const ne=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),y.setupLightsView(dt),pt===!0&&Ot.setGlobalState(D.clippingPlanes,dt),ea(C,ct,dt),ue.updateMultisampleRenderTarget(wt),ue.updateRenderTargetMipmap(wt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ie=0,$e=J.length;Ie<$e;Ie++){const Oe=J[Ie],De=Oe.object,ie=Oe.geometry,ze=Oe.material,_e=Oe.group;if(ze.side===Ma&&De.layers.test(dt.layers)){const gn=ze.side;ze.side=Qn,ze.needsUpdate=!0,hs(De,ct,dt,ie,ze,_e),ze.side=gn,ze.needsUpdate=!0,Se=!0}}Se===!0&&(ue.updateMultisampleRenderTarget(wt),ue.updateRenderTargetMipmap(wt))}D.setRenderTarget(Xt,zt,Wt),D.setClearColor(gt,ft),ne!==void 0&&(dt.viewport=ne),D.toneMapping=ae}function ea(C,J,ct){const dt=J.isScene===!0?J.overrideMaterial:null;for(let $=0,wt=C.length;$<wt;$++){const Ht=C[$],Xt=Ht.object,zt=Ht.geometry,Wt=Ht.group;let ae=Ht.material;ae.allowOverride===!0&&dt!==null&&(ae=dt),Xt.layers.test(ct.layers)&&hs(Xt,J,ct,zt,ae,Wt)}}function hs(C,J,ct,dt,$,wt){C.onBeforeRender(D,J,ct,dt,$,wt),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(D,J,ct,dt,C,wt),$.transparent===!0&&$.side===Ma&&$.forceSinglePass===!1?($.side=Qn,$.needsUpdate=!0,D.renderBufferDirect(ct,J,dt,$,C,wt),$.side=us,$.needsUpdate=!0,D.renderBufferDirect(ct,J,dt,$,C,wt),$.side=Ma):D.renderBufferDirect(ct,J,dt,$,C,wt),C.onAfterRender(D,J,ct,dt,$,wt)}function ci(C,J,ct){J.isScene!==!0&&(J=mt);const dt=kt.get(C),$=y.state.lights,wt=y.state.shadowsArray,Ht=$.state.version,Xt=xt.getParameters(C,$.state,wt,J,ct),zt=xt.getProgramCacheKey(Xt);let Wt=dt.programs;dt.environment=C.isMeshStandardMaterial?J.environment:null,dt.fog=J.fog,dt.envMap=(C.isMeshStandardMaterial?We:Ye).get(C.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Mt),Wt=new Map,dt.programs=Wt);let ae=Wt.get(zt);if(ae!==void 0){if(dt.currentProgram===ae&&dt.lightsStateVersion===Ht)return Aa(C,Xt),ae}else Xt.uniforms=xt.getUniforms(C),C.onBeforeCompile(Xt,D),ae=xt.acquireProgram(Xt,zt),Wt.set(zt,ae),dt.uniforms=Xt.uniforms;const ne=dt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ne.clippingPlanes=Ot.uniform),Aa(C,Xt),dt.needsLights=Cl(C),dt.lightsStateVersion=Ht,dt.needsLights&&(ne.ambientLightColor.value=$.state.ambient,ne.lightProbe.value=$.state.probe,ne.directionalLights.value=$.state.directional,ne.directionalLightShadows.value=$.state.directionalShadow,ne.spotLights.value=$.state.spot,ne.spotLightShadows.value=$.state.spotShadow,ne.rectAreaLights.value=$.state.rectArea,ne.ltc_1.value=$.state.rectAreaLTC1,ne.ltc_2.value=$.state.rectAreaLTC2,ne.pointLights.value=$.state.point,ne.pointLightShadows.value=$.state.pointShadow,ne.hemisphereLights.value=$.state.hemi,ne.directionalShadowMap.value=$.state.directionalShadowMap,ne.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ne.spotShadowMap.value=$.state.spotShadowMap,ne.spotLightMatrix.value=$.state.spotLightMatrix,ne.spotLightMap.value=$.state.spotLightMap,ne.pointShadowMap.value=$.state.pointShadowMap,ne.pointShadowMatrix.value=$.state.pointShadowMatrix),dt.currentProgram=ae,dt.uniformsList=null,ae}function ds(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=Rc.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Aa(C,J){const ct=kt.get(C);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function Rl(C,J,ct,dt,$){J.isScene!==!0&&(J=mt),ue.resetTextureUnits();const wt=J.fog,Ht=dt.isMeshStandardMaterial?J.environment:null,Xt=z===null?D.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:so,zt=(dt.isMeshStandardMaterial?We:Ye).get(dt.envMap||Ht),Wt=dt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ae=!!ct.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ne=!!ct.morphAttributes.position,Se=!!ct.morphAttributes.normal,Ie=!!ct.morphAttributes.color;let $e=ls;dt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&($e=D.toneMapping);const Oe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,De=Oe!==void 0?Oe.length:0,ie=kt.get(dt),ze=y.state.lights;if(pt===!0&&(tt===!0||C!==R)){const sn=C===R&&dt.id===w;Ot.setState(dt,C,sn)}let _e=!1;dt.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==ze.state.version||ie.outputColorSpace!==Xt||$.isBatchedMesh&&ie.batching===!1||!$.isBatchedMesh&&ie.batching===!0||$.isBatchedMesh&&ie.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ie.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ie.instancing===!1||!$.isInstancedMesh&&ie.instancing===!0||$.isSkinnedMesh&&ie.skinning===!1||!$.isSkinnedMesh&&ie.skinning===!0||$.isInstancedMesh&&ie.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ie.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ie.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ie.instancingMorph===!1&&$.morphTexture!==null||ie.envMap!==zt||dt.fog===!0&&ie.fog!==wt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Ot.numPlanes||ie.numIntersection!==Ot.numIntersection)||ie.vertexAlphas!==Wt||ie.vertexTangents!==ae||ie.morphTargets!==ne||ie.morphNormals!==Se||ie.morphColors!==Ie||ie.toneMapping!==$e||ie.morphTargetsCount!==De)&&(_e=!0):(_e=!0,ie.__version=dt.version);let gn=ie.currentProgram;_e===!0&&(gn=ci(dt,J,$));let $n=!1,Ne=!1,Ra=!1;const Ze=gn.getUniforms(),Bn=ie.uniforms;if(Nt.useProgram(gn.program)&&($n=!0,Ne=!0,Ra=!0),dt.id!==w&&(w=dt.id,Ne=!0),$n||R!==C){Nt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ze.setValue(I,"projectionMatrix",C.projectionMatrix),Ze.setValue(I,"viewMatrix",C.matrixWorldInverse);const Ln=Ze.map.cameraPosition;Ln!==void 0&&Ln.setValue(I,At.setFromMatrixPosition(C.matrixWorld)),Dt.logarithmicDepthBuffer&&Ze.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ze.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,Ne=!0,Ra=!0)}if($.isSkinnedMesh){Ze.setOptional(I,$,"bindMatrix"),Ze.setOptional(I,$,"bindMatrixInverse");const sn=$.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ze.setValue(I,"boneTexture",sn.boneTexture,ue))}$.isBatchedMesh&&(Ze.setOptional(I,$,"batchingTexture"),Ze.setValue(I,"batchingTexture",$._matricesTexture,ue),Ze.setOptional(I,$,"batchingIdTexture"),Ze.setValue(I,"batchingIdTexture",$._indirectTexture,ue),Ze.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(I,"batchingColorTexture",$._colorsTexture,ue));const un=ct.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ut.update($,ct,gn),(Ne||ie.receiveShadow!==$.receiveShadow)&&(ie.receiveShadow=$.receiveShadow,Ze.setValue(I,"receiveShadow",$.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Bn.envMap.value=zt,Bn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&J.environment!==null&&(Bn.envMapIntensity.value=J.environmentIntensity),Ne&&(Ze.setValue(I,"toneMappingExposure",D.toneMappingExposure),ie.needsLights&&Hc(Bn,Ra),wt&&dt.fog===!0&&bt.refreshFogUniforms(Bn,wt),bt.refreshMaterialUniforms(Bn,dt,Z,ot,y.state.transmissionRenderTarget[C.id]),Rc.upload(I,ds(ie),Bn,ue)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Rc.upload(I,ds(ie),Bn,ue),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ze.setValue(I,"center",$.center),Ze.setValue(I,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(I,"normalMatrix",$.normalMatrix),Ze.setValue(I,"modelMatrix",$.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const sn=dt.uniformsGroups;for(let Ln=0,Qs=sn.length;Ln<Qs;Ln++){const Pi=sn[Ln];he.update(Pi,gn),he.bind(Pi,gn)}}return gn}function Hc(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Cl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,J,ct){const dt=kt.get(C);dt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),kt.get(C.texture).__webglTexture=J,kt.get(C.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ct,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){const ct=kt.get(C);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0};const fo=I.createFramebuffer();this.setRenderTarget=function(C,J=0,ct=0){z=C,B=J,O=ct;let dt=!0,$=null,wt=!1,Ht=!1;if(C){const zt=kt.get(C);if(zt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(I.FRAMEBUFFER,null),dt=!1;else if(zt.__webglFramebuffer===void 0)ue.setupRenderTarget(C);else if(zt.__hasExternalTextures)ue.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ne=C.depthTexture;if(zt.__boundDepthTexture!==ne){if(ne!==null&&kt.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(C)}}const Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ht=!0);const ae=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[J])?$=ae[J][ct]:$=ae[J],wt=!0):C.samples>0&&ue.useMultisampledRTT(C)===!1?$=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?$=ae[ct]:$=ae,G.copy(C.viewport),X.copy(C.scissor),ut=C.scissorTest}else G.copy(Vt).multiplyScalar(Z).floor(),X.copy(se).multiplyScalar(Z).floor(),ut=me;if(ct!==0&&($=fo),Nt.bindFramebuffer(I.FRAMEBUFFER,$)&&dt&&Nt.drawBuffers(C,$),Nt.viewport(G),Nt.scissor(X),Nt.setScissorTest(ut),wt){const zt=kt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+J,zt.__webglTexture,ct)}else if(Ht){const zt=J;for(let Wt=0;Wt<C.textures.length;Wt++){const ae=kt.get(C.textures[Wt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Wt,ae.__webglTexture,ct,zt)}}else if(C!==null&&ct!==0){const zt=kt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,ct)}w=-1},this.readRenderTargetPixels=function(C,J,ct,dt,$,wt,Ht,Xt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),zt){Nt.bindFramebuffer(I.FRAMEBUFFER,zt);try{const Wt=C.textures[Xt],ae=Wt.format,ne=Wt.type;if(!Dt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-dt&&ct>=0&&ct<=C.height-$&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xt),I.readPixels(J,ct,dt,$,Jt.convert(ae),Jt.convert(ne),wt))}finally{const Wt=z!==null?kt.get(z).__webglFramebuffer:null;Nt.bindFramebuffer(I.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,J,ct,dt,$,wt,Ht,Xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),zt)if(J>=0&&J<=C.width-dt&&ct>=0&&ct<=C.height-$){Nt.bindFramebuffer(I.FRAMEBUFFER,zt);const Wt=C.textures[Xt],ae=Wt.format,ne=Wt.type;if(!Dt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.bufferData(I.PIXEL_PACK_BUFFER,wt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xt),I.readPixels(J,ct,dt,$,Jt.convert(ae),Jt.convert(ne),0);const Ie=z!==null?kt.get(z).__webglFramebuffer:null;Nt.bindFramebuffer(I.FRAMEBUFFER,Ie);const $e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await MT(I,$e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,wt),I.deleteBuffer(Se),I.deleteSync($e),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,ct=0){const dt=Math.pow(2,-ct),$=Math.floor(C.image.width*dt),wt=Math.floor(C.image.height*dt),Ht=J!==null?J.x:0,Xt=J!==null?J.y:0;ue.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,ct,0,0,Ht,Xt,$,wt),Nt.unbindTexture()};const ps=I.createFramebuffer(),Gc=I.createFramebuffer();this.copyTextureToTexture=function(C,J,ct=null,dt=null,$=0,wt=null){wt===null&&($!==0?(yl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=$,$=0):wt=0);let Ht,Xt,zt,Wt,ae,ne,Se,Ie,$e;const Oe=C.isCompressedTexture?C.mipmaps[wt]:C.image;if(ct!==null)Ht=ct.max.x-ct.min.x,Xt=ct.max.y-ct.min.y,zt=ct.isBox3?ct.max.z-ct.min.z:1,Wt=ct.min.x,ae=ct.min.y,ne=ct.isBox3?ct.min.z:0;else{const un=Math.pow(2,-$);Ht=Math.floor(Oe.width*un),Xt=Math.floor(Oe.height*un),C.isDataArrayTexture?zt=Oe.depth:C.isData3DTexture?zt=Math.floor(Oe.depth*un):zt=1,Wt=0,ae=0,ne=0}dt!==null?(Se=dt.x,Ie=dt.y,$e=dt.z):(Se=0,Ie=0,$e=0);const De=Jt.convert(J.format),ie=Jt.convert(J.type);let ze;J.isData3DTexture?(ue.setTexture3D(J,0),ze=I.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ue.setTexture2DArray(J,0),ze=I.TEXTURE_2D_ARRAY):(ue.setTexture2D(J,0),ze=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,J.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,J.unpackAlignment);const _e=I.getParameter(I.UNPACK_ROW_LENGTH),gn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),$n=I.getParameter(I.UNPACK_SKIP_PIXELS),Ne=I.getParameter(I.UNPACK_SKIP_ROWS),Ra=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Oe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Wt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ne);const Ze=C.isDataArrayTexture||C.isData3DTexture,Bn=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){const un=kt.get(C),sn=kt.get(J),Ln=kt.get(un.__renderTarget),Qs=kt.get(sn.__renderTarget);Nt.bindFramebuffer(I.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let Pi=0;Pi<zt;Pi++)Ze&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,$,ne+Pi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.get(J).__webglTexture,wt,$e+Pi)),I.blitFramebuffer(Wt,ae,Ht,Xt,Se,Ie,Ht,Xt,I.DEPTH_BUFFER_BIT,I.NEAREST);Nt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||kt.has(C)){const un=kt.get(C),sn=kt.get(J);Nt.bindFramebuffer(I.READ_FRAMEBUFFER,ps),Nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gc);for(let Ln=0;Ln<zt;Ln++)Ze?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,$,ne+Ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,$),Bn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,wt,$e+Ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,wt),$!==0?I.blitFramebuffer(Wt,ae,Ht,Xt,Se,Ie,Ht,Xt,I.COLOR_BUFFER_BIT,I.NEAREST):Bn?I.copyTexSubImage3D(ze,wt,Se,Ie,$e+Ln,Wt,ae,Ht,Xt):I.copyTexSubImage2D(ze,wt,Se,Ie,Wt,ae,Ht,Xt);Nt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Bn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(ze,wt,Se,Ie,$e,Ht,Xt,zt,De,ie,Oe.data):J.isCompressedArrayTexture?I.compressedTexSubImage3D(ze,wt,Se,Ie,$e,Ht,Xt,zt,De,Oe.data):I.texSubImage3D(ze,wt,Se,Ie,$e,Ht,Xt,zt,De,ie,Oe):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,wt,Se,Ie,Ht,Xt,De,ie,Oe.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,wt,Se,Ie,Oe.width,Oe.height,De,Oe.data):I.texSubImage2D(I.TEXTURE_2D,wt,Se,Ie,Ht,Xt,De,ie,Oe);I.pixelStorei(I.UNPACK_ROW_LENGTH,_e),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$n),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ra),wt===0&&J.generateMipmaps&&I.generateMipmap(ze),Nt.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&ue.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ue.setTextureCube(C,0):C.isData3DTexture?ue.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ue.setTexture2DArray(C,0):ue.setTexture2D(C,0),Nt.unbindTexture()},this.resetState=function(){B=0,O=0,z=null,Nt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}function iC({performance:o=!1,reduced:e=!1}){const i=ye.useRef(null);return ye.useEffect(()=>{const s=i.current;let l;try{l=new Ty({antialias:!o,alpha:!0})}catch{return}l.setPixelRatio(Math.min(devicePixelRatio,o?1:1.6)),s.appendChild(l.domElement);const c=new ly;c.fog=new Ic(725280,.045);const h=new Kn(55,1,.1,100);h.position.z=14,c.add(new my(10477567,725280,1.4));const d=new kp(61695,90,40);d.position.set(5,4,6),c.add(d);const m=new pl({color:1461859,roughness:.25,metalness:.85,emissive:61695,emissiveIntensity:.18}),p=[];for(let z=0;z<(o?5:9);z++){const w=new Zi,R=new bn(new Bc(1,.22,12,36),m);w.add(R);for(let G=0;G<8;G++){const X=new bn(new Ks(.32,.55,.35),m),ut=G/8*Math.PI*2;X.position.set(Math.cos(ut)*1.15,Math.sin(ut)*1.15,0),X.rotation.z=ut,w.add(X)}w.position.set((Math.random()-.5)*20,(Math.random()-.5)*10,-4-Math.random()*7),w.rotation.set(Math.random(),Math.random(),0),c.add(w),p.push(w)}const _=new bn(new lm(1.7,.42,o?80:160,18),new pl({color:947344,roughness:.15,metalness:.9,emissive:61695,emissiveIntensity:.25}));_.position.set(-6,1.5,-3),c.add(_);const g=o?350:1200,x=new Float32Array(g*3);for(let z=0;z<g;z++)x[z*3]=(Math.random()-.5)*30,x[z*3+1]=(Math.random()-.5)*16,x[z*3+2]=-Math.random()*14;const S=new In;S.setAttribute("position",new Mi(x,3));const E=new cy(S,new sm({color:6809849,size:.05,transparent:!0,opacity:.8}));c.add(E);let A=0,M=0,y=0;const U=z=>{A=z.clientX/innerWidth-.5,M=z.clientY/innerHeight-.5},N=()=>y=scrollY;addEventListener("pointermove",U),addEventListener("scroll",N,{passive:!0});const D=()=>{l.setSize(innerWidth,innerHeight),h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix()};D(),addEventListener("resize",D);const H=new _y;let B;const O=()=>{B=requestAnimationFrame(O);const z=e?0:H.getElapsedTime();p.forEach((w,R)=>{w.rotation.z=z*(R%2?.25:-.2),w.position.y+=Math.sin(z+R)*.0015}),_.rotation.x=z*.25,_.rotation.y=z*.35,E.rotation.y=z*.02,h.position.x=A*2.2,h.position.y=-M*1.4-y*.0012,h.lookAt(0,0,-3),l.render(c,h)};return O(),()=>{cancelAnimationFrame(B),removeEventListener("pointermove",U),removeEventListener("scroll",N),removeEventListener("resize",D),l.dispose(),s.innerHTML=""}},[o,e]),V.jsx("div",{ref:i,"aria-hidden":!0,className:"fixed inset-0 -z-10 opacity-80"})}function aC({workshop:o,onTask:e,performance:i=!1,reduced:s=!1}){const l=ye.useRef(null),[c,h]=ye.useState("اسحب للتدوير • اضغط العناصر المضيئة لإنجاز المهام");return ye.useEffect(()=>{const d=l.current;if(!d)return;let m;try{m=new Ty({antialias:!i,powerPreference:"high-performance"})}catch{h("WebGL غير متاح على هذا الجهاز");return}m.setPixelRatio(Math.min(devicePixelRatio,i?1:1.8)),m.shadowMap.enabled=!i,m.shadowMap.type=Fx,m.toneMapping=Gx,m.toneMappingExposure=1.15,d.appendChild(m.domElement);const p=new ly;p.background=new Ee(725280),p.fog=new Ic(725280,.028);const _=new Kn(48,1,.1,100);let g=.6,x=1.05,S=13,E=g;p.add(new my(10477567,1120295,1.1));const A=new v1(16777215,2.4);A.position.set(6,10,4),A.castShadow=!i,A.shadow.mapSize.set(1024,1024),p.add(A);const M=new kp(61695,60,30);M.position.set(-5,4,3),p.add(M);const y=new kp(16758891,35,25);y.position.set(5,3,-4),p.add(y);const U=(st,mt=.45,ht=.55,Tt=0)=>new pl({color:st,roughness:mt,metalness:ht,emissive:Tt,emissiveIntensity:Tt?1.4:0}),N=(st,mt,ht,Tt,I=0,et=0,Ct=0,Dt=p)=>{const Nt=new bn(new Ks(st,mt,ht),Tt);return Nt.position.set(I,et,Ct),Nt.castShadow=Nt.receiveShadow=!0,Dt.add(Nt),Nt},D=(st,mt,ht,Tt,I=0,et=0,Ct=0,Dt=p,Nt=28)=>{const te=new bn(new rm(st,mt,ht,Nt),Tt);return te.position.set(I,et,Ct),te.castShadow=te.receiveShadow=!0,Dt.add(te),te},H=new bn(new bl(34,24),new pl({color:1055278,roughness:.18,metalness:.75}));H.rotation.x=-Math.PI/2,H.receiveShadow=!0,p.add(H);const B=new y1(32,32,61695,1981023);B.position.y=.02,B.material.transparent=!0,B.material.opacity=.35,p.add(B);for(let st=-3;st<=3;st++)N(3.6,5.4,.18,U(1254207,.6,.3),st*3.8,2.7,-7.5);for(let st=-2;st<=2;st++)D(.5,.7,.25,U(2236962,.3,.8,16769704),st*4,5.6,-1),D(.03,.03,1.4,U(3355443),st*4,6.4,-1);const O=(st,mt)=>{N(3.2,.18,1.2,U(9067059,.7,.1),st,1.05,mt),[[-1.4,-.45],[1.4,-.45],[-1.4,.45],[1.4,.45]].forEach(ht=>N(.12,1,.12,U(3359061,.4,.8),st+ht[0],.5,mt+ht[1])),N(.7,.35,.5,U(14427686,.5,.3),st-.8,1.32,mt),N(.5,.12,.35,U(61695,.3,.2,61695),st+.7,1.2,mt)};O(-4.6,2.6),O(4.6,2.6),O(0,-5.6);const z=[],w=(st,mt)=>{st.userData.task=mt,z.push(st);const ht=new bn(new Bc(.55,.035,10,40),U(61695,.2,.1,61695));ht.position.copy(st.position),ht.rotation.x=Math.PI/2,p.add(ht),st.userData.ring=ht},R=[];if(o==="robotics"){D(1.1,1.3,.5,U(3359061,.35,.85),0,.25,0);const st=new Zi;st.position.y=.5,p.add(st),N(.8,1.6,.8,U(16096779,.35,.6),0,.8,0,st);const mt=new Zi;mt.position.set(0,1.6,0),st.add(mt),N(2.6,.45,.45,U(16498468,.3,.65),1.2,0,0,mt),D(.42,.42,.7,U(2042167,.3,.9),0,0,0,mt).rotation.x=Math.PI/2;const ht=new Zi;ht.position.set(2.5,0,0),mt.add(ht),N(2,.35,.35,U(15067115,.25,.8),.9,0,0,ht),D(.34,.34,.6,U(1120295,.3,.9),0,0,0,ht).rotation.x=Math.PI/2;const Tt=new Zi;Tt.position.set(1.9,-.3,0),ht.add(Tt),N(.18,.8,.12,U(61695,.3,.5,61695),-.18,-.3,0,Tt),N(.18,.8,.12,U(61695,.3,.5,61695),.18,-.3,0,Tt);const I=N(.65,.65,.65,U(2278750,.4,.4),3.4,.35,1.6);w(I,2);const et=D(.28,.28,.5,U(61695,.2,.3,61695),-3,1.5,-2);w(et,1);const Ct=D(.5,.5,.8,U(15680580,.35,.6),-2.6,.6,1.8);w(Ct,0),N(6,.25,1.1,U(2042167,.5,.7),0,.55,3.4);for(let Dt=-2;Dt<=2;Dt++)N(.7,.55,.7,U(Dt%2?3718648:16096779,.5,.3),Dt*1.25,1,3.4);R.push(Dt=>{st.rotation.y=Math.sin(Dt*.6)*.7,mt.rotation.z=.45+Math.sin(Dt*.9)*.28,ht.rotation.z=-.8+Math.cos(Dt*.9)*.35,Tt.rotation.y=Dt*1.2})}else if(o==="ev"){const st=new Zi;p.add(st),N(5.6,.85,2.2,U(959977,.18,.85),0,.95,0,st),N(2.7,.8,1.95,new pl({color:725280,roughness:.08,metalness:.9,transparent:!0,opacity:.92}),-.2,1.7,0,st),N(5.7,.22,2.25,U(1120295,.4,.8),0,.48,0,st);const mt=[];[[-1.9,1.12],[1.9,1.12],[-1.9,-1.12],[1.9,-1.12]].forEach((et,Ct)=>{const Dt=D(.55,.55,.35,U(592139,.85,.1),et[0],.55,et[1],st,36);Dt.rotation.x=Math.PI/2;const Nt=D(.24,.24,.38,U(15067115,.2,.95),et[0],.55,et[1],st,24);Nt.rotation.x=Math.PI/2,mt.push(Dt,Nt),Ct===0&&w(Dt,1)}),N(.25,.18,1.7,U(16777215,.2,.2,16777215),2.85,1.05,0,st),N(.2,.16,1.7,U(15680580,.2,.2,15680580),-2.85,1.05,0,st);const ht=N(3.4,.35,1.5,U(2278750,.3,.5,1483594),0,.25,2.4);w(ht,0),N(.8,1.7,.6,U(15067115,.35,.6),4.2,.85,-2.4),N(.55,.7,.08,U(61695,.2,.2,61695),4.2,1.25,-2.05);const Tt=D(.22,.22,.7,U(16096779,.4,.5),3.2,.7,-1.6);Tt.rotation.z=1.1,w(Tt,2);const I=new Xp([new q(4.2,1.2,-2.1),new q(3.6,.4,-1.2),new q(2.8,.8,-.6)]);p.add(new bn(new Lc(I,24,.045,8),U(1120295,.6,.3))),R.push(et=>{st.position.y=Math.sin(et*1.4)*.035,mt.forEach(Ct=>Ct.rotation.y=et*.8),ht.material.emissiveIntensity=1+Math.sin(et*3)*.6})}else{const st=[];for(let Tt=-2;Tt<=2;Tt++){const I=N(1.5,3.6,1,U(1120295,.35,.85),Tt*2,1.8,-3.2);st.push(I);for(let et=0;et<6;et++){N(1.25,.32,.06,U(2042167,.4,.7),Tt*2,.55+et*.52,-2.66);const Ct=N(.09,.09,.05,U(et%2?2278750:61695,.2,.1,et%2?2278750:61695),Tt*2-.45,.55+et*.52,-2.6);R.push(Dt=>{Ct.material.emissiveIntensity=.6+Math.abs(Math.sin(Dt*3+Tt+et))*1.8})}}w(st[2],1);const mt=U(16096779,.5,.3);for(let Tt=-1;Tt<=1;Tt++){const I=new Xp([new q(Tt*2,3.4,-2.7),new q(Tt*2+.7,2,0),new q(0,1.2,2.4)]),et=new bn(new Lc(I,32,.04,8),Tt===0?U(61695,.3,.2,61695):mt);p.add(et),Tt===0&&w(et,0)}const ht=N(3.2,1.8,.12,U(132631,.15,.6,959977),0,2.2,2.8);w(ht,2);for(let Tt=0;Tt<7;Tt++)N(2.6-Tt%3*.5,.09,.05,U(61695,.2,.1,61695),-.2,2.85-Tt*.22,2.72);N(4,.18,1.3,U(3359061,.5,.7),0,1,3.2),R.push(Tt=>{ht.material.emissiveIntensity=.8+Math.sin(Tt*2)*.35})}const G=i?250:900,X=new Float32Array(G*3);for(let st=0;st<G;st++)X[st*3]=(Math.random()-.5)*26,X[st*3+1]=Math.random()*7,X[st*3+2]=(Math.random()-.5)*18;const ut=new In;ut.setAttribute("position",new Mi(X,3));const gt=new cy(ut,new sm({color:61695,size:.045,transparent:!0,opacity:.75}));p.add(gt);const ft=()=>{const st=d.clientWidth,mt=d.clientHeight||480;m.setSize(st,mt),_.aspect=st/mt,_.updateProjectionMatrix()};ft();const j=new ResizeObserver(ft);j.observe(d);let ot=!1,Z=0,St=0;const Et=st=>{ot=!0,Z=st.clientX,St=st.clientY},Vt=()=>ot=!1,se=st=>{st.clientX/innerWidth-.5,ot&&(E-=(st.clientX-Z)*.006,x=yT.clamp(x-(st.clientY-St)*.004,.55,1.35),Z=st.clientX,St=st.clientY)};d.addEventListener("pointerdown",Et),addEventListener("pointerup",Vt),d.addEventListener("pointermove",se);const me=new x1,F=new oe,pt=st=>{const mt=m.domElement.getBoundingClientRect();F.set((st.clientX-mt.left)/mt.width*2-1,-((st.clientY-mt.top)/mt.height)*2+1),me.setFromCamera(F,_);const ht=me.intersectObjects(z,!1)[0];ht&&(e?.(ht.object.userData.task),h("أحسنت! تم إنجاز مهمة داخل الورشة ✅"))};m.domElement.addEventListener("click",pt);const tt=new _y;let at;const At=()=>{at=requestAnimationFrame(At);const st=s?0:tt.getElapsedTime();g+=(E-g)*.06;const mt=S+Math.sin(st*.35)*.5;_.position.set(Math.sin(g)*Math.sin(x)*mt,Math.cos(x)*mt+1.6,Math.cos(g)*Math.sin(x)*mt),_.lookAt(0,1.2,0),R.forEach(ht=>ht(st)),gt.rotation.y=st*.025,M.intensity=55+Math.sin(st*2.2)*10,z.forEach((ht,Tt)=>{ht.userData.ring&&(ht.userData.ring.scale.setScalar(1+Math.sin(st*3+Tt)*.14),ht.userData.ring.rotation.z=st)}),m.render(p,_)};return At(),()=>{cancelAnimationFrame(at),j.disconnect(),d.removeEventListener("pointerdown",Et),removeEventListener("pointerup",Vt),d.removeEventListener("pointermove",se),m.dispose(),d.innerHTML="",p.traverse(st=>{st.geometry?.dispose(),st.material&&(Array.isArray(st.material)?st.material:[st.material]).forEach(mt=>mt.dispose())})}},[o,i,s]),V.jsxs("div",{className:"relative h-[480px] max-md:h-[380px] overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#0B1120]",children:[V.jsx("div",{ref:l,className:"absolute inset-0 cursor-grab active:cursor-grabbing touch-none"}),V.jsxs("div",{className:"absolute bottom-3 right-3 left-3 flex justify-between gap-2 text-xs",children:[V.jsx("span",{className:"glass px-3 py-2 rounded-full",children:c}),V.jsx("span",{className:"glass px-3 py-2 rounded-full text-cyan-200",children:"محاكاة 3D مدمجة"})]})]})}const Oc=[{id:"we",name:"مدارس WE للتكنولوجيا التطبيقية",cat:"اتصالات",spec:"البرمجة والشبكات والاتصالات",gov:"القاهرة والجيزة ومحافظات",min:230,partner:"المصرية للاتصالات WE"},{id:"sewedy",name:"أكاديمية السويدي للتكنولوجيا",cat:"اتصالات",spec:"الذكاء الاصطناعي والبرمجة",gov:"العاشر من رمضان",min:240,partner:"السويدي"},{id:"ghabbour",name:"مدرسة غبور للتكنولوجيا التطبيقية",cat:"صناعة",spec:"صيانة السيارات",gov:"القاهرة",min:210,partner:"غبور أوتو"},{id:"vw",name:"مدرسة فولكس فاجن",cat:"صناعة",spec:"ميكاترونيكس السيارات",gov:"القاهرة",min:220,partner:"فولكس فاجن"},{id:"dabaa",name:"مدرسة الضبعة النووية",cat:"صناعة",spec:"الطاقة النووية",gov:"مطروح",min:260,partner:"هيئة المحطات النووية"},{id:"elaraby",name:"مدارس العربي للتكنولوجيا",cat:"صناعة",spec:"الميكاترونيكس والإلكترونيات",gov:"المنوفية والقاهرة",min:225,partner:"مجموعة العربي"},{id:"btech",name:"مدرسة بي تك",cat:"تجارة",spec:"التسويق واللوجستيات",gov:"القاهرة",min:200,partner:"بي تك"},{id:"fathalla",name:"مدرسة فتح الله",cat:"تجارة",spec:"اللوجستيات وسلاسل الإمداد",gov:"الإسكندرية",min:195,partner:"فتح الله"},{id:"gold",name:"مدرسة إيجيبت جولد",cat:"متخصصة",spec:"الحلي والمجوهرات",gov:"القاهرة",min:205,partner:"إيجيبت جولد"},{id:"hotel",name:"مدارس الفندقة التطبيقية",cat:"متخصصة",spec:"الفندقة والسياحة",gov:"محافظات سياحية",min:190,partner:"شركاء فندقة"},{id:"agri",name:"مدارس الزراعة الحديثة",cat:"متخصصة",spec:"الزراعة الذكية",gov:"محافظات زراعية",min:190,partner:"شركاء زراعة"}],Jr={robotics:{id:"robotics",name:"ورشة الميكاترونيكس والروبوتات",icon:"🦾",scene:"RoboticsScene",tasks:["افحص مفصل الذراع الروبوتية","عاير حساس المسافة","شغّل خط الإنتاج التجريبي"]},ev:{id:"ev",name:"ورشة صيانة السيارات الكهربائية",icon:"🚗",scene:"ElectricCarScene",tasks:["افحص بطارية السيارة","اختبر محرك العجلة","راجع دائرة الشحن"]},network:{id:"network",name:"ورشة البرمجة والشبكات",icon:"🖥️",scene:"NetworkScene",tasks:["وصّل كابل الشبكة","فعّل السيرفر","اختبر سرعة الاتصال"]}},Sc=o=>String(o||"").toLowerCase().replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();function sC({cat:o="الكل",q:e="",gov:i=""}={}){const s=Sc(e);return Oc.filter(l=>(o==="الكل"||l.cat===o)&&(!i||Sc(l.gov).includes(Sc(i)))&&(!s||Sc(l.name+l.spec+l.partner+l.gov).includes(s)))}function rC(o,e){if(o=+o,e=+e,!o||!e)return{ok:!1,msg:"أدخل المجموع والسن",schools:[]};if(e>=18)return{ok:!1,msg:"السن لازم يكون أقل من 18 سنة",schools:[]};const i=Oc.filter(s=>o>=s.min);return{ok:i.length>0,msg:i.length?`مناسب مبدئيًا لـ ${i.length} مدرسة حسب الحد الاسترشادي`:"المجموع أقل من الحدود الاسترشادية الحالية، راجع تنسيق السنة",schools:i}}function oC(o,e){let i=0;for(const s of o+e)i=i*31+s.charCodeAt(0)>>>0;return"FA-"+i.toString(36).toUpperCase().padStart(6,"0").slice(0,6)}function Ox(o){return{type:"CHANGE_SCENE",gameObject:"WorkshopManager",method:"LoadWorkshop",value:Jr[o]?.scene||o}}function tp(o,e){return e?Math.round(o/e*100):0}function lC(o=new Date){return[1,2,3].map(e=>{const i=new Date(o);return i.setDate(i.getDate()+e),i.setHours(17,0,0,0),i.toISOString()})}const zx=["قسم الميكاترونيكس والروبوتات","قسم صيانة السيارات الكهربائية","قسم البرمجة والشبكات","قسم الدوائر الكهربائية والإلكترونيات","قسم الاتصالات","قسم آخر"],Px=["الصف الأول","الصف الثاني","الصف الثالث","خريج / متدرب خارجي"],by=o=>[...new Set(String(o||"").split(/[\n,،;؛]+/).map(e=>e.trim()).filter(Boolean))];function uC(o={}){const e={},i=(l,c)=>{String(o[l]||"").trim()||(e[l]=`من فضلك أدخل ${c}`)};i("name","اسم الطالب"),i("school","اسم المدرسة"),i("department","القسم"),i("workshop","الورشة"),i("grade","الصف الدراسي"),i("gov","المحافظة"),i("device","نوع الجهاز"),i("guardianName","اسم ولي الأمر"),i("guardianPhone","رقم هاتف ولي الأمر"),String(o.name||"").trim().length>0&&String(o.name).trim().split(/\s+/).length<2&&(e.name="اكتب اسم الطالب ثنائي على الأقل");const s=String(o.guardianPhone||"").replace(/[\s-]/g,"");return s&&!/^(\+?20)?01[0125]\d{8}$/.test(s)&&(e.guardianPhone="رقم هاتف ولي الأمر غير صحيح (مثال: 01012345678)"),by(o.supervisors).length===0&&(e.supervisors="اكتب اسم مدرس قائم واحد على الأقل، وافصل بين الأسماء بفاصلة"),{ok:Object.keys(e).length===0,errors:e}}function cC(o={},e="فني متدرب",i=[]){const s=uC(o);if(!s.ok)return{ok:!1,errors:s.errors,pass:null};const l=by(o.supervisors),c={name:o.name.trim(),school:o.school.trim(),department:o.department,workshop:o.workshop,spec:o.workshop,grade:o.grade,gov:o.gov,device:o.device,supervisors:l,guardianName:o.guardianName.trim(),guardianPhone:String(o.guardianPhone).replace(/[\s-]/g,""),role:e,code:oC(o.name,o.school+o.department+o.workshop),slot:o.slot||i[0]||new Date().toISOString(),created:new Date().toISOString()};return{ok:!0,errors:{},pass:c}}function fC({workshop:o,onTask:e,performance:i,reduced:s}){const l=ye.useRef(null),c=ye.useRef(null),h=ye.useRef(null),[d,m]=ye.useState("checking"),[p,_]=ye.useState(0);ye.useEffect(()=>{let x=!1;return fetch("unity-build/build.loader.js",{method:"HEAD"}).then(async S=>{if(x)return;if(!S.ok){m("fallback");return}m("loading");const E=document.createElement("script");E.src="unity-build/build.loader.js",E.onload=async()=>{try{const A=await window.createUnityInstance(l.current,{dataUrl:"unity-build/build.data",frameworkUrl:"unity-build/build.framework.js",codeUrl:"unity-build/build.wasm",streamingAssetsUrl:"unity-build/StreamingAssets",companyName:"FutureAcademy",productName:"VirtualWorkshops",productVersion:"1.0"},y=>_(Math.round(y*100)));if(x){A.Quit?.();return}h.current=A,m("unity");const M=Ox(o);A.SendMessage(M.gameObject,M.method,M.value)}catch{m("fallback")}},E.onerror=()=>m("fallback"),document.body.appendChild(E)}).catch(()=>!x&&m("fallback")),()=>{x=!0,h.current?.Quit?.()}},[]),ye.useEffect(()=>{if(d==="unity"&&h.current){const x=Ox(o);h.current.SendMessage(x.gameObject,x.method,x.value)}},[o,d]);const g=()=>c.current?.requestFullscreen?.();return d==="fallback"?V.jsxs("div",{ref:c,children:[V.jsx(aC,{workshop:o,onTask:e,performance:i,reduced:s}),V.jsx("button",{onClick:g,className:"btn-ghost mt-3",children:"⛶ ملء الشاشة"})]}):V.jsxs("div",{ref:c,className:"relative h-[480px] max-md:h-[380px] rounded-3xl overflow-hidden border border-cyan-300/25 bg-black",children:[V.jsx("canvas",{ref:l,className:"w-full h-full block"}),d!=="unity"&&V.jsx("div",{className:"absolute inset-0 grid place-items-center bg-[#0B1120]/90",children:V.jsxs("div",{className:"w-72 text-center",children:[V.jsx("div",{className:"text-5xl mb-4 animate-pulse",children:"⚙️"}),V.jsxs("p",{className:"mb-3",children:["جاري تحميل محرك Unity… ",p,"%"]}),V.jsx("div",{className:"h-3 rounded-full bg-white/10 overflow-hidden",children:V.jsx("div",{className:"h-full bg-cyan-300 transition-all",style:{width:p+"%"}})})]})}),V.jsx("button",{onClick:g,className:"btn-ghost absolute bottom-3 left-3",children:"⛶ ملء الشاشة"})]})}const Ix=["القاهرة","الجيزة","الإسكندرية","المنوفية","مطروح","العاشر من رمضان","أخرى"],Mc=[["الافتتاحية والمشكلة الواقعية",10],["العرض العملي",20],["التطبيق داخل المحاكي",30],["التقييم والشهادة",15]],hC=[["نظام الدراسة","🎓","3 سنوات • 70% تدريب عملي بالمصانع • 30% نظري • مصروفات رمزية 100-200 جنيه"],["شروط القبول","📋","شهادة إعدادية بتنسيق 190-260 درجة • السن أقل من 18 • اختبارات إنجليزي ورياضيات وعلوم • مقابلة شخصية"],["المميزات","🏆","دبلوم دولي • مكافآت مالية أثناء التدريب • أولوية التعيين بالشركات الشريكة"],["المسارات الجامعية","🚀","الجامعات التكنولوجية • المعاهد الفنية • كليات الهندسة والحاسبات بالمعادلة"]];function dC(){const[o,e]=ye.useState("robotics"),[i,s]=ye.useState(()=>JSON.parse(localStorage.getItem("fa-done")||"{}")),[l,c]=ye.useState(localStorage.getItem("fa-role")||"فني متدرب"),[h,d]=ye.useState(localStorage.getItem("fa-perf")==="1"),[m,p]=ye.useState(matchMedia("(prefers-reduced-motion: reduce)").matches),[_,g]=ye.useState("الكل"),[x,S]=ye.useState(""),[E,A]=ye.useState(""),[M,y]=ye.useState([]),[U,N]=ye.useState(""),[D,H]=ye.useState(""),[B,O]=ye.useState(null),[z,w]=ye.useState(()=>({name:"",school:"",department:zx[0],workshop:Jr.robotics.name,grade:Px[0],gov:"القاهرة",device:"موبايل",supervisors:"",guardianName:"",guardianPhone:"",slot:"",...JSON.parse(localStorage.getItem("fa-booking-form")||"{}")})),[R,G]=ye.useState({}),[X,ut]=ye.useState(()=>JSON.parse(localStorage.getItem("fa-pass")||"null")),[gt,ft]=ye.useState(0),[j,ot]=ye.useState(Mc[0][1]*60),[Z,St]=ye.useState(!1),[Et,Vt]=ye.useState(0),se=ye.useMemo(lC,[]),me=Jr[o].tasks,F=i[o]||[],pt=Object.values(i).flat().length,tt=9,at=tp(pt,tt);ye.useEffect(()=>{localStorage.setItem("fa-done",JSON.stringify(i))},[i]),ye.useEffect(()=>{localStorage.setItem("fa-role",l)},[l]),ye.useEffect(()=>{localStorage.setItem("fa-perf",h?"1":"0")},[h]),ye.useEffect(()=>{localStorage.setItem("fa-booking-form",JSON.stringify(z))},[z]),ye.useEffect(()=>{if(!Z)return;const et=setInterval(()=>ot(Ct=>Ct>0?Ct-1:(ft(Dt=>{const Nt=Math.min(Dt+1,3);return ot(Mc[Nt][1]*60),Dt===3&&St(!1),Nt}),0)),1e3);return()=>clearInterval(et)},[Z]);const At=et=>s(Ct=>{const Dt=new Set(Ct[o]||[]);return Dt.add(et),{...Ct,[o]:[...Dt]}}),st=sC({cat:_,q:x,gov:E}),mt=et=>{et.preventDefault();const Ct=cC(z,l,se);if(!Ct.ok){G(Ct.errors);return}G({}),ut(Ct.pass),localStorage.setItem("fa-pass",JSON.stringify(Ct.pass))},ht=(et,Ct)=>{w(Dt=>({...Dt,[et]:Ct})),G(Dt=>({...Dt,[et]:void 0}))},Tt=async()=>{if(!X)return;const et=`بطاقة دخول ورشة أكاديمية المستقبل
الطالب: ${X.name} • ${X.grade||""}
المدرسة: ${X.school||"—"} • القسم: ${X.department||"—"}
الورشة: ${X.workshop||X.spec}
المدرسون القائمون: ${(X.supervisors||[]).join("، ")||"—"}
ولي الأمر: ${X.guardianName||"—"} ${X.guardianPhone||""}
الكود: ${X.code}`;navigator.share?await navigator.share({title:"بطاقة دخول 3D",text:et}).catch(()=>{}):await navigator.clipboard?.writeText(et)},I=[["#hero","ابدأ من هنا واختر دورك"],["#lab","ادخل الورشة واضغط العناصر المضيئة"],["#guide","اقلب البطاقات لتعرف نظام الدراسة"],["#schools","فلتر المدارس وقارن بينها"],["#booking","احجز واصدر بطاقتك وشهادتك"]];return V.jsxs("div",{className:"min-h-screen text-white",children:[V.jsx(iC,{performance:h,reduced:m}),V.jsx("header",{className:"fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#0B1120]/70 border-b border-white/10",children:V.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap",children:[V.jsxs("a",{href:"#hero",className:"font-black text-lg",children:["⚙️ أكاديمية ",V.jsx("span",{className:"text-cyan-300",children:"المستقبل"})]}),V.jsxs("nav",{className:"flex gap-3 text-sm max-md:hidden",children:[V.jsx("a",{href:"#lab",children:"المختبر 3D"}),V.jsx("a",{href:"#guide",children:"الدليل"}),V.jsx("a",{href:"#schools",children:"المدارس"}),V.jsx("a",{href:"#booking",children:"الحجز"})]}),V.jsxs("div",{className:"mr-auto flex gap-2 flex-wrap",children:[V.jsxs("select",{"aria-label":"الدور",value:l,onChange:et=>c(et.target.value),className:"input !w-auto !py-1.5",children:[V.jsx("option",{children:"فني متدرب"}),V.jsx("option",{children:"مهندس متدرب"}),V.jsx("option",{children:"ولي أمر"})]}),V.jsx("button",{className:"btn-ghost !py-1.5",onClick:()=>d(!h),children:h?"⚡ وضع الأداء: يعمل":"وضع الأداء"}),V.jsx("button",{className:"btn-ghost !py-1.5",onClick:()=>p(!m),children:m?"الحركة: مخفضة":"تقليل الحركة"}),V.jsx("button",{className:"btn-ghost !py-1.5",onClick:()=>{Vt(1),document.querySelector("#hero")?.scrollIntoView({behavior:"smooth"})},children:"🧭 جولة"})]})]})}),V.jsxs("main",{className:"max-w-7xl mx-auto px-4 pt-28 pb-20 space-y-24",children:[V.jsxs("section",{id:"hero",className:"text-center py-14",children:[V.jsx("p",{className:"glass inline-block px-4 py-2 rounded-full text-cyan-200 text-sm",children:"مصنع ومختبر افتراضي ثلاثي الأبعاد • Virtual Industrial Metaverse"}),V.jsxs("h1",{className:"text-5xl max-md:text-3xl font-black leading-tight mt-6",children:["عِش تجربة التدريب العملي ",V.jsx("span",{className:"text-cyan-300 drop-shadow-[0_0_18px_#00F0FF]",children:"ثلاثي الأبعاد"}),V.jsx("br",{}),"لمدارس التكنولوجيا التطبيقية"]}),V.jsxs("p",{className:"text-slate-300 max-w-2xl mx-auto mt-5",children:["ادخل كـ",l," إلى ورش حقيقية من منزلك: جرّب المعدات بيدك، أنجز مهام تفاعلية، واحصل على بطاقة دخول وشهادة تجريبية."]}),V.jsxs("div",{className:"flex gap-3 justify-center mt-8 flex-wrap",children:[V.jsx("a",{href:"#lab",className:"btn-primary",children:"🥽 ادخل المختبر الافتراضي 3D"}),V.jsx("a",{href:"#schools",className:"btn-ghost !px-6 !py-3",children:"استكشف المدارس والتخصصات"})]}),V.jsx("div",{className:"grid grid-cols-4 max-md:grid-cols-2 gap-3 mt-12 text-center",children:[["70%","تدريب عملي"],["3","ورش محاكاة"],[at+"%","تقدمك الكلي"],["75 د","ورشة كاملة"]].map(et=>V.jsxs("div",{className:"glass rounded-3xl p-5",children:[V.jsx("b",{className:"text-3xl text-cyan-300",children:et[0]}),V.jsx("p",{className:"text-slate-300 text-sm mt-1",children:et[1]})]},et[1]))})]}),V.jsxs("section",{id:"lab",children:[V.jsx("h2",{className:"h2",children:"🏭 المختبر الافتراضي التفاعلي"}),V.jsx("p",{className:"sub",children:"بدّل بين الورش، دوّر الكاميرا بالسحب، واضغط العناصر المضيئة لإنجاز المهام وجمع النقاط."}),V.jsx("div",{className:"flex gap-2 flex-wrap mb-4",children:Object.values(Jr).map(et=>V.jsxs("button",{onClick:()=>e(et.id),className:o===et.id?"btn-primary":"btn-ghost",children:[et.icon," ",et.name]},et.id))}),V.jsxs("div",{className:"grid lg:grid-cols-[1fr_320px] gap-4",children:[V.jsx(fC,{workshop:o,onTask:At,performance:h,reduced:m}),V.jsxs("aside",{className:"glass rounded-3xl p-5 space-y-4",children:[V.jsxs("div",{children:[V.jsxs("div",{className:"flex justify-between text-sm",children:[V.jsxs("span",{children:["مهام ",Jr[o].name]}),V.jsxs("b",{children:[tp(F.length,me.length),"%"]})]}),V.jsx("div",{className:"h-3 bg-white/10 rounded-full mt-2 overflow-hidden",children:V.jsx("div",{className:"h-full bg-gradient-to-l from-cyan-300 to-emerald-400 transition-all",style:{width:tp(F.length,me.length)+"%"}})})]}),me.map((et,Ct)=>V.jsxs("button",{onClick:()=>At(Ct),className:"w-full text-right glass rounded-2xl p-3 flex gap-2",children:[V.jsx("span",{children:F.includes(Ct)?"✅":"⬜"}),V.jsx("span",{className:F.includes(Ct)?"line-through text-slate-400":"",children:et})]},et)),V.jsxs("div",{className:"border-t border-white/10 pt-4",children:[V.jsx("b",{children:"⏱️ مؤقت الورشة"}),V.jsxs("p",{className:"text-4xl font-black text-cyan-300 my-2",dir:"ltr",children:[String(Math.floor(j/60)).padStart(2,"0"),":",String(j%60).padStart(2,"0")]}),V.jsx("div",{className:"space-y-1 text-sm",children:Mc.map((et,Ct)=>V.jsxs("p",{className:Ct===gt?"text-cyan-200 font-bold":"text-slate-400",children:[Ct===gt?"▶":"•"," ",et[0]," — ",et[1]," د"]},et[0]))}),V.jsxs("div",{className:"flex gap-2 mt-3",children:[V.jsx("button",{className:"btn-primary flex-1",onClick:()=>St(!Z),children:Z?"إيقاف":"ابدأ"}),V.jsx("button",{className:"btn-ghost",onClick:()=>{ft(0),ot(Mc[0][1]*60),St(!1)},children:"تصفير"})]})]})]})]})]}),V.jsxs("section",{id:"guide",children:[V.jsx("h2",{className:"h2",children:"📚 الدليل الشامل لمدارس التكنولوجيا التطبيقية"}),V.jsx("p",{className:"sub",children:"اضغط أي بطاقة لقلبها."}),V.jsx("div",{className:"grid md:grid-cols-4 gap-4",children:hC.map(et=>V.jsx(pC,{title:et[0],icon:et[1],body:et[2]},et[0]))}),V.jsxs("div",{className:"glass rounded-3xl p-6 mt-6",children:[V.jsx("h3",{className:"font-black text-xl mb-3",children:"✅ فاحص الأهلية السريع"}),V.jsxs("div",{className:"flex gap-3 flex-wrap",children:[V.jsx("input",{className:"input !w-40",type:"number",placeholder:"مجموع الإعدادية",value:U,onChange:et=>N(et.target.value)}),V.jsx("input",{className:"input !w-32",type:"number",placeholder:"السن",value:D,onChange:et=>H(et.target.value)}),V.jsx("button",{className:"btn-primary",onClick:()=>O(rC(U,D)),children:"افحص"})]}),B&&V.jsxs("div",{className:"mt-4",children:[V.jsx("p",{className:B.ok?"text-emerald-300":"text-amber-300",children:B.msg}),V.jsx("div",{className:"flex gap-2 flex-wrap mt-2",children:B.schools.map(et=>V.jsx("span",{className:"glass px-3 py-1 rounded-full text-sm",children:et.name},et.id))}),V.jsx("p",{className:"text-xs text-slate-400 mt-2",children:"حدود استرشادية من محتوى المنصة، والتنسيق الرسمي يتغير كل سنة."})]})]})]}),V.jsxs("section",{id:"schools",children:[V.jsx("h2",{className:"h2",children:"🗺️ خريطة التخصصات والمدارس"}),V.jsxs("div",{className:"flex gap-2 flex-wrap mb-4",children:[["الكل","اتصالات","صناعة","تجارة","متخصصة"].map(et=>V.jsx("button",{onClick:()=>g(et),className:_===et?"btn-primary":"btn-ghost",children:et},et)),V.jsx("input",{className:"input !w-56",placeholder:"ابحث مدرسة أو تخصص…",value:x,onChange:et=>S(et.target.value)}),V.jsxs("select",{className:"input !w-44",value:E,onChange:et=>A(et.target.value),children:[V.jsx("option",{value:"",children:"كل المحافظات"}),Ix.map(et=>V.jsx("option",{children:et},et))]})]}),st.length===0?V.jsx("div",{className:"glass rounded-3xl p-8 text-center",children:"لا نتائج مطابقة. جرّب كلمة أخرى أو أعد الفلاتر."}):V.jsx("div",{className:"grid md:grid-cols-3 gap-4",children:st.map(et=>V.jsxs("article",{className:"glass card3d rounded-3xl p-5",children:[V.jsx("span",{className:"text-cyan-300 text-sm",children:et.cat}),V.jsx("h3",{className:"font-black text-lg mt-1",children:et.name}),V.jsxs("p",{className:"text-slate-300 text-sm mt-2",children:["🛠️ ",et.spec,V.jsx("br",{}),"📍 ",et.gov,V.jsx("br",{}),"🤝 الشريك: ",et.partner,V.jsx("br",{}),"🎯 حد استرشادي: ",et.min," درجة"]}),V.jsx("button",{className:"btn-ghost mt-4",onClick:()=>y(Ct=>Ct.includes(et.id)?Ct.filter(Dt=>Dt!==et.id):[...Ct.slice(-2),et.id]),children:M.includes(et.id)?"إزالة من المقارنة":"＋ قارن"})]},et.id))}),M.length>1&&V.jsxs("div",{className:"glass rounded-3xl p-5 mt-6 overflow-x-auto",children:[V.jsx("h3",{className:"font-black mb-3",children:"⚖️ مقارنة المدارس"}),V.jsxs("table",{className:"w-full text-sm",children:[V.jsx("thead",{children:V.jsxs("tr",{children:[V.jsx("th",{className:"th",children:"وجه المقارنة"}),M.map(et=>V.jsx("th",{className:"th",children:Oc.find(Ct=>Ct.id===et).name},et))]})}),V.jsx("tbody",{children:[["التخصص","spec"],["المكان","gov"],["الشريك","partner"],["الحد الاسترشادي","min"]].map(et=>V.jsxs("tr",{children:[V.jsx("td",{className:"td font-bold",children:et[0]}),M.map(Ct=>V.jsx("td",{className:"td",children:Oc.find(Dt=>Dt.id===Ct)[et[1]]},Ct))]},et[1]))})]})]})]}),V.jsxs("section",{id:"booking",children:[V.jsx("h2",{className:"h2",children:"🎫 حجز الورشة وإصدار الشهادة التجريبية"}),V.jsx("p",{className:"sub",children:"فورم تسجيل الورشة نفسها: بيانات الطالب والمدرسة والقسم والورشة والمدرسين القائمين وولي الأمر، وتظهر كلها على بطاقة الدخول والشهادة."}),V.jsxs("div",{className:"grid lg:grid-cols-2 gap-5",children:[V.jsxs("form",{onSubmit:mt,noValidate:!0,className:"glass rounded-3xl p-6 space-y-3",children:[V.jsx(Ui,{label:"اسم الطالب *",error:R.name,children:V.jsx("input",{className:"input",placeholder:"اسم الطالب بالكامل",value:z.name,onChange:et=>ht("name",et.target.value)})}),V.jsx(Ui,{label:"اسم المدرسة *",error:R.school,children:V.jsx("input",{className:"input",placeholder:"اسم المدرسة",value:z.school,onChange:et=>ht("school",et.target.value)})}),V.jsxs("div",{className:"grid md:grid-cols-2 gap-3",children:[V.jsx(Ui,{label:"القسم *",error:R.department,children:V.jsx("select",{className:"input",value:z.department,onChange:et=>ht("department",et.target.value),children:zx.map(et=>V.jsx("option",{children:et},et))})}),V.jsx(Ui,{label:"الورشة *",error:R.workshop,children:V.jsxs("select",{className:"input",value:z.workshop,onChange:et=>ht("workshop",et.target.value),children:[Object.values(Jr).map(et=>V.jsxs("option",{value:et.name,children:[et.icon," ",et.name]},et.id)),V.jsx("option",{children:"ورشة الدوائر الكهربائية"}),V.jsx("option",{children:"ورشة صيانة السيارات"})]})}),V.jsx(Ui,{label:"الصف الدراسي *",error:R.grade,children:V.jsx("select",{className:"input",value:z.grade,onChange:et=>ht("grade",et.target.value),children:Px.map(et=>V.jsx("option",{children:et},et))})}),V.jsx(Ui,{label:"المحافظة *",error:R.gov,children:V.jsx("select",{className:"input",value:z.gov,onChange:et=>ht("gov",et.target.value),children:Ix.map(et=>V.jsx("option",{children:et},et))})})]}),V.jsx(Ui,{label:"المدرسون القائمون على الورشة *",error:R.supervisors,children:V.jsx("textarea",{className:"input",rows:"2",placeholder:"اسم مدرس أو أكثر، افصل بينهم بفاصلة",value:z.supervisors,onChange:et=>ht("supervisors",et.target.value)})}),V.jsxs("div",{className:"grid md:grid-cols-2 gap-3",children:[V.jsx(Ui,{label:"اسم ولي الأمر *",error:R.guardianName,children:V.jsx("input",{className:"input",placeholder:"اسم ولي الأمر",value:z.guardianName,onChange:et=>ht("guardianName",et.target.value)})}),V.jsx(Ui,{label:"هاتف ولي الأمر *",error:R.guardianPhone,children:V.jsx("input",{className:"input",dir:"ltr",inputMode:"tel",placeholder:"01012345678",value:z.guardianPhone,onChange:et=>ht("guardianPhone",et.target.value)})})]}),V.jsx(Ui,{label:"نوع الجهاز",error:R.device,children:V.jsxs("select",{className:"input",value:z.device,onChange:et=>ht("device",et.target.value),children:[V.jsx("option",{children:"موبايل"}),V.jsx("option",{children:"تابلت"}),V.jsx("option",{children:"كمبيوتر"}),V.jsx("option",{children:"نظارة VR"})]})}),V.jsx(Ui,{label:"موعد الورشة القادم",children:V.jsxs("select",{className:"input",value:z.slot,onChange:et=>ht("slot",et.target.value),children:[V.jsx("option",{value:"",children:"أقرب موعد"}),se.map(et=>V.jsx("option",{value:et,children:new Date(et).toLocaleString("ar-EG")},et))]})}),V.jsx("button",{className:"btn-primary w-full !py-3",children:"اصدر بطاقة دخول الورشة الرقمية 3D"}),V.jsx("p",{className:"text-xs text-slate-400",children:"تُحفظ بيانات الحجز والبطاقة على جهازك فقط."})]}),V.jsx("div",{children:X?V.jsxs("div",{className:"space-y-4",children:[V.jsxs("div",{className:"pass3d rounded-3xl p-6 border border-cyan-300/40",children:[V.jsx("p",{className:"text-cyan-200 text-sm",children:"3D WORKSHOP PASS • أكاديمية المستقبل"}),V.jsx("h3",{className:"text-3xl font-black mt-3",children:X.name}),V.jsxs("p",{className:"mt-2 leading-8",children:[X.role," • ",X.grade||"—",V.jsx("br",{}),"🏫 المدرسة: ",X.school||"—",V.jsx("br",{}),"🧩 القسم: ",X.department||"—",V.jsx("br",{}),"🛠️ الورشة: ",X.workshop||X.spec,V.jsx("br",{}),"👩‍🏫 المدرسون القائمون: ",(X.supervisors||[]).join("، ")||"—",V.jsx("br",{}),"👨‍👩‍👦 ولي الأمر: ",X.guardianName||"—"," ",X.guardianPhone?V.jsxs("span",{dir:"ltr",children:["• ",X.guardianPhone]}):null,V.jsx("br",{}),"📍 ",X.gov," • 📱 ",X.device,V.jsx("br",{}),"🕔 ",new Date(X.slot).toLocaleString("ar-EG")]}),V.jsx("p",{className:"font-mono text-2xl tracking-widest mt-5",dir:"ltr",children:X.code}),V.jsx("div",{className:"qr","aria-hidden":!0,children:Array.from({length:81}).map((et,Ct)=>V.jsx("span",{className:(Ct*7+X.code.charCodeAt(Ct%X.code.length))%3?"bg-white":"bg-transparent"},Ct))})]}),V.jsxs("div",{className:"glass rounded-3xl p-6 text-center border !border-amber-300/40",children:[V.jsx("p",{className:"text-4xl",children:"🏅"}),V.jsx("h3",{className:"font-black text-xl mt-2",children:"شهادة إتمام ورشة تجريبية"}),V.jsxs("p",{className:"text-slate-300 mt-2 leading-8",children:["تشهد أكاديمية المستقبل بأن ",V.jsx("b",{className:"text-white",children:X.name})," (",X.grade||"—",") من ",V.jsx("b",{className:"text-white",children:X.school||"—"}),"، ",X.department||"—","، أنجز ",pt," من ",tt," مهام في ",X.workshop||X.spec," (",at,"%)، بإشراف ",(X.supervisors||[]).join("، ")||"المدرسين القائمين على الورشة","، وولي أمره ",X.guardianName||"—","."]}),at<100&&V.jsx("p",{className:"text-amber-300 text-sm mt-2",children:"أكمل باقي المهام داخل المختبر لتصل الشهادة إلى 100%."})]}),V.jsxs("div",{className:"flex gap-2",children:[V.jsx("button",{className:"btn-primary flex-1",onClick:Tt,children:"مشاركة / نسخ البطاقة"}),V.jsx("button",{className:"btn-ghost flex-1",onClick:()=>print(),children:"🖨️ طباعة"})]})]}):V.jsx("div",{className:"glass rounded-3xl p-8 text-center text-slate-300",children:"املأ فورم الورشة وستظهر بطاقة الدخول ثلاثية الأبعاد وشهادتك هنا فورًا ببيانات المدرسة والقسم والورشة والمدرسين القائمين وولي الأمر."})})]})]})]}),V.jsxs("footer",{className:"border-t border-white/10 py-8 text-center text-slate-400 text-sm",children:["أكاديمية المستقبل © ",new Date().getFullYear()," • منصة تعليمية تجريبية لمدارس التكنولوجيا التطبيقية"]}),Et>0&&V.jsxs("div",{className:"fixed bottom-5 inset-x-4 z-50 max-w-md mx-auto glass rounded-3xl p-5 text-center shadow-2xl",children:[V.jsx("p",{className:"font-bold",children:I[Et-1][1]}),V.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:[Et," / ",I.length]}),V.jsxs("div",{className:"flex gap-2 mt-4",children:[V.jsx("button",{className:"btn-ghost flex-1",onClick:()=>Vt(0),children:"إنهاء"}),V.jsx("button",{className:"btn-primary flex-1",onClick:()=>{Et>=I.length?Vt(0):(Vt(Et+1),document.querySelector(I[Et][0])?.scrollIntoView({behavior:"smooth"}))},children:"التالي"})]})]})]})}function pC({title:o,icon:e,body:i}){const[s,l]=ye.useState(!1);return V.jsx("button",{onClick:()=>l(!s),"aria-pressed":s,className:"flip h-52 text-right",children:V.jsxs("span",{className:"flip-inner "+(s?"flipped":""),children:[V.jsxs("span",{className:"flip-face glass",children:[V.jsx("span",{className:"text-5xl",children:e}),V.jsx("b",{className:"text-xl mt-4",children:o}),V.jsx("small",{className:"text-cyan-300 mt-2",children:"اضغط للقلب ↻"})]}),V.jsxs("span",{className:"flip-face flip-back glass",children:[V.jsx("b",{className:"text-cyan-300",children:o}),V.jsx("span",{className:"leading-8 mt-3",children:i})]})]})})}function Ui({label:o,error:e,children:i}){return V.jsxs("label",{className:"block",children:[V.jsx("span",{className:"text-sm text-slate-300 block mb-1",children:o}),i,e&&V.jsx("span",{className:"text-rose-300 text-sm block mt-1",role:"alert",children:e})]})}_E.createRoot(document.getElementById("root")).render(V.jsx(fE.StrictMode,{children:V.jsx(dC,{})}));"serviceWorker"in navigator&&addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
