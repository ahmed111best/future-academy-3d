(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function iE(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var hd={exports:{}},$o={};var m_;function aE(){if(m_)return $o;m_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return $o.Fragment=e,$o.jsx=i,$o.jsxs=i,$o}var g_;function sE(){return g_||(g_=1,hd.exports=aE()),hd.exports}var Q=sE(),dd={exports:{}},ce={};var v_;function rE(){if(v_)return ce;v_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(F){return F===null||typeof F!="object"?null:(F=S&&F[S]||F["@@iterator"],typeof F=="function"?F:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(F,dt,et){this.props=F,this.context=dt,this.refs=y,this.updater=et||A}U.prototype.isReactComponent={},U.prototype.setState=function(F,dt){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,dt,"setState")},U.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function N(){}N.prototype=U.prototype;function D(F,dt,et){this.props=F,this.context=dt,this.refs=y,this.updater=et||A}var H=D.prototype=new N;H.constructor=D,M(H,U.prototype),H.isPureReactComponent=!0;var B=Array.isArray;function O(){}var P={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function R(F,dt,et){var at=et.ref;return{$$typeof:o,type:F,key:dt,ref:at!==void 0?at:null,props:et}}function V(F,dt){return R(F.type,dt,F.props)}function J(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function ut(F){var dt={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(et){return dt[et]})}var gt=/\/+/g;function ct(F,dt){return typeof F=="object"&&F!==null&&F.key!=null?ut(""+F.key):dt.toString(36)}function Y(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(O,O):(F.status="pending",F.then(function(dt){F.status==="pending"&&(F.status="fulfilled",F.value=dt)},function(dt){F.status==="pending"&&(F.status="rejected",F.reason=dt)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function ot(F,dt,et,at,bt){var rt=typeof F;(rt==="undefined"||rt==="boolean")&&(F=null);var pt=!1;if(F===null)pt=!0;else switch(rt){case"bigint":case"string":case"number":pt=!0;break;case"object":switch(F.$$typeof){case o:case e:pt=!0;break;case _:return pt=F._init,ot(pt(F._payload),dt,et,at,bt)}}if(pt)return bt=bt(F),pt=at===""?"."+ct(F,0):at,B(bt)?(et="",pt!=null&&(et=pt.replace(gt,"$&/")+"/"),ot(bt,dt,et,"",function(z){return z})):bt!=null&&(J(bt)&&(bt=V(bt,et+(bt.key==null||F&&F.key===bt.key?"":(""+bt.key).replace(gt,"$&/")+"/")+pt)),dt.push(bt)),1;pt=0;var G=at===""?".":at+":";if(B(F))for(var mt=0;mt<F.length;mt++)at=F[mt],rt=G+ct(at,mt),pt+=ot(at,dt,et,rt,bt);else if(mt=E(F),typeof mt=="function")for(F=mt.call(F),mt=0;!(at=F.next()).done;)at=at.value,rt=G+ct(at,mt++),pt+=ot(at,dt,et,rt,bt);else if(rt==="object"){if(typeof F.then=="function")return ot(Y(F),dt,et,at,bt);throw dt=String(F),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return pt}function j(F,dt,et){if(F==null)return F;var at=[],bt=0;return ot(F,at,"","",function(rt){return dt.call(et,rt,bt++)}),at}function St(F){if(F._status===-1){var dt=F._result,et=dt();et.then(function(at){(F._status===0||F._status===-1)&&(F._status=1,F._result=at,et.status===void 0&&(et.status="fulfilled",et.value=at))},function(at){(F._status===0||F._status===-1)&&(F._status=2,F._result=at,et.status===void 0&&(et.status="rejected",et.reason=at))}),F._status===-1&&(F._status=0,F._result=et)}if(F._status===1)return F._result.default;throw F._result}var Et=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function Ht(F){var dt=P.T,et={};et.types=dt!==null?dt.types:null,P.T=et;try{var at=F(),bt=P.S;bt!==null&&bt(et,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(O,Et)}catch(rt){Et(rt)}finally{dt!==null&&et.types!==null&&(dt.types=et.types),P.T=dt}}function ae(F){var dt=P.T;if(dt!==null){var et=dt.types;et===null?dt.types=[F]:et.indexOf(F)===-1&&et.push(F)}else Ht(ae.bind(null,F))}var ge={map:j,forEach:function(F,dt,et){j(F,function(){dt.apply(this,arguments)},et)},count:function(F){var dt=0;return j(F,function(){dt++}),dt},toArray:function(F){return j(F,function(dt){return dt})||[]},only:function(F){if(!J(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ce.Activity=g,ce.Children=ge,ce.Component=U,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=D,ce.StrictMode=s,ce.Suspense=m,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ce.__COMPILER_RUNTIME={__proto__:null,c:function(F){return P.H.useMemoCache(F)}},ce.addTransitionType=ae,ce.cache=function(F){return function(){return F.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(F,dt,et){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var at=M({},F.props),bt=F.key;if(dt!=null)for(rt in dt.key!==void 0&&(bt=""+dt.key),dt)!C.call(dt,rt)||rt==="key"||rt==="__self"||rt==="__source"||rt==="ref"&&dt.ref===void 0||(at[rt]=dt[rt]);var rt=arguments.length-2;if(rt===1)at.children=et;else if(1<rt){for(var pt=Array(rt),G=0;G<rt;G++)pt[G]=arguments[G+2];at.children=pt}return R(F.type,bt,at)},ce.createContext=function(F){return F={$$typeof:h,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:c,_context:F},F},ce.createElement=function(F,dt,et){var at,bt={},rt=null;if(dt!=null)for(at in dt.key!==void 0&&(rt=""+dt.key),dt)C.call(dt,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(bt[at]=dt[at]);var pt=arguments.length-2;if(pt===1)bt.children=et;else if(1<pt){for(var G=Array(pt),mt=0;mt<pt;mt++)G[mt]=arguments[mt+2];bt.children=G}if(F&&F.defaultProps)for(at in pt=F.defaultProps,pt)bt[at]===void 0&&(bt[at]=pt[at]);return R(F,rt,bt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(F){return{$$typeof:d,render:F}},ce.isValidElement=J,ce.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:St}},ce.memo=function(F,dt){return{$$typeof:p,type:F,compare:dt===void 0?null:dt}},ce.startTransition=Ht,ce.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ce.use=function(F){return P.H.use(F)},ce.useActionState=function(F,dt,et){return P.H.useActionState(F,dt,et)},ce.useCallback=function(F,dt){return P.H.useCallback(F,dt)},ce.useContext=function(F){return P.H.useContext(F)},ce.useDebugValue=function(){},ce.useDeferredValue=function(F,dt){return P.H.useDeferredValue(F,dt)},ce.useEffect=function(F,dt){return P.H.useEffect(F,dt)},ce.useEffectEvent=function(F){return P.H.useEffectEvent(F)},ce.useId=function(){return P.H.useId()},ce.useImperativeHandle=function(F,dt,et){return P.H.useImperativeHandle(F,dt,et)},ce.useInsertionEffect=function(F,dt){return P.H.useInsertionEffect(F,dt)},ce.useLayoutEffect=function(F,dt){return P.H.useLayoutEffect(F,dt)},ce.useMemo=function(F,dt){return P.H.useMemo(F,dt)},ce.useOptimistic=function(F,dt){return P.H.useOptimistic(F,dt)},ce.useReducer=function(F,dt,et){return P.H.useReducer(F,dt,et)},ce.useRef=function(F){return P.H.useRef(F)},ce.useState=function(F){return P.H.useState(F)},ce.useSyncExternalStore=function(F,dt,et){return P.H.useSyncExternalStore(F,dt,et)},ce.useTransition=function(){return P.H.useTransition()},ce.version="19.3.1",ce}var __;function Yp(){return __||(__=1,dd.exports=rE()),dd.exports}var be=Yp();const oE=iE(be);var pd={exports:{}},tl={},md={exports:{}},gd={};var x_;function lE(){return x_||(x_=1,(function(o){function e(Y,ot){var j=Y.length;Y.push(ot);t:for(;0<j;){var St=j-1>>>1,Et=Y[St];if(0<l(Et,ot))Y[St]=ot,Y[j]=Et,j=St;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var ot=Y[0],j=Y.pop();if(j!==ot){Y[0]=j;t:for(var St=0,Et=Y.length,Ht=Et>>>1;St<Ht;){var ae=2*(St+1)-1,ge=Y[ae],F=ae+1,dt=Y[F];if(0>l(ge,j))F<Et&&0>l(dt,ge)?(Y[St]=dt,Y[F]=j,St=F):(Y[St]=ge,Y[ae]=j,St=ae);else if(F<Et&&0>l(dt,j))Y[St]=dt,Y[F]=j,St=F;else break t}}return ot}function l(Y,ot){var j=Y.sortIndex-ot.sortIndex;return j!==0?j:Y.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],_=1,g=null,x=3,S=!1,E=!1,A=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(Y){for(var ot=i(p);ot!==null;){if(ot.callback===null)s(p);else if(ot.startTime<=Y)s(p),ot.sortIndex=ot.expirationTime,e(m,ot);else break;ot=i(p)}}function H(Y){if(A=!1,D(Y),!E)if(i(m)!==null)E=!0,B||(B=!0,J());else{var ot=i(p);ot!==null&&ct(H,ot.startTime-Y)}}var B=!1,O=-1,P=5,C=-1;function R(){return M?!0:!(o.unstable_now()-C<P)}function V(){if(M=!1,B){var Y=o.unstable_now();C=Y;var ot=!0;try{t:{E=!1,A&&(A=!1,U(O),O=-1),S=!0;var j=x;try{e:{for(D(Y),g=i(m);g!==null&&!(g.expirationTime>Y&&R());){var St=g.callback;if(typeof St=="function"){g.callback=null,x=g.priorityLevel;var Et=St(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof Et=="function"){g.callback=Et,D(Y),ot=!0;break e}g===i(m)&&s(m),D(Y)}else s(m);g=i(m)}if(g!==null)ot=!0;else{var Ht=i(p);Ht!==null&&ct(H,Ht.startTime-Y),ot=!1}}break t}finally{g=null,x=j,S=!1}ot=void 0}}finally{ot?J():B=!1}}}var J;if(typeof N=="function")J=function(){N(V)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,gt=ut.port2;ut.port1.onmessage=V,J=function(){gt.postMessage(null)}}else J=function(){y(V,0)};function ct(Y,ot){O=y(function(){Y(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var j=x;x=ot;try{return Y()}finally{x=j}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(Y,ot){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var j=x;x=Y;try{return ot()}finally{x=j}},o.unstable_scheduleCallback=function(Y,ot,j){var St=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?St+j:St):j=St,Y){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=j+Et,Y={id:_++,callback:ot,priorityLevel:Y,startTime:j,expirationTime:Et,sortIndex:-1},j>St?(Y.sortIndex=j,e(p,Y),i(m)===null&&Y===i(p)&&(A?(U(O),O=-1):A=!0,ct(H,j-St))):(Y.sortIndex=Et,e(m,Y),E||S||(E=!0,B||(B=!0,J()))),Y},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(Y){var ot=x;return function(){var j=x;x=ot;try{return Y.apply(this,arguments)}finally{x=j}}}})(gd)),gd}var y_;function uE(){return y_||(y_=1,md.exports=lE()),md.exports}var vd={exports:{}},Nn={};var S_;function cE(){if(S_)return Nn;S_=1;var o=Yp();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:g,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Nn.browser=function(_){return{$$typeof:c,_reason:_}},Nn.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},Nn.flushSync=function(_){var g=m.T,x=s.p;try{if(m.T=null,s.p=2,_)return _()}finally{m.T=g,s.p=x,s.d.f()}},Nn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Nn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Nn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,S=p(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,A=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:A}):x==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:A,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Nn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=p(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Nn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,S=p(x,g.crossOrigin);s.d.L(_,x,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Nn.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=p(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Nn.requestFormReset=function(_){s.d.r(_)},Nn.unstable_batchedUpdates=function(_,g){return _(g)},Nn.useFormState=function(_,g,x){return m.H.useFormState(_,g,x)},Nn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var M_;function fE(){if(M_)return vd.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=cE(),vd.exports}var E_;function hE(){if(E_)return tl;E_=1;var o=uE(),e=Yp(),i=fE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var v=!1,T=u.child;T;){if(T===a){v=!0,a=u,r=f;break}if(T===r){v=!0,r=u,a=f;break}T=T.sibling}if(!v){for(T=f.child;T;){if(T===a){v=!0,a=f,r=u;break}if(T===r){v=!0,r=f,a=u;break}T=T.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function N(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,P=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),ge=Symbol.for("react.memo_cache_sentinel"),F=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),et=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=et&&t[et]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ut:return"Profiler";case J:return"StrictMode";case ot:return"Suspense";case j:return"SuspenseList";case Ht:return"Activity";case F:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ct:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return n=t.displayName||null,n!==null?n:rt(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return rt(t(n))}catch{}}return null}var pt=Array.isArray,G=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,mt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},$t=[],Kt=-1;function zt(t){return{current:t}}function Dt(t){0>Kt||(t.current=$t[Kt],$t[Kt]=null,Kt--)}function te(t,n){Kt++,$t[Kt]=t.current,t.current=n}var Vt=zt(null),ue=zt(null),Ye=zt(null),je=zt(null);function L(t,n){switch(te(Ye,n),te(ue,t),te(Vt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Tv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Tv(n),t=bv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Dt(Vt),te(Vt,t)}function b(){Dt(Vt),Dt(ue),Dt(Ye)}function st(t){var n=t.memoizedState;n!==null&&(Lr._currentValue=n.memoizedState,te(je,t)),n=Vt.current;var a=bv(n,t.type);n!==a&&(te(ue,t),te(Vt,a))}function xt(t){ue.current===t&&(Dt(Vt),Dt(ue)),je.current===t&&(Dt(je),Lr._currentValue=z)}var Tt,vt;function qt(t){if(Tt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Tt=n&&n[1]||"",vt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+t+vt}var Nt=!1;function Zt(t,n){if(!t||Nt)return"";Nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var yt=function(){throw Error()};if(Object.defineProperty(yt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(yt,[])}catch(Ot){var W=Ot}Reflect.construct(t,[],yt)}else{try{yt.call()}catch(Ot){W=Ot}yt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),yt=!0,new t}finally{yt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){W=Ot}(yt=t())&&typeof yt.catch=="function"&&yt.catch(function(){})}}catch(Ot){if(Ot&&W&&typeof Ot.stack=="string")return[Ot.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],T=f[1];if(v&&T){var I=v.split(`
`),K=T.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<K.length&&!K[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===K.length)for(r=I.length-1,u=K.length-1;1<=r&&0<=u&&I[r]!==K[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==K[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==K[u]){var lt=`
`+I[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=u);break}}}finally{Nt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Zt(t.type,!1);case 11:return Zt(t.type.render,!1);case 1:return Zt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function Ct(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Pt=Object.prototype.hasOwnProperty,re=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,It=o.unstable_shouldYield,he=o.unstable_requestPaint,q=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,At=o.unstable_NormalPriority,Mt=o.unstable_LowPriority,jt=o.unstable_IdlePriority,fe=o.log,Ve=o.unstable_setDisableYieldValue,Ae=null,en=null;function mn(t){if(typeof fe=="function"&&Ve(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(Ae,t)}catch{}}var Un=Math.clz32?Math.clz32:bl,$i=Math.log,lo=Math.LN2;function bl(t){return t>>>=0,t===0?32:31-($i(t)/lo|0)|0}var cs=256,ta=262144,fs=4194304;function ci(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function hs(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=ci(r):(v&=T,v!==0?u=ci(v):a||(a=T&~t,a!==0&&(u=ci(a))))):(T=r&~f,T!==0?u=ci(T):v!==0?u=ci(v):a||(a=r&~t,a!==0&&(u=ci(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function ba(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Al(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Un(a),u=1<<r;n|=t[r],a&=~u}return n}function Fc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rl(){var t=fs;return fs<<=1,(fs&62914560)===0&&(fs=4194304),t}function uo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ds(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Hc(t,n,a,r,u,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,I=t.expirationTimes,K=t.hiddenUpdates;for(a=v&~a;0<a;){var lt=31-Un(a),yt=1<<lt;T[lt]=0,I[lt]=-1;var W=K[lt];if(W!==null)for(K[lt]=null,lt=0;lt<W.length;lt++){var it=W[lt];it!==null&&(it.lane&=-536870913)}a&=~yt}r!==0&&w(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function w(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Un(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Un(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function ft(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Rt(){var t=mt.p;return t!==0?t:(t=window.event,t===void 0?32:l_(t.type))}function Bt(t,n){var a=mt.p;try{return mt.p=t,n()}finally{mt.p=a}}var Gt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Gt,Yt="__reactProps$"+Gt,se="__reactContainer$"+Gt,ne="__reactEvents$"+Gt,ye="__reactListeners$"+Gt,Ie="__reactHandles$"+Gt,$e="__reactResources$"+Gt,Oe="__reactMarker$"+Gt,De="__reactLoad$"+Gt;function ie(t){delete t[Ut],delete t[Yt],delete t[ye],delete t[Ie]}function ze(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[se]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Vv(t);t!==null;){if(a=t[Ut])return a;t=Vv(t)}return n}t=a,a=t.parentNode}return null}function _e(t){if(t=t[Ut]||t[se]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function gn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function $n(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[Oe]=!0}function Aa(t){t[De]=void 0}var Ze=new Set,Bn={};function un(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Bn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Ln=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ks={},zi={};function My(t){return Pt.call(zi,t)?!0:Pt.call(Ks,t)?!1:Ln.test(t)?zi[t]=!0:(Ks[t]=!0,!1)}var Ue=!1;function cm(){var t=Ue;return Ue=!1,t}function Cl(t,n,a){if(My(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function wl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ea(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ey(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Gc(t){if(!t._valueTracker){var n=fm(t)?"checked":"value";t._valueTracker=Ey(t,n,""+t[n])}}function hm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=fm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Ty=/[\n"\\]/g;function fi(t){return t.replace(Ty,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Vc(t,n,a,r,u,f,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Xc(t,ti(t.value)):Xc(t,ti(n)):a!=null?Xc(t,ti(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ti(T):t.removeAttribute("name")}function dm(t,n,a,r,u,f,v,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Gc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Gc(t)}function Xc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Qs(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function pm(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function mm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(pt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Gc(t)}function Js(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var by=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||by.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function vm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(gm(t,u,r),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&gm(t,f,n[f])}function kc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ay=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ry=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dl(t){return Ry.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var qc=null;function Yc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var $s=null,tr=null;function _m(t){var n=_e(t);if(n&&(t=n.stateNode)){var a=t[Yt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Vc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Yt]||null;if(!u)throw Error(s(90));Vc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&hm(r)}break t;case"textarea":pm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Qs(t,!!a.multiple,n,!1)}}}var Wc=!1;function xm(t,n,a){if(Wc)return t(n,a);Wc=!0;try{var r=t(n);return r}finally{if(Wc=!1,($s!==null||tr!==null)&&(Du(),$s&&(n=$s,t=tr,tr=$s=null,_m(n),t)))for(n=0;n<t.length;n++)_m(t[n])}}function co(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Yt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(na)try{var fo={};Object.defineProperty(fo,"passive",{get:function(){jc=!0}}),window.addEventListener("test",fo,fo),window.removeEventListener("test",fo,fo)}catch{jc=!1}var Ra=null,Zc=null,Nl=null;function ym(){if(Nl)return Nl;var t,n=Zc,a=n.length,r,u="value"in Ra?Ra.value:Ra.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===u[f-r];r++);return Nl=u.slice(t,1<r?1-r:void 0)}function Ul(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function Sm(){return!1}function Fn(t){function n(a,r,u,f,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ll:Sm,this.isPropagationStopped=Sm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),n}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=Fn(Ca),ho=O({},Ca,{view:0,detail:0}),Cy=Fn(ho),Kc,Qc,po,zl=O({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==po&&(po&&t.type==="mousemove"?(Kc=t.screenX-po.screenX,Qc=t.screenY-po.screenY):Qc=Kc=0,po=t),Kc)},movementY:function(t){return"movementY"in t?t.movementY:Qc}}),Mm=Fn(zl),wy=O({},zl,{dataTransfer:0}),Dy=Fn(wy),Ny=O({},ho,{relatedTarget:0}),Jc=Fn(Ny),Uy=O({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),Ly=Fn(Uy),Oy=O({},Ca,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zy=Fn(Oy),Py=O({},Ca,{data:0}),Em=Fn(Py),Iy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},By={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Fy[t])?!!n[t]:!1}function $c(){return Hy}var Gy=O({},ho,{key:function(t){if(t.key){var n=Iy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?By[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Vy=Fn(Gy),Xy=O({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tm=Fn(Xy),ky=O({},Ca,{submitter:0}),qy=Fn(ky),Yy=O({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),Wy=Fn(Yy),jy=O({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zy=Fn(jy),Ky=O({},zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Qy=Fn(Ky),Jy=O({},Ca,{newState:0,oldState:0,source:0}),$y=Fn(Jy),tS=[9,13,27,32],tf=na&&"CompositionEvent"in window,mo=null;na&&"documentMode"in document&&(mo=document.documentMode);var eS=na&&"TextEvent"in window&&!mo,bm=na&&(!tf||mo&&8<mo&&11>=mo),Am=" ",Rm=!1;function Cm(t,n){switch(t){case"keyup":return tS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var er=!1;function nS(t,n){switch(t){case"compositionend":return wm(n);case"keypress":return n.which!==32?null:(Rm=!0,Am);case"textInput":return t=n.data,t===Am&&Rm?null:t;default:return null}}function iS(t,n){if(er)return t==="compositionend"||!tf&&Cm(t,n)?(t=ym(),Nl=Zc=Ra=null,er=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return bm&&n.locale!=="ko"?null:n.data;default:return null}}var aS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!aS[t.type]:n==="textarea"}function Nm(t,n,a,r){$s?tr?tr.push(r):tr=[r]:$s=r,n=Pu(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var go=null,vo=null;function sS(t){_v(t,0)}function Pl(t){var n=gn(t);if(hm(n))return t}function Um(t,n){if(t==="change")return n}var Lm=!1;if(na){var ef;if(na){var nf="oninput"in document;if(!nf){var Om=document.createElement("div");Om.setAttribute("oninput","return;"),nf=typeof Om.oninput=="function"}ef=nf}else ef=!1;Lm=ef&&(!document.documentMode||9<document.documentMode)}function zm(){go&&(go.detachEvent("onpropertychange",Pm),vo=go=null)}function Pm(t){if(t.propertyName==="value"&&Pl(vo)){var n=[];Nm(n,vo,t,Yc(t)),xm(sS,n)}}function rS(t,n,a){t==="focusin"?(zm(),go=n,vo=a,go.attachEvent("onpropertychange",Pm)):t==="focusout"&&zm()}function oS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Pl(vo)}function lS(t,n){if(t==="click")return Pl(n)}function uS(t,n){if(t==="input"||t==="change")return Pl(n)}function cS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:cS;function _o(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Pt.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function af(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bm(t,n){var a=Im(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Im(a)}}function Fm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Fm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Hm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=af(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=af(t.document)}return n}function sf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var fS=na&&"documentMode"in document&&11>=document.documentMode,nr=null,rf=null,xo=null,of=!1;function Gm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;of||nr==null||nr!==af(r)||(r=nr,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xo&&_o(xo,r)||(xo=r,r=Pu(rf,"onSelect"),0<r.length&&(n=new Ol("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=nr)))}function ps(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ir={animationend:ps("Animation","AnimationEnd"),animationiteration:ps("Animation","AnimationIteration"),animationstart:ps("Animation","AnimationStart"),transitionrun:ps("Transition","TransitionRun"),transitionstart:ps("Transition","TransitionStart"),transitioncancel:ps("Transition","TransitionCancel"),transitionend:ps("Transition","TransitionEnd")},lf={},Vm={};na&&(Vm=document.createElement("div").style,"AnimationEvent"in window||(delete ir.animationend.animation,delete ir.animationiteration.animation,delete ir.animationstart.animation),"TransitionEvent"in window||delete ir.transitionend.transition);function ms(t){if(lf[t])return lf[t];if(!ir[t])return t;var n=ir[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Vm)return lf[t]=n[a];return t}var Xm=ms("animationend"),km=ms("animationiteration"),qm=ms("animationstart"),hS=ms("transitionrun"),dS=ms("transitionstart"),pS=ms("transitioncancel"),Ym=ms("transitionend"),Wm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Ei(t,n){Wm.set(t,n),un(n,[t])}var mS=0;function ia(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=mS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function jm(t){if(t==null||typeof t=="string")return t;var n=null,a=Er;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function aa(t,n){return t=jm(t),n=jm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],ar=0,cf=0;function Bl(){for(var t=ar,n=cf=ar=0;n<t;){var a=hi[n];hi[n++]=null;var r=hi[n];hi[n++]=null;var u=hi[n];hi[n++]=null;var f=hi[n];if(hi[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}f!==0&&Zm(a,u,f)}}function Fl(t,n,a,r){hi[ar++]=t,hi[ar++]=n,hi[ar++]=a,hi[ar++]=r,cf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function ff(t,n,a,r){return Fl(t,n,a,r),Hl(t)}function gs(t,n){return Fl(t,null,null,n),Hl(t)}function Zm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Un(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Hl(t){if(50<Go)throw Go=0,wu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var sr={};function gS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,r){return new gS(t,n,a,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Km(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gl(t,n,a,r,u,f){var v=0;if(r=t,typeof r=="function")hf(r)&&(v=1);else if(typeof r=="string")v=kM(t,a,Vt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=qn(31,a,n,u),t.elementType=Ht,t.lanes=f,t;case V:return vs(a.children,u,f,n);case J:v=8,u|=24;break;case ut:return t=qn(12,a,n,u|2),t.elementType=ut,t.lanes=f,t;case ot:return t=qn(13,a,n,u),t.elementType=ot,t.lanes=f,t;case j:return t=qn(19,a,n,u),t.elementType=j,t.lanes=f,t;case ae:case F:return t=u|32,t=qn(30,a,n,t),t.elementType=F,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:v=10;break t;case gt:v=9;break t;case Y:v=11;break t;case St:v=14;break t;case Et:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=qn(v,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function vs(t,n,a,r){return t=qn(7,t,r,n),t.lanes=a,t}function df(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function Qm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function pf(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Jm=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var a=Jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Ct(n)},Jm.set(t,n),n)}return{value:t,source:n,stack:Ct(n)}}var rr=[],or=0,Vl=null,yo=0,pi=[],mi=0,wa=null,Ii=1,Bi="";function ra(t,n){rr[or++]=yo,rr[or++]=Vl,Vl=t,yo=n}function $m(t,n,a){pi[mi++]=Ii,pi[mi++]=Bi,pi[mi++]=wa,wa=t;var r=Ii;t=Bi;var u=32-Un(r)-1;r&=~(1<<u),a+=1;var f=32-Un(n)+u;if(30<f){var v=u-u%5;f=(r&(1<<v)-1).toString(32),r>>=v,u-=v,Ii=1<<32-Un(n)+u|a<<u|r,Bi=f+t}else Ii=1<<f|a<<u|r,Bi=t}function Xl(t){t.return!==null&&(ra(t,1),$m(t,1,0))}function mf(t){for(;t===Vl;)Vl=rr[--or],rr[or]=null,yo=rr[--or],rr[or]=null;for(;t===wa;)wa=pi[--mi],pi[mi]=null,Bi=pi[--mi],pi[mi]=null,Ii=pi[--mi],pi[mi]=null}function tg(t,n){pi[mi++]=Ii,pi[mi++]=Bi,pi[mi++]=wa,Ii=n.id,Bi=n.overflow,wa=t}var Sn=null,Ke=null,xe=!1,Da=null,gi=!1,gf=Error(s(519));function Na(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw So(di(n,t)),gf}function eg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[Yt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<Xo.length;a++)Te(Xo[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),dm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),mm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Mv(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Pi),n=!0):n=!1,n||Na(t,!0)}function kl(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Sn=Sn.return}}function lr(t){if(t!==Sn)return!1;if(!xe)return kl(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Yh(t.type,t.memoizedProps)),a=!a),a&&Ke&&Na(t),kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Gv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=Gv(t)}else n===27?(n=Ke,Wa(t.type)?(t=ed,ed=null,Ke=t):Ke=n):Ke=Sn?_i(t.stateNode.nextSibling):null;return!0}function _s(){Ke=Sn=null,xe=!1}function vf(){var t=Da;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),Da=null),t}function So(t){Da===null?Da=[t]:Da.push(t)}var _f=zt(null),xs=null,oa=null;function Ua(t,n,a){te(_f,n._currentValue),n._currentValue=a}function la(t){t._currentValue=_f.current,Dt(_f)}function ql(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function xf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var I=0;I<n.length;I++)if(T.context===n[I]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),ql(f.return,a,t),r||(v=null);break t}f=T.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),ql(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),ql(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function ys(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var T=u.type;ei(u.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(u===je.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Lr):t=[Lr])}u=u.return}return t!==null&&xf(n,t,a,r),n.flags|=262144,t!==null}function Yl(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ss(t){xs=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return ng(xs,t)}function Wl(t,n){return xs===null&&Ss(t),ng(t,n)}function ng(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},oa===null){if(t===null)throw Error(s(308));oa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else oa=oa.next=n;return a}var vS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},_S=o.unstable_scheduleCallback,xS=o.unstable_NormalPriority,cn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new vS,data:new Map,refCount:0}}function Mo(t){t.refCount--,t.refCount===0&&_S(xS,function(){t.controller.abort()})}function ig(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Eo=null;function yS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var To=null,Sf=0,Ms=0,ur=null;function SS(t,n){if(To===null){var a=To=[];Sf=0,Ms=Ih(),ur={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Sf++,n.then(ag,ag),n}function ag(){if(--Sf===0&&(Eo=null,To!==null)){ur!==null&&(ur.status="fulfilled");var t=To;To=null,Ms=0,ur=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function MS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var sg=G.S;G.S=function(t,n){if(Q0=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&SS(t,n),Eo!==null)for(var a=Rr;a!==null;)ig(a,Eo),a=a.next;if(a=t.types,a!==null){for(var r=Rr;r!==null;)ig(r,a),r=r.next;if(Ms!==0){r=Eo,r===null&&(r=Eo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}sg!==null&&sg(t,n)};var Es=zt(null);function Mf(){var t=Es.current;return t!==null?t:We.pooledCache}function jl(t,n){n===null?te(Es,Es.current):te(Es,n.pool)}function rg(){var t=Mf();return t===null?null:{parent:cn._currentValue,pool:t}}var cr=Error(s(460)),Ef=Error(s(474)),Zl=Error(s(542)),Kl={then:function(){}};function og(t){return t=t.status,t==="fulfilled"||t==="rejected"}function lg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Pi,Pi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,cg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Pi,Pi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,cg(t),t}throw bs=n,cr}}function Ts(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(bs=a,cr):a}}var bs=null;function ug(){if(bs===null)throw Error(s(459));var t=bs;return bs=null,t}function cg(t){if(t===cr||t===Zl)throw Error(s(483))}var fr=null,bo=0;function Ql(t){var n=bo;return bo+=1,fr===null&&(fr=[]),lg(fr,t,n)}function La(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Jl(t,n){throw n.$$typeof===P?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function fg(t){function n(Z,X){if(t){var nt=Z.deletions;nt===null?(Z.deletions=[X],Z.flags|=16):nt.push(X)}}function a(Z,X){if(!t)return null;for(;X!==null;)n(Z,X),X=X.sibling;return null}function r(Z){for(var X=new Map;Z!==null;)Z.key===null?X.set(Z.index,Z):X.set(Z.key,Z),Z=Z.sibling;return X}function u(Z,X){return Z=sa(Z,X),Z.index=0,Z.sibling=null,Z}function f(Z,X,nt){return Z.index=nt,t?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<X?(Z.flags|=2,X):nt):(Z.flags|=134217730,X)):(Z.flags|=1048576,X)}function v(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function T(Z,X,nt,_t){return X===null||X.tag!==6?(X=df(nt,Z.mode,_t),X.return=Z,X):(X=u(X,nt),X.return=Z,X)}function I(Z,X,nt,_t){var Xt=nt.type;return Xt===V?(Z=lt(Z,X,nt.props.children,_t,nt.key),La(Z,nt),Z):X!==null&&(X.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Et&&Ts(Xt)===X.type)?(X=u(X,nt.props),La(X,nt),X.return=Z,X):(X=Gl(nt.type,nt.key,nt.props,null,Z.mode,_t),La(X,nt),X.return=Z,X)}function K(Z,X,nt,_t){return X===null||X.tag!==4||X.stateNode.containerInfo!==nt.containerInfo||X.stateNode.implementation!==nt.implementation?(X=pf(nt,Z.mode,_t),X.return=Z,X):(X=u(X,nt.children||[]),X.return=Z,X)}function lt(Z,X,nt,_t,Xt){return X===null||X.tag!==7?(X=vs(nt,Z.mode,_t,Xt),X.return=Z,X):(X=u(X,nt),X.return=Z,X)}function yt(Z,X,nt){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=df(""+X,Z.mode,nt),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case C:return nt=Gl(X.type,X.key,X.props,null,Z.mode,nt),La(nt,X),nt.return=Z,nt;case R:return X=pf(X,Z.mode,nt),X.return=Z,X;case Et:return X=Ts(X),yt(Z,X,nt)}if(pt(X)||at(X))return X=vs(X,Z.mode,nt,null),X.return=Z,X;if(typeof X.then=="function")return yt(Z,Ql(X),nt);if(X.$$typeof===ct)return yt(Z,Wl(Z,X),nt);Jl(Z,X)}return null}function W(Z,X,nt,_t){var Xt=X!==null?X.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Xt!==null?null:T(Z,X,""+nt,_t);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:return nt.key===Xt?I(Z,X,nt,_t):null;case R:return nt.key===Xt?K(Z,X,nt,_t):null;case Et:return nt=Ts(nt),W(Z,X,nt,_t)}if(pt(nt)||at(nt))return Xt!==null?null:lt(Z,X,nt,_t,null);if(typeof nt.then=="function")return W(Z,X,Ql(nt),_t);if(nt.$$typeof===ct)return W(Z,X,Wl(Z,nt),_t);Jl(Z,nt)}return null}function it(Z,X,nt,_t,Xt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return Z=Z.get(nt)||null,T(X,Z,""+_t,Xt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case C:return Z=Z.get(_t.key===null?nt:_t.key)||null,I(X,Z,_t,Xt);case R:return Z=Z.get(_t.key===null?nt:_t.key)||null,K(X,Z,_t,Xt);case Et:return _t=Ts(_t),it(Z,X,nt,_t,Xt)}if(pt(_t)||at(_t))return Z=Z.get(nt)||null,lt(X,Z,_t,Xt,null);if(typeof _t.then=="function")return it(Z,X,nt,Ql(_t),Xt);if(_t.$$typeof===ct)return it(Z,X,nt,Wl(X,_t),Xt);Jl(X,_t)}return null}function Ot(Z,X,nt,_t){for(var Xt=null,Ce=null,ee=X,le=X=0,dn=null;ee!==null&&le<nt.length;le++){ee.index>le?(dn=ee,ee=null):dn=ee.sibling;var we=W(Z,ee,nt[le],_t);if(we===null){ee===null&&(ee=dn);break}t&&ee&&we.alternate===null&&n(Z,ee),X=f(we,X,le),Ce===null?Xt=we:Ce.sibling=we,Ce=we,ee=dn}if(le===nt.length)return a(Z,ee),xe&&ra(Z,le),Xt;if(ee===null){for(;le<nt.length;le++)ee=yt(Z,nt[le],_t),ee!==null&&(X=f(ee,X,le),Ce===null?Xt=ee:Ce.sibling=ee,Ce=ee);return xe&&ra(Z,le),Xt}for(ee=r(ee);le<nt.length;le++)dn=it(ee,Z,le,nt[le],_t),dn!==null&&(t&&(we=dn.alternate,we!==null&&ee.delete(we.key===null?le:we.key)),X=f(dn,X,le),Ce===null?Xt=dn:Ce.sibling=dn,Ce=dn);return t&&ee.forEach(function(Ja){return n(Z,Ja)}),xe&&ra(Z,le),Xt}function Wt(Z,X,nt,_t){if(nt==null)throw Error(s(151));for(var Xt=null,Ce=null,ee=X,le=X=0,dn=null,we=nt.next();ee!==null&&!we.done;le++,we=nt.next()){ee.index>le?(dn=ee,ee=null):dn=ee.sibling;var Ja=W(Z,ee,we.value,_t);if(Ja===null){ee===null&&(ee=dn);break}t&&ee&&Ja.alternate===null&&n(Z,ee),X=f(Ja,X,le),Ce===null?Xt=Ja:Ce.sibling=Ja,Ce=Ja,ee=dn}if(we.done)return a(Z,ee),xe&&ra(Z,le),Xt;if(ee===null){for(;!we.done;le++,we=nt.next())we=yt(Z,we.value,_t),we!==null&&(X=f(we,X,le),Ce===null?Xt=we:Ce.sibling=we,Ce=we);return xe&&ra(Z,le),Xt}for(ee=r(ee);!we.done;le++,we=nt.next())we=it(ee,Z,le,we.value,_t),we!==null&&(t&&(dn=we.alternate,dn!==null&&ee.delete(dn.key===null?le:dn.key)),X=f(we,X,le),Ce===null?Xt=we:Ce.sibling=we,Ce=we);return t&&ee.forEach(function(nE){return n(Z,nE)}),xe&&ra(Z,le),Xt}function pe(Z,X,nt,_t){if(typeof nt=="object"&&nt!==null&&nt.type===V&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:t:{for(var Xt=nt.key;X!==null;){if(X.key===Xt){if(Xt=nt.type,Xt===V){if(X.tag===7){a(Z,X.sibling),_t=u(X,nt.props.children),La(_t,nt),_t.return=Z,Z=_t;break t}}else if(X.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Et&&Ts(Xt)===X.type){a(Z,X.sibling),_t=u(X,nt.props),La(_t,nt),_t.return=Z,Z=_t;break t}a(Z,X);break}else n(Z,X);X=X.sibling}nt.type===V?(_t=vs(nt.props.children,Z.mode,_t,nt.key),La(_t,nt),_t.return=Z,Z=_t):(_t=Gl(nt.type,nt.key,nt.props,null,Z.mode,_t),La(_t,nt),_t.return=Z,Z=_t)}return v(Z);case R:t:{for(Xt=nt.key;X!==null;){if(X.key===Xt)if(X.tag===4&&X.stateNode.containerInfo===nt.containerInfo&&X.stateNode.implementation===nt.implementation){a(Z,X.sibling),_t=u(X,nt.children||[]),_t.return=Z,Z=_t;break t}else{a(Z,X);break}else n(Z,X);X=X.sibling}_t=pf(nt,Z.mode,_t),_t.return=Z,Z=_t}return v(Z);case Et:return nt=Ts(nt),pe(Z,X,nt,_t)}if(pt(nt))return Ot(Z,X,nt,_t);if(at(nt)){if(Xt=at(nt),typeof Xt!="function")throw Error(s(150));return nt=Xt.call(nt),Wt(Z,X,nt,_t)}if(typeof nt.then=="function")return pe(Z,X,Ql(nt),_t);if(nt.$$typeof===ct)return pe(Z,X,Wl(Z,nt),_t);Jl(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,X!==null&&X.tag===6?(a(Z,X.sibling),_t=u(X,nt),_t.return=Z,Z=_t):(a(Z,X),_t=df(nt,Z.mode,_t),_t.return=Z,Z=_t),v(Z)):a(Z,X)}return function(Z,X,nt,_t){try{bo=0;var Xt=pe(Z,X,nt,_t);return fr=null,Xt}catch(ee){if(ee===cr||ee===Zl)throw ee;var Ce=qn(29,ee,null,Z.mode);return Ce.lanes=_t,Ce.return=Z,Ce}}}var As=fg(!0),hg=fg(!1),Oa=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Pa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Hl(t),Zm(t,null,a),n}return Fl(t,r,n,a),Hl(t)}function Ao(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}function Af(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Rf=!1;function Ro(){if(Rf){var t=ur;if(t!==null)throw t}}function Co(t,n,a,r){Rf=!1;var u=t.updateQueue;Oa=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var I=T,K=I.next;I.next=null,v===null?f=K:v.next=K,v=I;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,T=lt.lastBaseUpdate,T!==v&&(T===null?lt.firstBaseUpdate=K:T.next=K,lt.lastBaseUpdate=I))}if(f!==null){var yt=u.baseState;v=0,lt=K=I=null,T=f;do{var W=T.lane&-536870913,it=W!==T.lane;if(it?(Re&W)===W:(r&W)===W){W!==0&&W===Ms&&(Rf=!0),lt!==null&&(lt=lt.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ot=t,Wt=T;W=n;var pe=a;switch(Wt.tag){case 1:if(Ot=Wt.payload,typeof Ot=="function"){yt=Ot.call(pe,yt,W);break t}yt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Wt.payload,W=typeof Ot=="function"?Ot.call(pe,yt,W):Ot,W==null)break t;yt=O({},yt,W);break t;case 2:Oa=!0}}W=T.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=u.callbacks,it===null?u.callbacks=[W]:it.push(W))}else it={lane:W,tag:T.tag,payload:T.payload,callback:T.callback,next:null},lt===null?(K=lt=it,I=yt):lt=lt.next=it,v|=W;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;it=T,T=it.next,it.next=null,u.lastBaseUpdate=it,u.shared.pending=null}}while(!0);lt===null&&(I=yt),u.baseState=I,u.firstBaseUpdate=K,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),Xa|=v,t.lanes=v,t.memoizedState=yt}}function dg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function pg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)dg(a[t],n)}var Ia=zt(null),$l=zt(0);function mg(t,n){t=da,te($l,t),te(Ia,n),da=t|n.baseLanes}function Cf(){te($l,da),te(Ia,Ia.current)}function wf(){da=$l.current,Dt(Ia),Dt($l)}var Rn=zt(null),On=null;function Ba(t){var n=t.alternate;te(Cn,Cn.current&1),te(Rn,t),On===null&&(n===null||Ia.current!==null||n.memoizedState!==null)&&(On=t)}function Df(t){te(Cn,Cn.current),te(Rn,t),On===null&&(On=t)}function gg(t){t.tag===22?(te(Cn,Cn.current),te(Rn,t),On===null&&(On=t)):Fa()}function Fa(){te(Cn,Cn.current),te(Rn,Rn.current)}function ni(t){Dt(Rn),On===t&&(On=null),Dt(Cn)}var Cn=zt(0);function wo(t,n){te(Rn,Rn.current),te(Cn,n)}function Nf(t){Dt(Cn),Dt(Rn),On===t&&(On=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||$h(a)||td(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ua=0,de=null,Xe=null,fn=null,eu=!1,hr=!1,Rs=!1,nu=0,Do=0,dr=null,ES=0;function rn(){throw Error(s(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Lf(t,n,a,r,u,f){return ua=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,G.H=t===null||t.memoizedState===null?$g:t0,Rs=!1,f=a(r,u),Rs=!1,hr&&(f=_g(n,a,r,u)),vg(t),f}function vg(t){G.H=uu;var n=Xe!==null&&Xe.next!==null;if(ua=0,fn=Xe=de=null,eu=!1,Do=0,dr=null,n)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&Yl(t)&&(hn=!0))}function _g(t,n,a,r){de=t;var u=0;do{if(hr&&(dr=null),Do=0,hr=!1,25<=u)throw Error(s(301));if(u+=1,fn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}G.H=NS,f=n(a,r)}while(hr);return f}function TS(){var t=G.H,n=t.useState()[0];return n=typeof n.then=="function"?No(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(de.flags|=1024),n}function Of(){var t=nu!==0;return nu=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Pf(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}ua=0,fn=Xe=de=null,hr=!1,Do=nu=0,dr=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?de.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(Xe===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=fn===null?de.memoizedState:fn.next;if(n!==null)fn=n,Xe=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},fn===null?de.memoizedState=fn=t:fn=fn.next=t}return fn}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(t){var n=Do;return Do+=1,dr===null&&(dr=[]),t=lg(dr,t,n),n=de,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,G.H=n===null||n.memoizedState===null?$g:t0),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return No(t);if(t.$$typeof===dt)return;if(t.$$typeof===ct)return An(t)}throw Error(s(438,String(t)))}function If(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=iu(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ge;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function su(t){var n=ln();return Bf(n,Xe,t)}function Bf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=v=null,I=null,K=n,lt=!1;do{var yt=K.lane&-536870913;if(yt!==K.lane?(Re&yt)===yt:(ua&yt)===yt){var W=K.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),yt===Ms&&(lt=!0);else if((ua&W)===W){K=K.next,W===Ms&&(lt=!0);continue}else yt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(T=I=yt,v=f):I=I.next=yt,de.lanes|=W,Xa|=W;yt=K.action,Rs&&a(f,yt),f=K.hasEagerState?K.eagerState:a(f,yt)}else W={lane:yt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(T=I=W,v=f):I=I.next=W,de.lanes|=yt,Xa|=yt;K=K.next}while(K!==null&&K!==n);if(I===null?v=f:I.next=T,!ei(f,t.memoizedState)&&(hn=!0,lt&&(a=ur,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=I,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Ff(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ei(f,n.memoizedState)||(hn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function xg(t,n,a){var r=de,u=ln(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!ei((Xe||u).memoizedState,a);if(v&&(u.memoizedState=a,hn=!0),u=u.queue,Vf(Mg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||v||fn!==null&&(fn.memoizedState.tag&1)!==0,pr(t?9:8,{destroy:void 0},Sg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));f||(ua&127)!==0||yg(r,n,a)}return a}function yg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=iu(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Sg(t,n,a,r){n.value=a,n.getSnapshot=r,Eg(n)&&Tg(t)}function Mg(t,n,a){return a(function(){Eg(n)&&Tg(t)})}function Eg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function Tg(t){var n=gs(t,2);n!==null&&Zn(n,t,2)}function Hf(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Rs){mn(!0);try{a()}finally{mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function bg(t,n,a,r){return t.baseState=a,Bf(t,Xe,typeof r=="function"?r:ca)}function bS(t,n,a,r,u){if(lu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};G.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Ag(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Ag(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=G.T,v={};v.types=f!==null?f.types:null,G.T=v;try{var T=a(u,r),I=G.S;I!==null&&I(v,T),Rg(t,n,T)}catch(K){Gf(t,n,K)}finally{f!==null&&v.types!==null&&(f.types=v.types),G.T=f}}else try{f=a(u,r),Rg(t,n,f)}catch(K){Gf(t,n,K)}}function Rg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Cg(t,n,r)},function(r){return Gf(t,n,r)}):Cg(t,n,a)}function Cg(t,n,a){n.status="fulfilled",n.value=a,wg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Ag(t,a)))}function Gf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,wg(n),n=n.next;while(n!==r)}t.action=null}function wg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Dg(t,n){return n}function Ng(t,n){if(xe){var a=We.formState;if(a!==null){t:{var r=de;if(xe){if(Ke){e:{for(var u=Ke,f=gi;u.nodeType!==8;){if(!f){u=null;break e}if(u=_i(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ke=_i(u.nextSibling),r=u.data==="F!";break t}}Na(r)}r=!1}r&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dg,lastRenderedState:n},a.queue=r,a=Kg.bind(null,de,r),r.dispatch=a,r=Hf(!1),f=Wf.bind(null,de,!1,r.queue),r=Hn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=bS.bind(null,de,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Ug(t){var n=ln();return Lg(n,Xe,t)}function Lg(t,n,a){if(n=Bf(t,n,Dg)[0],t=su(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=No(n)}catch(v){throw v===cr?Zl:v}else r=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,pr(9,{destroy:void 0},AS.bind(null,u,a),null)),[r,f,t]}function AS(t,n){t.action=n}function Og(t){var n=ln(),a=Xe;if(a!==null)return Lg(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function pr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=iu(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function zg(){return ln().memoizedState}function ru(t,n,a,r){var u=Hn();de.flags|=t,u.memoizedState=pr(1|n,{destroy:void 0},a,r===void 0?null:r)}function ou(t,n,a,r){var u=ln();r=r===void 0?null:r;var f=u.memoizedState.inst;Xe!==null&&r!==null&&Uf(r,Xe.memoizedState.deps)?u.memoizedState=pr(n,f,a,r):(de.flags|=t,u.memoizedState=pr(1|n,f,a,r))}function Pg(t,n){ru(8390656,8,t,n)}function Vf(t,n){ou(2048,8,t,n)}function RS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=iu(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ig(t){var n=ln().memoizedState;return RS({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Bg(t,n){return ou(4,2,t,n)}function Fg(t,n){return ou(4,4,t,n)}function Hg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Gg(t,n,a){a=a!=null?a.concat([t]):null,ou(4,4,Hg.bind(null,n,t),a)}function Xf(){}function Vg(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Uf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Xg(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Uf(n,r[1]))return r[0];if(r=t(),Rs){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[r,n],r}function kf(t,n,a){return a===void 0||(ua&1073741824)!==0&&(Re&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=$0(),de.lanes|=t,Xa|=t,a)}function kg(t,n,a,r){return ei(a,n)?a:Ia.current!==null?(t=kf(t,a,r),ei(t,n)||(hn=!0),t):(ua&106)===0||(ua&1073741824)!==0&&(Re&261930)===0?(hn=!0,t.memoizedState=a):(t=$0(),de.lanes|=t,Xa|=t,n)}function qg(t,n,a,r,u){var f=mt.p;mt.p=f!==0&&8>f?f:8;var v=G.T,T={};T.types=v!==null?v.types:null,G.T=T,Wf(t,!1,n,a);try{var I=u(),K=G.S;if(K!==null&&K(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var lt=MS(I,r);Uo(t,n,lt,ri(t))}else Uo(t,n,r,ri(t))}catch(yt){Uo(t,n,{then:function(){},status:"rejected",reason:yt},ri())}finally{mt.p=f,v!==null&&T.types!==null&&(v.types=T.types),G.T=v}}function CS(){}function qf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=Yg(t).queue;qg(t,u,n,z,a===null?CS:function(){return Wg(t),a(r)})}function Yg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Wg(t){var n=Yg(t);n.next===null&&(n=t.alternate.memoizedState),Uo(t,n.next.queue,{},ri())}function Yf(){return An(Lr)}function jg(){return ln().memoizedState}function Zg(){return ln().memoizedState}function wS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ri();t=za(a);var r=Pa(n,t,a);r!==null&&(Zn(r,n,a),Ao(r,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function DS(t,n,a){var r=ri();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lu(t)?Qg(n,a):(a=ff(t,n,a,r),a!==null&&(Zn(a,t,r),Jg(a,n,r)))}function Kg(t,n,a){var r=ri();Uo(t,n,a,r)}function Uo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lu(t))Qg(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,T=f(v,a);if(u.hasEagerState=!0,u.eagerState=T,ei(T,v))return Fl(t,n,u,0),We===null&&Bl(),!1}catch{}if(a=ff(t,n,u,r),a!==null)return Zn(a,t,r),Jg(a,n,r),!0}return!1}function Wf(t,n,a,r){if(r={lane:2,revertLane:Ih(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(n)throw Error(s(479))}else n=ff(t,a,r,2),n!==null&&Zn(n,t,2)}function lu(t){var n=t.alternate;return t===de||n!==null&&n===de}function Qg(t,n){hr=eu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Jg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}var uu={readContext:An,use:au,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},$g={readContext:An,use:au,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:Pg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ru(4194308,4,Hg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ru(4194308,4,t,n)},useInsertionEffect:function(t,n){ru(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var r=t();if(Rs){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Hn();if(a!==void 0){var u=a(n);if(Rs){mn(!0);try{a(n)}finally{mn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=DS.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Hf(t);var n=t.queue,a=Kg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Xf,useDeferredValue:function(t,n){var a=Hn();return kf(a,t,n)},useTransition:function(){var t=Hf(!1);return t=qg.bind(null,de,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,u=Hn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(Re&127)!==0||yg(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Pg(Mg.bind(null,r,f,t),[t]),r.flags|=2048,pr(9,{destroy:void 0},Sg.bind(null,r,f,a,n),null),a},useId:function(){var t=Hn(),n=We.identifierPrefix;if(xe){var a=Bi,r=Ii;a=(r&~(1<<32-Un(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ES++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Yf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Wf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:If,useCacheRefresh:function(){return Hn().memoizedState=wS.bind(null,de)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},t0={readContext:An,use:au,useCallback:Vg,useContext:An,useEffect:Vf,useImperativeHandle:Gg,useInsertionEffect:Bg,useLayoutEffect:Fg,useMemo:Xg,useReducer:su,useRef:zg,useState:function(){return su(ca)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=ln();return kg(a,Xe.memoizedState,t,n)},useTransition:function(){var t=su(ca)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:No(t),n]},useSyncExternalStore:xg,useId:jg,useHostTransitionStatus:Yf,useFormState:Ug,useActionState:Ug,useOptimistic:function(t,n){var a=ln();return bg(a,Xe,t,n)},useMemoCache:If,useCacheRefresh:Zg,useEffectEvent:Ig},NS={readContext:An,use:au,useCallback:Vg,useContext:An,useEffect:Vf,useImperativeHandle:Gg,useInsertionEffect:Bg,useLayoutEffect:Fg,useMemo:Xg,useReducer:Ff,useRef:zg,useState:function(){return Ff(ca)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=ln();return Xe===null?kf(a,t,n):kg(a,Xe.memoizedState,t,n)},useTransition:function(){var t=Ff(ca)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:No(t),n]},useSyncExternalStore:xg,useId:jg,useHostTransitionStatus:Yf,useFormState:Og,useActionState:Og,useOptimistic:function(t,n){var a=ln();return Xe!==null?bg(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:If,useCacheRefresh:Zg,useEffectEvent:Ig};function jf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Zf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ri(),u=za(r);u.payload=n,a!=null&&(u.callback=a),n=Pa(t,u,r),n!==null&&(Zn(n,t,r),Ao(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ri(),u=za(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Pa(t,u,r),n!==null&&(Zn(n,t,r),Ao(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ri(),r=za(a);r.tag=2,n!=null&&(r.callback=n),n=Pa(t,r,a),n!==null&&(Zn(n,t,a),Ao(n,t,a))}};function e0(t,n,a,r,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!_o(a,r)||!_o(u,f):!0}function n0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Zf.enqueueReplaceState(n,n.state,null)}function Cs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function i0(t){Il(t)}function a0(t){console.error(t)}function s0(t){Il(t)}function cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function r0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Kf(t,n,a){return a=za(a),a.tag=3,a.payload={element:null},a.callback=function(){cu(t,n)},a}function o0(t){return t=za(t),t.tag=3,t}function l0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){r0(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){r0(n,a,r),typeof u!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function US(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&ys(n,a,u,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return On===null?Nu():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Oh(t,r,u)),!1;case 22:return a.flags|=65536,r===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Oh(t,r,u)),!1}throw Error(s(435,a.tag))}return Oh(t,r,u),Nu(),!1}if(xe)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==gf&&(t=Error(s(422),{cause:r}),So(di(t,a)))):(r!==gf&&(n=Error(s(423),{cause:r}),So(di(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=di(r,a),u=Kf(t.stateNode,r,u),Af(t,u),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=di(f,a),Ho===null?Ho=[f]:Ho.push(f),on!==4&&(on=2),n===null)return!0;r=di(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Kf(a.stateNode,r,t),Af(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ka===null||!ka.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=o0(u),l0(u,t,a,r),Af(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Qf=Error(s(461)),hn=!1;function vn(t,n,a,r){n.child=t===null?hg(n,null,a,r):As(n,t.child,a,r)}function u0(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var T in r)T!=="ref"&&(v[T]=r[T])}else v=r;return Ss(n),r=Lf(t,n,a,v,f,u),T=Of(),t!==null&&!hn?(zf(t,n,u),fa(t,n,u)):(xe&&T&&Xl(n),n.flags|=1,vn(t,n,r,u),n.child)}function c0(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!hf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,f0(t,n,f,r,u)):(t=Gl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!sh(t,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:_o,a(v,r)&&t.ref===n.ref)return fa(t,n,u)}return n.flags|=1,t=sa(f,r),t.ref=n.ref,t.return=n,n.child=t}function f0(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(_o(f,r)&&t.ref===n.ref)if(hn=!1,n.pendingProps=r=f,sh(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,fa(t,n,u)}return Jf(t,n,a,r,u)}function h0(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return d0(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&jl(n,f!==null?f.cachePool:null),f!==null?mg(n,f):Cf(),gg(n);else return r=n.lanes=536870912,d0(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(jl(n,f.cachePool),mg(n,f),Fa(),n.memoizedState=null):(t!==null&&jl(n,null),Cf(),Fa());return vn(t,n,u,a),n.child}function Lo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function d0(t,n,a,r,u){var f=Mf();return f=f===null?null:{parent:cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&jl(n,null),Cf(),gg(n),t!==null&&ys(t,n,r,!0),n.childLanes=u,null}function fu(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function p0(t,n,a){return As(n,t.child,null,a),t=fu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function LS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=fu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Lo(null,t);if(Df(n),(t=Ke)?(t=Hv(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Sn=n,Ke=null)):t=null,t===null)throw Na(n);return n.lanes=536870912,null}return fu(n,r)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Df(n),u)if(n.flags&256)n.flags&=-257,n=p0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(hn||ys(t,n,a,!1),u=(a&t.childLanes)!==0,hn||u){if(Ia.current===null){if(r=We,r!==null&&(v=ft(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,gs(t,v),Zn(r,t,v),Qf;Nu()}n=p0(t,n,a)}else t=f.treeContext,Ke=_i(v.nextSibling),Sn=n,xe=!0,Da=null,gi=!1,t!==null&&tg(n,t),n=fu(n,r),n.flags|=134221824;return n}return t=sa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Jf(t,n,a,r,u){return Ss(n),a=Lf(t,n,a,r,void 0,u),r=Of(),t!==null&&!hn?(zf(t,n,u),fa(t,n,u)):(xe&&r&&Xl(n),n.flags|=1,vn(t,n,a,u),n.child)}function m0(t,n,a,r,u,f){return Ss(n),n.updateQueue=null,a=_g(n,r,a,u),vg(t),r=Of(),t!==null&&!hn?(zf(t,n,f),fa(t,n,f)):(xe&&r&&Xl(n),n.flags|=1,vn(t,n,a,f),n.child)}function g0(t,n,a,r,u){if(Ss(n),n.stateNode===null){var f=sr,v=a.contextType;typeof v=="object"&&v!==null&&(f=An(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Zf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Tf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?An(v):sr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(jf(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Zf.enqueueReplaceState(f,f.state,null),Co(n,r,f,u),Ro(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,I=Cs(a,T);f.props=I;var K=f.context,lt=a.contextType;v=sr,typeof lt=="object"&&lt!==null&&(v=An(lt));var yt=a.getDerivedStateFromProps;lt=typeof yt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||K!==v)&&n0(n,f,r,v),Oa=!1;var W=n.memoizedState;f.state=W,Co(n,r,f,u),Ro(),K=n.memoizedState,T||W!==K||Oa?(typeof yt=="function"&&(jf(n,a,yt,r),K=n.memoizedState),(I=Oa||e0(n,a,I,r,W,K,v))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),f.props=r,f.state=K,f.context=v,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,bf(t,n),v=n.memoizedProps,lt=Cs(a,v),f.props=lt,yt=n.pendingProps,W=f.context,K=a.contextType,I=sr,typeof K=="object"&&K!==null&&(I=An(K)),T=a.getDerivedStateFromProps,(K=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==yt||W!==I)&&n0(n,f,r,I),Oa=!1,W=n.memoizedState,f.state=W,Co(n,r,f,u),Ro();var it=n.memoizedState;v!==yt||W!==it||Oa||t!==null&&t.dependencies!==null&&Yl(t.dependencies)?(typeof T=="function"&&(jf(n,a,T,r),it=n.memoizedState),(lt=Oa||e0(n,a,lt,r,W,it,I)||t!==null&&t.dependencies!==null&&Yl(t.dependencies))?(K||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=I,r=lt):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,mr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=As(n,t.child,null,u),n.child=As(n,null,a,u)):vn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=fa(t,n,u),t}function v0(t,n,a,r){return _s(),n.flags|=256,vn(t,n,a,r),n.child}var $f={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function th(t){return{baseLanes:t,cachePool:rg()}}function eh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function _0(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?Ba(n):Fa(),(t=Ke)?(t=Hv(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,Sn=n,Ke=null)):t=null,t===null)throw Na(n);return td(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Fa(),u=n.mode,f=hu({mode:"hidden",children:f},u),r=vs(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=th(a),r.childLanes=eh(t,v,a),n.memoizedState=$f,Lo(null,r)):(Ba(n),nh(n,f))}var T=t.memoizedState;if(T!==null){var I=T.dehydrated;if(I!==null)return OS(t,n,f,v,r,I,T,a)}return u?(Fa(),u=r.fallback,f=n.mode,T=t.child,I=T.sibling,r=sa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,I!==null?u=sa(I,u):(u=vs(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Lo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=th(a):(f=u.cachePool,f!==null?(T=cn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=rg(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=eh(t,v,a),n.memoizedState=$f,Lo(t.child,r)):(Ba(n),a=t.child,t=a.sibling,a=sa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function nh(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function du(t,n,a){return As(n,t.child,null,a),t=nh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function OS(t,n,a,r,u,f,v,T){if(a)return n.flags&256?(Ba(n),n.flags&=-257,du(t,n,T)):n.memoizedState!==null?(Fa(),n.child=t.child,n.flags|=128,null):(Fa(),f=u.fallback,v=n.mode,u=hu({mode:"visible",children:u.children},v),f=vs(f,v,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,As(n,t.child,null,T),u=n.child,u.memoizedState=th(T),u.childLanes=eh(t,r,T),n.memoizedState=$f,Lo(null,u));if(Ba(n),td(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,So({value:u,source:null,stack:null})),du(t,n,T)}if(hn||ys(t,n,T,!1),r=(T&t.childLanes)!==0,hn||r){if(Ia.current!==null)return du(t,n,T);if(r=We,r!==null&&(u=ft(r,T),u!==0&&u!==v.retryLane))throw v.retryLane=u,gs(t,u),Zn(r,t,u),Qf;return $h(f)||Nu(),du(t,n,T)}return $h(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Ke=_i(f.nextSibling),Sn=n,xe=!0,Da=null,gi=!1,t!==null&&tg(n,t),n=nh(n,u.children),n.flags|=134221824,n)}function x0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),ql(t.return,n,a)}function y0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&tu(a)===null&&(n=t),t=t.sibling}return n}function pu(t,n,a,r,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function ih(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ah(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var v=Cn.current;if(n.flags&128)return wo(n,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,n.flags|=128):v&=1,wo(n,v),u==="backwards"&&t!==null?(ih(t),vn(t,n,r,a),ih(t)):vn(t,n,r,a),r=xe?yo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&x0(t,a,n);else if(t.tag===19)x0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=y0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ih(n)),pu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&tu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}pu(n,!0,a,null,f,r);break;case"together":pu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=y0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),pu(n,!1,u,a,f,r)}return n.child}function S0(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),vn(t,n,r.children,a),n.child}function fa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Xa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(ys(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function sh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yl(t)))}function zS(t,n,a){switch(n.tag){case 3:L(n,n.stateNode.containerInfo),Ua(n,cn,t.memoizedState.cache),_s();break;case 27:case 5:st(n);break;case 4:L(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Df(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ba(n),n.flags|=128,null;r=ys(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?_0(t,n,a):(Ba(n),t=fa(t,n,a),t!==null?t.sibling:null)}Ba(n);break;case 19:if(n.flags&128)return ah(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(ys(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return ah(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),wo(n,Cn.current),r)break;return null;case 22:return n.lanes=0,h0(t,n,a,n.pendingProps);case 24:Ua(n,cn,t.memoizedState.cache)}return fa(t,n,a)}function M0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!sh(t,a)&&(n.flags&128)===0)return hn=!1,zS(t,n,a);hn=(t.flags&131072)!==0}else hn=!1,xe&&(n.flags&1048576)!==0&&$m(n,yo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ts(n.elementType),n.type=t,typeof t=="function")hf(t)?(r=Cs(t,r),n.tag=1,n=g0(null,n,t,r,a)):(n.tag=0,n=Jf(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===Y){n.tag=11,n=u0(null,n,t,r,a);break t}else if(u===St){n.tag=14,n=c0(null,n,t,r,a);break t}else if(u===ct){n.tag=10,n.type=t,n=S0(null,n,a);break t}}throw n=rt(t)||t,Error(s(306,n,""))}}return n;case 0:return Jf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Cs(r,n.pendingProps),g0(t,n,r,u,a);case 3:t:{if(L(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,bf(t,n),Co(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Ua(n,cn,r),r!==f.cache&&xf(n,[cn],a,!0),Ro(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=v0(t,n,r,a);break t}else if(r!==u){u=di(Error(s(424)),n),So(u),n=v0(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=_i(t.firstChild),Sn=n,xe=!0,Da=null,gi=!0,a=hg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(_s(),r===u){n=fa(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return mr(t,n),t===null?(a=Wv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=Av(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=Wv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return st(n),t===null&&xe&&(r=n.stateNode=Xv(n.type,n.pendingProps,Ye.current),Sn=n,gi=!0,u=Ke,Wa(n.type)?(ed=u,Ke=_i(r.firstChild)):Ke=u),vn(t,n,n.pendingProps.children,a),mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=r=Ke)&&(r=wM(r,n.type,n.pendingProps,gi),r!==null?(n.stateNode=r,Sn=n,Ke=_i(r.firstChild),gi=!1,u=!0):u=!1),u||Na(n)),st(n),u=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,r=f.children,Yh(u,f)?r=null:v!==null&&Yh(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Lf(t,n,TS,null,null,a),Lr._currentValue=u),mr(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Ke)&&(a=DM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,Sn=n,Ke=null,t=!0):t=!1),t||Na(n)),null;case 13:return _0(t,n,a);case 4:return L(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=As(n,null,r,a):vn(t,n,r,a),n.child;case 11:return u0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,mr(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return S0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ss(n),u=An(u),r=r(u),n.flags|=1,vn(t,n,r,a),n.child;case 14:return c0(t,n,n.type,n.pendingProps,a);case 15:return f0(t,n,n.type,n.pendingProps,a);case 19:return ah(t,n,a);case 31:return LS(t,n,a);case 22:return h0(t,n,a,n.pendingProps);case 24:return Ss(n),r=An(cn),t===null?(u=Mf(),u===null&&(u=We,f=yf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Tf(n),Ua(n,cn,u)):((t.lanes&a)!==0&&(bf(t,n),Co(n,null,null,a),Ro()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ua(n,cn,r)):(r=f.cache,Ua(n,cn,r),r!==u.cache&&xf(n,[cn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&Xl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:mr(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ha(t){t.flags|=4}function rh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Qv(n,r):Qv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(iv())t.flags|=8192;else throw bs=Kl,Ef}else t.flags&=-16777217}function E0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Jv(n))if(iv())t.flags|=8192;else throw bs=Kl,Ef}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Rl():536870912,t.lanes|=n,yr|=n)}function Oo(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function PS(t,n,a){var r=n.pendingProps;switch(mf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),la(cn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(lr(n)?ha(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(ha(n),f!==null?(Qe(n),E0(n,f)):(Qe(n),rh(n,u,null,r,a))):f?f!==t.memoizedState?(ha(n),Qe(n),E0(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ha(n),Qe(n),rh(n,u,t,r,a)),null;case 27:if(xt(n),a=Ye.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ha(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Vt.current,lr(n)?eg(n):(t=Xv(u,r,a),n.stateNode=t,ha(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(xt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ha(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=Vt.current,lr(n))eg(n);else{var v=qo(Ye.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}f[Ut]=n,f[Yt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Dn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ha(n)}}return Qe(n),n.subtreeFlags&=-33554433,rh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ha(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ye.current,lr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=Sn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Mv(t.nodeValue,a)),t||Na(n,!0)}else t=qo(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=lr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else _s(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=lr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ut]=n}else _s(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),mu(n,n.updateQueue),Qe(n),null);case 4:return b(),t===null&&Gh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return la(n.type),Qe(n),null;case 19:if(Nf(n),r=n.memoizedState,r===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Oo(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=tu(t),f!==null){for(n.flags|=128,Oo(r,!1),t=f.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Km(a,t),a=a.sibling;return wo(n,Cn.current&1|2),xe&&ra(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Ru&&(n.flags|=128,u=!0,Oo(r,!1),n.lanes=4194304)}else{if(!u)if(t=tu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),Oo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!xe)return Qe(n),null}else 2*q()-r.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,u=!0,Oo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,f=Cn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xe?wo(n,f):(a=f,te(Rn,n),te(Cn,a),On===null&&(On=n)),xe&&ra(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ni(n),wf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Dt(Es),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),la(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function IS(t,n){switch(mf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return la(cn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return xt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));_s()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));_s()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return la(n.type),null;case 22:case 23:return ni(n),wf(),t!==null&&Dt(Es),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return la(cn),null;case 25:return null;default:return null}}function T0(t,n){switch(mf(n),n.tag){case 3:la(cn),b();break;case 26:case 27:case 5:xt(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Nf(n);break;case 10:la(n.type);break;case 22:case 23:ni(n),wf(),t!==null&&Dt(Es);break;case 24:la(cn)}}function zo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==u)}}catch(T){He(n,n.return,T)}}function Ha(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var v=r.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,u=n;var I=a,K=T;try{K()}catch(lt){He(u,I,lt)}}}r=r.next}while(r!==f)}}catch(lt){He(n,n.return,lt)}}function b0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{pg(n,a)}catch(r){He(t,t.return,r)}}}function A0(t,n,a){a.props=Cs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=ia(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Lv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var v=new oi(t);g(t.child,!1,RM,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){He(t,n,T)}}function wn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){He(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(t,n,u)}else a.current=null}function gu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Fv(t.stateNode,n[a])}function R0(t){for(var n=t.return;n!==null&&(lh(n)&&Fv(t.stateNode,n.stateNode),!oh(n));)n=n.return}function Po(t){for(var n=t.return;n!==null&&(lh(n)&&CM(t.stateNode,n.stateNode),!oh(n));)n=n.return}function oh(t){return t.tag===5||t.tag===3||t.tag===27}function lh(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){He(t,t.return,u)}}function ch(t,n,a){try{var r=t.stateNode;uM(r,t.type,a,n),r[Yt]=n}catch(u){He(t,t.return,u)}}function C0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function fh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||C0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Pi)),gu(t,r),Ue=!0;else if(u!==4&&(u===27&&(gu(t,r),r=null,Wa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(hh(t,n,a,r),t=t.sibling;t!==null;)hh(t,n,a,r),t=t.sibling}function vu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),gu(t,r),Ue=!0;else if(u!==4&&(u===27&&(gu(t,r),r=null,Wa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(vu(t,n,a,r),t=t.sibling;t!==null;)vu(t,n,a,r),t=t.sibling}function w0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Dn(n,r,a),n[Ut]=t,n[Yt]=a}catch(f){He(t,t.return,f)}}var _u=!1,ii=null;function D0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(_u=!0)}var Hi=null;function N0(){var t=Hi;return Hi=null,t}var Yn=0;function gr(t,n,a,r,u){return Yn=0,U0(t.child,n,a,r,u)}function U0(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var T=Zh(v);r.push(T),T.view&&(f=!0)}else f||Zh(v).view&&(f=!0);_u=!0,Nv(v,Yn===0?n:n+"_"+Yn,a),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||U0(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Gi(t,n){for(;t!==null;)t.tag===5?Uv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function xu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(xu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=aa(n.default,n.share),n!=="none"&&(gr(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function dh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=ia(r,a),f=aa(r.default,a.paired?r.share:r.enter);f!=="none"?gr(t,u,f,null,!1)?(xu(t),a.paired||n||Tr(t,r.onEnter)):Gi(t.child,!1):xu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dh(t,n),t=t.sibling;else xu(t)}function ph(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=aa(a.default,a.share);if(f!=="none"&&(gr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Tr(t,a.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}ph(t)}t=t.sibling}}}function mh(t){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode),r=ii!==null?ii.get(a):void 0,u=aa(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(gr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ii.delete(a),Tr(t,n.onShare)):Tr(t,n.onExit):Gi(t.child,!1)),ii!==null&&ph(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mh(t),t=t.sibling;else ii!==null&&ph(t)}function L0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode);n=aa(n.default,n.update),t.flags&=-5,n!=="none"&&gr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&L0(t);t=t.sibling}}function gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}gh(t)}t=t.sibling}}function yu(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yu(t),t=t.sibling;else gh(t)}function O0(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&O0(t),t=t.sibling}function vh(t,n,a,r,u,f,v){for(var T=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&Yn<f.length){var K=f[Yn],lt=Zh(I);(K.view||lt.view)&&(T=!0);var yt;if(yt=(t.flags&4)===0)if(lt.clip)yt=!0;else{yt=K.rect;var W=lt.rect;yt=yt.y!==W.y||yt.x!==W.x||yt.height!==W.height||yt.width!==W.width}yt&&(t.flags|=4),lt.abs?lt=!K.abs:(K=K.rect,lt=lt.rect,lt=K.height!==lt.height||K.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Nv(I,Yn===0?a:a+"_"+Yn,u),T&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(I,Yn===0?r:r+"_"+Yn,n.memoizedProps)),Yn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:vh(t,n.child,a,r,u,f,v)&&(T=!0));n=n.sibling}return T}function z0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=ia(a,r),f=aa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Yn=0,u=vh(r,T,u,u,f,v,!1),(t.flags&4)!==0&&u&&Tr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&z0(t);t=t.sibling}}var Mn=!1,Be=!1,Vi=!1,_h=!1,P0=typeof WeakSet=="function"?WeakSet:Set,En=null,Xi=!1,Io=!1,Su=!1,xh=!1;function BS(t,n,a){if(t=t.containerInfo,kh=Or,t=Hm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var T=0,I=-1,K=-1,lt=0,yt=0,W=t,it=null;e:for(;;){for(var Ot;W!==r||f!==0&&W.nodeType!==3||(I=T+f),W!==v||u!==0&&W.nodeType!==3||(K=T+u),W.nodeType===3&&(T+=W.nodeValue.length),(Ot=W.firstChild)!==null;)it=W,W=Ot;for(;;){if(W===t)break e;if(it===r&&++lt===f&&(I=T),it===v&&++yt===u&&(K=T),(Ot=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=Ot}r=I===-1||K===-1?null:{start:I,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(qh={focusedElem:t,selectionRange:r},Or=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&mh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&D0(t),Mu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&mh(r),Mu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&D0(t),Mu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(a&&L0(t),Mu(a))}}ii=null}function Mu(t){for(;En!==null;){var n=En,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=Cs(n.type,u);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){He(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Jh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Jh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ia(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=aa(u.default,u.update),u!=="none"&&gr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function I0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ki(t,a),r&4&&zo(5,a);break;case 1:if(ki(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){He(a,a.return,v)}else{var u=Cs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){He(a,a.return,v)}}r&64&&b0(a),r&512&&Fi(a,a.return);break;case 3:if(ki(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{pg(t,n)}catch(v){He(a,a.return,v)}}break;case 27:n===null&&r&4&&w0(a);case 26:case 5:ki(t,a),n===null&&r&4&&uh(a),r&512&&Fi(a,a.return);break;case 12:ki(t,a);break;case 31:ki(t,a),r&4&&G0(t,a);break;case 13:ki(t,a),r&4&&V0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=KS.bind(null,a),NM(t,a))));break;case 22:if(r=a.memoizedState!==null||Mn,!r){var f=n!==null&&n.memoizedState!==null||Be;n=Mn,u=Be,Mn=r,(Be=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ai(t,a,r)):ki(t,a),Mn=n,Be=u}break;case 30:ki(t,a),r&512&&Fi(a,a.return);break;case 7:r&512&&Fi(a,a.return);default:ki(t,a)}}function yh(t,n){for(t=t.child;t!==null;)B0(t,n),t=t.sibling}function B0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(I){He(t,t.return,I)}Sh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(I){He(t,t.return,I)}break;case 18:try{var T=t.stateNode;n?Dv(T,!0):Dv(t.stateNode,!1)}catch(I){He(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function Sh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:B0(a,r);break t;case 22:a.memoizedState===null&&Sh(a,r);break t;default:Sh(a,r)}}t=t.sibling}}function F0(t){var n=t.alternate;n!==null&&(t.alternate=null,F0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ie(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Wn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)H0(t,n,a),a=a.sibling}function H0(t,n,a){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Be||wn(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||wn(a,n),Po(a);var r=tn,u=Wn;Wa(a.type)&&(tn=a.stateNode,Wn=!1),Ti(t,n,a),kv(a.stateNode,a.type,a.memoizedProps),tn=r,Wn=u;break;case 5:Be||wn(a,n),Po(a);case 6:if(a.tag===6&&Po(a),r=tn,u=Wn,tn=null,Ti(t,n,a),tn=r,Wn=u,tn!==null)if(Wn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ue=!0}catch(f){He(a,n,f)}else try{tn.removeChild(a.stateNode),Ue=!0}catch(f){He(a,n,f)}break;case 18:tn!==null&&(Wn?(t=tn,wv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),zr(t)):wv(tn,a.stateNode));break;case 4:r=tn,u=Wn,tn=a.stateNode.containerInfo,Wn=!0,Ti(t,n,a),tn=r,Wn=u;break;case 0:case 11:case 14:case 15:Ha(2,a,n),Be||Ha(4,a,n),Ti(t,n,a);break;case 1:Be||(wn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&A0(a,n,r)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,Ti(t,n,a),Be=r;break;case 30:wn(a,n),Ti(t,n,a);break;case 7:Be||wn(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function G0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{zr(t)}catch(a){He(n,n.return,a)}}}function V0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{zr(t)}catch(a){He(n,n.return,a)}}function FS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new P0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new P0),n;default:throw Error(s(435,t.tag))}}function Eu(t,n){var a=FS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=QS.bind(null,t,r);r.then(u,u)}})}function Gn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],v=t,T=n,I=T;t:for(;I!==null;){switch(I.tag){case 27:if(Wa(I.type)){tn=I.stateNode,Wn=!1;break t}break;case 5:tn=I.stateNode,Wn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,Wn=!0;break t}I=I.return}if(tn===null)throw Error(s(160));H0(v,T,f),tn=null,Wn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)X0(n,t,a),n=n.sibling}var bi=null;function X0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}Gn(n,t,a),Vn(t),u&4&&(Ha(3,t,t.return),zo(3,t),Ha(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),u&512&&(Be||r===null||wn(r,r.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=bi,Gn(n,t,a),Vn(t),u&512&&(Be||r===null||wn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=Av(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Oe]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Dn(r,n,a),r[Ut]=t,Ne(r),n=r;break t;case"link":if(f=Kv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=u.createElement(n),Dn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Kv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=u.createElement(n),Dn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Ne(r),n=r}t.stateNode=n}else Mn||sd(f,t.type,t.stateNode);else t.stateNode=Zv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):u.count--,a===null?Mn||sd(f,t.type,t.stateNode):Zv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ch(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),u&512&&(Be||r===null||wn(r,r.return)),r!==null&&u&4&&ch(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Vi,Vi=!1,Gn(n,t,a),Vi=f,Vn(t),u&512&&(Be||r===null||wn(r,r.return)),t.flags&32){n=t.stateNode;try{Js(n,""),Ue=!0}catch(lt){He(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,ch(t,n,r!==null?r.memoizedProps:n)),u&1024&&(_h=!0);break;case 6:if(Gn(n,t,a),Vn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(lt){He(t,t.return,lt)}}break;case 3:if(Ue=!1,Bu=null,f=bi,bi=Yo(n.containerInfo),Gn(n,t,a),bi=f,Vn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{zr(n.containerInfo)}catch(lt){He(t,t.return,lt)}_h&&(_h=!1,k0(t)),Ue=!1;break;case 4:u=Vi,Vi=Mn,r=cm(),f=bi,bi=Yo(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),bi=f,Ue&&Io&&(Su=!0),Ue=r,Vi=u;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Au=q()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 22:f=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var T=Mn,I=Be,K=Vi;Mn=T||f,Vi=K||f,Be=I||v,Gn(n,t,a),Be=I,Vi=K,Mn=T,Vn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Mn||Be||(n=v||Be,a=Mn,r=Be,Mn=f||Mn,Be=n,Ga(t,2),Mn=a,Be=r),!f&&Vi||yh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Eu(t,a))));break;case 19:Gn(n,t,a),Vn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 30:u&512&&(Be||r===null||wn(r,r.return)),u=cm(),f=Io,v=(a&335544064)===a,T=t.memoizedProps,Io=v&&aa(T.default,T.update)!=="none",Gn(n,t,a),Vn(t),v&&r!==null&&Ue&&(t.flags|=4),Io=f,Ue=u;break;case 21:break;case 7:u&512&&(Be||r===null||wn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(C0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(lh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(oh(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,I=fh(t);vu(t,I,T,v);break;case 5:var K=a.stateNode;a.flags&32&&(Js(K,""),a.flags&=-33);var lt=fh(t);vu(t,lt,K,v);break;case 3:case 4:var yt=a.stateNode.containerInfo,W=fh(t);hh(t,W,yt,v);break;default:throw Error(s(161))}}catch(it){He(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function k0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;k0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Or=!0,n.reset(),Or=!1),t=t.sibling}}function vr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)q0(n,t),n=n.sibling;else z0(n)}function q0(t,n){var a=t.alternate;if(a===null)dh(t,!1);else switch(t.tag){case 3:if(xh=Xi=!1,N0(),vr(n,t),!Xi&&!Su){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Uv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xh=!0}Hi=null;break;case 5:vr(n,t);break;case 4:r=Xi,Xi=!1,vr(n,t),Xi&&(Su=!0),Xi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?dh(t,!1):vr(n,t));break;case 30:r=Xi,u=N0(),Xi=!1,vr(n,t),Xi&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=ia(f,v),v=ia(a.memoizedProps,v);var T=aa(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Yn=0,n=vh(t,a,n,v,T,f,!0),Yn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Tr(t,t.memoizedProps.onUpdate),Hi=u):u!==null&&(u.push.apply(u,Hi),Hi=u),Xi=(t.flags&32)!==0?!0:r;break;default:vr(n,t)}}function ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)I0(t,n.alternate,n),n=n.sibling}function Ga(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ha(4,a,a.return),Ga(a,r);break;case 1:wn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&A0(a,a.return,u),Ga(a,r);break;case 27:(r&2)!==0&&kv(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||Po(a),Ga(a,r);break;case 6:Po(a);break;case 26:wn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Be||u.parentNode.removeChild(u),Ga(a,r);break;case 22:a.memoizedState===null&&Ga(a,r);break;case 30:wn(a,a.return),Ga(a,r);break;case 7:wn(a,a.return);default:Ga(a,r)}t=t.sibling}}function Ai(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,v=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ai(u,f,a),zo(4,f);break;case 1:if(Ai(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){He(r,r.return,lt)}if(r=f,u=r.updateQueue,u!==null){var I=r.stateNode;try{var K=u.shared.hiddenCallbacks;if(K!==null)for(u.shared.hiddenCallbacks=null,u=0;u<K.length;u++)dg(K[u],I)}catch(lt){He(r,r.return,lt)}}T&&v&64&&b0(f),Fi(f,f.return);break;case 27:(a&2)!==0&&w0(f);case 5:f.tag!==5&&f.tag!==27||R0(f),Ai(u,f,a),T&&r===null&&v&4&&uh(f),Fi(f,f.return);break;case 6:R0(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||Mn||sd(Yo(I.ownerDocument),f.type,I),Ai(u,f,a),T&&r===null&&v&4&&uh(f),Fi(f,f.return);break;case 12:Ai(u,f,a);break;case 31:Ai(u,f,a),T&&v&4&&G0(u,f);break;case 13:Ai(u,f,a),T&&v&4&&V0(u,f);break;case 22:f.memoizedState===null&&Ai(u,f,a),Fi(f,f.return);break;case 30:Ai(u,f,a),Fi(f,f.return);break;case 7:Fi(f,f.return);default:Ai(u,f,a)}n=n.sibling}}function Mh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Mo(a))}function Eh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Mo(t))}function vi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Y0(t,n,a,r),n=n.sibling;else u&&O0(n)}function Y0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,r),f&2048&&zo(9,n);break;case 1:vi(t,n,a,r);break;case 3:vi(t,n,a,r),u&&xh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Mo(f)));break;case 12:if(f&2048){vi(t,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,T=v.id,I=v.onPostCommit;typeof I=="function"&&I(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(K){He(n,n.return,K)}}else vi(t,n,a,r);break;case 31:vi(t,n,a,r);break;case 13:vi(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&yu(T),v._visibility&2?vi(t,n,a,r):Bo(t,n)):(u&&T!==null&&T.memoizedState!==null&&yu(n),v._visibility&2?vi(t,n,a,r):(v._visibility|=2,_r(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Mh(T,n);break;case 24:vi(t,n,a,r),f&2048&&Eh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Gi(f.child,!0),Gi(n.child,!0))),vi(t,n,a,r);break;default:vi(t,n,a,r)}}function _r(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,T=a,I=r,K=v.flags;switch(v.tag){case 0:case 11:case 15:_r(f,v,T,I,u),zo(8,v);break;case 23:break;case 22:var lt=v.stateNode;v.memoizedState!==null?lt._visibility&2?_r(f,v,T,I,u):Bo(f,v):(lt._visibility|=2,_r(f,v,T,I,u)),u&&K&2048&&Mh(v.alternate,v);break;case 24:_r(f,v,T,I,u),u&&K&2048&&Eh(v.alternate,v);break;default:_r(f,v,T,I,u)}n=n.sibling}}function Bo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Bo(a,r),u&2048&&Mh(r.alternate,r);break;case 24:Bo(a,r),u&2048&&Eh(r.alternate,r);break;default:Bo(a,r)}n=n.sibling}}var ws=8192;function Ds(t,n,a){if(t.subtreeFlags&ws)for(t=t.child;t!==null;)W0(t,n,a),t=t.sibling}function W0(t,n,a){switch(t.tag){case 26:Ds(t,n,a),t.flags&ws&&(t.memoizedState!==null?qM(a,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&t_(a,t)));break;case 5:Ds(t,n,a),t.flags&ws&&(t=t.stateNode,(n&335544128)===n&&t_(a,t));break;case 3:case 4:var r=bi;bi=Yo(t.stateNode.containerInfo),Ds(t,n,a),bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=ws,ws=16777216,Ds(t,n,a),ws=r):Ds(t,n,a));break;case 30:if((t.flags&ws)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(r,u)}Ds(t,n,a);break;default:Ds(t,n,a)}}function j0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Fo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,K0(r,t)}j0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Z0(t),t=t.sibling}function Z0(t){switch(t.tag){case 0:case 11:case 15:Fo(t),t.flags&2048&&Ha(9,t,t.return);break;case 3:Fo(t);break;case 12:Fo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tu(t)):Fo(t);break;default:Fo(t)}}function Tu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];En=r,K0(r,t)}j0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ha(8,n,n.return),Tu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Tu(n));break;default:Tu(n)}t=t.sibling}}function K0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Ha(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Mo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,En=r;else t:for(a=t;En!==null;){r=En;var u=r.sibling,f=r.return;if(F0(r),r===a){En=null;break t}if(u!==null){u.return=f,En=u;break t}En=f}}}var HS={getCacheForType:function(t){var n=An(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(cn).controller.signal}},GS=typeof WeakMap=="function"?WeakMap:Map,Pe=0,We=null,Ee=null,Re=0,Fe=0,ai=null,Va=!1,xr=!1,Th=!1,da=0,on=0,Xa=0,Ns=0,bu=0,si=0,yr=0,Ho=null,jn=null,bh=!1,Au=0,Q0=0,Ru=1/0,Cu=null,ka=null,nn=0,Ri=null,Us=null,qi=0,Ah=0,Rh=null,J0=null,Sr=null,Mr=null,Er=null,Go=0,wu=null;function ri(){return(Pe&2)!==0&&Re!==0?Re&-Re:G.T!==null?Ih():Rt()}function $0(){if(si===0)if((Re&536870912)===0||xe){var t=ta;ta<<=1,(ta&3932160)===0&&(ta=262144),si=t}else si=536870912;return t=Rn.current,t!==null&&(t.flags|=32),si}function Tr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Lv(ia(t.memoizedProps,a))),Mr===null&&(Mr=[]),Mr.push(n.bind(null,r))}}function Zn(t,n,a){(t===We&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(br(t,0),qa(t,Re,si,!1)),ds(t,a),((Pe&2)===0||t!==We)&&(t===We&&((Pe&2)===0&&(Ns|=a),on===4&&qa(t,Re,si,!1)),Yi(t))}function tv(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ba(t,n),u=r?kS(t,n):wh(t,n,!0),f=r;do{if(u===0){xr&&!r&&qa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!VS(a)){u=wh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var T=t;u=Ho;var I=T.current.memoizedState.isDehydrated;if(I&&(br(T,v).flags|=256),v=wh(T,v,!1),v!==2&&v!==6){if(Th&&!I){T.errorRecoveryDisabledLanes|=f,Ns|=f,u=4;break t}f=jn,jn=u,f!==null&&(jn===null?jn=f:jn.push.apply(jn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){br(t,0),qa(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:qa(r,n,si,!Va);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Au+300-q(),10<u)){if(qa(r,n,si,!Va),hs(r,0,!0)!==0)break t;qi=n,r.timeoutHandle=jh(ev.bind(null,r,a,jn,Cu,bh,n,si,Ns,yr,Va,f,"Throttled",-0,0),u);break t}ev(r,a,jn,Cu,bh,n,si,Ns,yr,Va,f,null,-0,0)}}break}while(!0);Yi(t)}function ev(t,n,a,r,u,f,v,T,I,K,lt,yt,W,it){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Wt=(f&335544064)===f;if(yt=null,(Wt||Ot&8192||(Ot&16785408)===16785408)&&(yt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},ii=null,W0(n,f,yt),Wt&&(Ot=yt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=Zo.bind(Ot),Wt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?Au-q():(f&4194048)===f?Q0-q():0,Ot=YM(yt,Ot),Ot!==null)){qi=f,t.cancelPendingCommit=Ot(uv.bind(null,t,n,f,a,r,u,v,T,I,K,lt,yt,null,W,it)),qa(t,f,v,!K);return}uv(t,n,f,a,r,u,v,T,I,K,lt,yt)}function VS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ei(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qa(t,n,a,r){n=Al(t,n),n&=~bu,n&=~Ns,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Un(u),v=1<<f;r[f]=-1,u&=~v}a!==0&&w(t,a,n)}function Du(){return(Pe&6)===0?(Vo(0),!1):!0}function Ch(){if(Ee!==null){if(Fe===0)var t=Ee.return;else t=Ee,oa=xs=null,Pf(t),fr=null,bo=0,t=Ee;for(;t!==null;)T0(t.alternate,t),t=t.return;Ee=null}}function br(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,hM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,Ch(),We=t,Ee=a=sa(t.current,null),Re=n,Fe=0,ai=null,Va=!1,xr=ba(t,n),Th=!1,yr=si=bu=Ns=Xa=on=0,jn=Ho=null,bh=!1,da=Al(t,n),Bl(),a}function nv(t,n){de=null,G.H=uu,n===cr||n===Zl?(n=ug(),Fe=3):n===Ef?(n=ug(),Fe=4):Fe=n===Qf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Ee===null&&(on=1,cu(t,di(n,t.current)))}function iv(){var t=Rn.current;return t===null?!0:(Re&4194048)===Re?On===null:(Re&62914560)===Re||(Re&536870912)!==0?t===On:!1}function av(){var t=G.H;return G.H=uu,t===null?uu:t}function sv(){var t=G.A;return G.A=HS,t}function Nu(){on=4,Va||(Re&4194048)!==Re&&Rn.current!==null||(xr=!0),(Xa&134217727)===0&&(Ns&134217727)===0||We===null||qa(We,Re,si,!1)}function wh(t,n,a){var r=Pe;Pe|=2;var u=av(),f=sv();(We!==t||Re!==n)&&(Cu=null,br(t,n)),n=!1;var v=on;t:do try{if(Fe!==0&&Ee!==null){var T=Ee,I=ai;switch(Fe){case 8:Ch(),v=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var K=Fe;if(Fe=0,ai=null,Ar(t,T,I,K),a&&xr){v=0;break t}break;default:K=Fe,Fe=0,ai=null,Ar(t,T,I,K)}}XS(),v=on;break}catch(lt){nv(t,lt)}while(!0);return n&&t.shellSuspendCounter++,oa=xs=null,Pe=r,G.H=u,G.A=f,Ee===null&&(We=null,Re=0,Bl()),v}function XS(){for(;Ee!==null;)rv(Ee)}function kS(t,n){var a=Pe;Pe|=2;var r=av(),u=sv();We!==t||Re!==n?(Cu=null,Ru=q()+500,br(t,n)):xr=ba(t,n);t:do try{if(Fe!==0&&Ee!==null){n=Ee;var f=ai;e:switch(Fe){case 1:Fe=0,ai=null,Ar(t,n,f,1);break;case 2:case 9:if(og(f)){Fe=0,ai=null,ov(n);break}n=function(){Fe!==2&&Fe!==9||We!==t||(Fe=7),Yi(t)},f.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:og(f)?(Fe=0,ai=null,ov(n)):(Fe=0,ai=null,Ar(t,n,f,7));break;case 5:var v=null;switch(Ee.tag){case 26:v=Ee.memoizedState;case 5:case 27:var T=Ee;if(v?Jv(v):T.stateNode.complete){Fe=0,ai=null;var I=T.sibling;if(I!==null)Ee=I;else{var K=T.return;K!==null?(Ee=K,Uu(K)):Ee=null}break e}}Fe=0,ai=null,Ar(t,n,f,5);break;case 6:Fe=0,ai=null,Ar(t,n,f,6);break;case 8:Ch(),on=6;break t;default:throw Error(s(462))}}qS();break}catch(lt){nv(t,lt)}while(!0);return oa=xs=null,G.H=r,G.A=u,Pe=a,Ee!==null?0:(We=null,Re=0,Bl(),on)}function qS(){for(;Ee!==null&&!It();)rv(Ee)}function rv(t){var n=M0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Uu(t):Ee=n}function ov(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=m0(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=m0(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:Pf(n);var r=n;r===Sn&&(xe?(kl(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(kl(r),xe=!0));default:T0(a,n),n=Ee=Km(n,da),n=M0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Uu(t):Ee=n}function Ar(t,n,a,r){oa=xs=null,Pf(n),fr=null,bo=0;var u=n.return;try{if(US(t,u,n,a,Re)){on=1,cu(t,di(a,t.current)),Ee=null;return}}catch(f){if(u!==null)throw Ee=u,f;on=1,cu(t,di(a,t.current)),Ee=null;return}n.flags&32768?(xe||r===1?t=!0:xr||(Re&536870912)!==0?t=!1:(Va=t=!0,(r===2||r===9||r===3||r===6)&&(r=Rn.current,r!==null&&r.tag===13&&(r.flags|=16384))),lv(n,t)):Uu(n)}function Uu(t){var n=t;do{if((n.flags&32768)!==0){lv(n,Va);return}t=n.return;var a=PS(n.alternate,n,da);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);on===0&&(on=5)}function lv(t,n){do{var a=IS(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);on=6,Ee=null}function uv(t,n,a,r,u,f,v,T,I,K,lt,yt){t.cancelPendingCommit=null;do Lu();while(nn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Ee=We=null,Re=0),Us=n,Ri=t,qi=a,Rh=u,J0=r,YS(t,n,a,v,T,I,yt)}}function YS(t,n,a,r,u,f,v){var T=n.lanes|n.childLanes;if(Ah=T,T|=cf,Hc(t,a,T,r,u,f),Mr=null,(a&335544064)===a?(Er=yS(t),r=10262):(Er=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,JS(At,function(){return Lh(),null})):(t.callbackNode=null,t.callbackPriority=0),_u=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=G.T,G.T=null,u=mt.p,mt.p=2,f=Pe,Pe|=4;try{BS(t,n,a)}finally{Pe=f,mt.p=u,G.T=r}}nn=1,_u?Sr=_M(v,t.containerInfo,Er,Dh,Nh,jS,Uh,Lh,WS):(Dh(),Nh(),Uh())}function WS(t){if(nn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function jS(){nn===3&&(nn=0,q0(Us,Ri),nn=4)}function Dh(){if(nn===1){nn=0;var t=Ri,n=Us,a=qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=G.T,G.T=null;var u=mt.p;mt.p=2;var f=Pe;Pe|=4;try{Io=Su=!1,X0(n,t,a),a=qh;var v=Hm(t.containerInfo),T=a.focusedElem,I=a.selectionRange;if(v!==T&&T&&T.ownerDocument&&Fm(T.ownerDocument.documentElement,T)){if(I!==null&&sf(T)){var K=I.start,lt=I.end;if(lt===void 0&&(lt=K),"selectionStart"in T)T.selectionStart=K,T.selectionEnd=Math.min(lt,T.value.length);else{var yt=T.ownerDocument||document,W=yt&&yt.defaultView||window;if(W.getSelection){var it=W.getSelection(),Ot=T.textContent.length,Wt=Math.min(I.start,Ot),pe=I.end===void 0?Wt:Math.min(I.end,Ot);!it.extend&&Wt>pe&&(v=pe,pe=Wt,Wt=v);var Z=Bm(T,Wt),X=Bm(T,pe);if(Z&&X&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==X.node||it.focusOffset!==X.offset)){var nt=yt.createRange();nt.setStart(Z.node,Z.offset),it.removeAllRanges(),Wt>pe?(it.addRange(nt),it.extend(X.node,X.offset)):(nt.setEnd(X.node,X.offset),it.addRange(nt))}}}}for(yt=[],it=T;it=it.parentNode;)it.nodeType===1&&yt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<yt.length;T++){var _t=yt[T];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Or=!!kh,qh=kh=null}finally{Pe=f,mt.p=u,G.T=r}}t.current=n,nn=2}}function Nh(){if(nn===2){nn=0;var t=Ri,n=Us,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=G.T,G.T=null;var r=mt.p;mt.p=2;var u=Pe;Pe|=4;try{I0(t,n.alternate,n)}finally{Pe=u,mt.p=r,G.T=a}}nn=3}}function Uh(){if(nn===4||nn===3){nn=0;var t=Sr;Sr=null,he();var n=Ri,a=Us,r=qi,u=J0,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?nn=5:(nn=0,Us=Ri=null,cv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ka=null),tt(r),a=a.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=G.T,f=mt.p,mt.p=2,G.T=null;try{for(var v=n.onRecoverableError,T=0;T<u.length;T++){var I=u[T];v(I.value,{componentStack:I.stack})}}finally{G.T=a,mt.p=f}}if(u=Mr,v=Er,Er=null,u!==null&&(Mr=null,v===null&&(v=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(v),a!==void 0&&t.finished.finally(a);(qi&3)!==0&&Lu(),Yi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===wu?Go++:(Go=0,wu=n):(Go=0,wu=null),Vo(0)}}function cv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Mo(n)))}function Lu(){return Sr!==null&&(Sr.skipTransition(),Sr=null),Dh(),Nh(),Uh(),Lh()}function Lh(){if(nn!==5)return!1;var t=Ri,n=Ah;Ah=0;var a=tt(qi),r=G.T,u=mt.p;try{mt.p=32>a?32:a,G.T=null,a=Rh,Rh=null;var f=Ri,v=qi;if(nn=0,Us=Ri=null,qi=0,(Pe&6)!==0)throw Error(s(331));var T=Pe;if(Pe|=4,Z0(f.current),Y0(f,f.current,v,a),Pe=T,Vo(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{mt.p=u,G.T=r,cv(t,n)}}function fv(t,n,a){n=di(a,n),n=Kf(t.stateNode,n,2),t=Pa(t,n,2),t!==null&&(ds(t,2),Yi(t))}function He(t,n,a){if(t.tag===3)fv(t,t,a);else for(;n!==null;){if(n.tag===3){fv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=di(a,t),a=o0(2),r=Pa(n,a,2),r!==null&&(l0(a,r,n,t),ds(r,2),Yi(r));break}}n=n.return}}function Oh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new GS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Th=!0,u.add(a),t=ZS.bind(null,t,n,a),n.then(t,t))}function ZS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Re&a)===a&&((on===4||on===3&&(Re&62914560)===Re&&300>q()-Au)&&(Pe&2)===0?br(t,0):bu|=a,yr===Re&&(yr=0)),Yi(t)}function hv(t,n){n===0&&(n=Rl()),t=gs(t,n),t!==null&&(ds(t,n),Yi(t))}function KS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),hv(t,a)}function QS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),hv(t,a)}function JS(t,n){return re(t,n)}var Rr=null,Cr=null,zh=!1,Ou=!1,Ph=!1,Ya=0;function Yi(t){t!==Cr&&t.next===null&&(Cr===null?Rr=Cr=t:Cr=Cr.next=t),Ou=!0,zh||(zh=!0,tM())}function Vo(t,n){if(!Ph&&Ou){Ph=!0;do for(var a=!1,r=Rr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var v=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-Un(42|t)+1)-1,f&=u&~(v&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,gv(r,f))}else f=Re,f=hs(r,r===We?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||ba(r,f)||(a=!0,gv(r,f));r=r.next}while(a);Ph=!1}}function $S(){dv()}function dv(){Ou=zh=!1;var t=0;Ya!==0&&fM()&&(t=Ya);for(var n=q(),a=null,r=Rr;r!==null;){var u=r.next,f=pv(r,n);f===0?(r.next=null,a===null?Rr=u:a.next=u,u===null&&(Cr=a)):(a=r,(t!==0||(f&3)!==0)&&(Ou=!0)),r=u}nn!==0&&nn!==5||Vo(t),Ya!==0&&(Ya=0)}function pv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-Un(f),T=1<<v,I=u[v];I===-1?((T&a)===0||(T&r)!==0)&&(u[v]=Fc(T,n)):I<=n&&(t.expiredLanes|=T),f&=~T}if(n=We,a=Re,a=hs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ba(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Qt(r),tt(a)){case 2:case 8:a=kt;break;case 32:a=At;break;case 268435456:a=jt;break;default:a=At}return r=mv.bind(null,t),a=re(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function mv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Lu()&&t.callbackNode!==a)return null;var r=Re;return r=hs(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(tv(t,r,n),pv(t,q()),t.callbackNode!=null&&t.callbackNode===a?mv.bind(null,t):null)}function gv(t,n){if(Lu())return null;tv(t,n,!0)}function tM(){dM(function(){(Pe&6)!==0?re(Lt,$S):dv()})}function Ih(){if(Ya===0){var t=Ms;t===0&&(t=cs,cs<<=1,(cs&261888)===0&&(cs=256)),Ya=t}return Ya}function vv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dl(t)}function eM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=vv((u[Yt]||null).action),v=r.submitter;v&&(n=(n=v[Yt]||null)?vv(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var T=new Ol("action","action",null,r,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ya!==0){var I=new FormData(u,v);qf(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(T.preventDefault(),I=new FormData(u,v),qf(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var Bh=0;Bh<uf.length;Bh++){var Fh=uf[Bh],nM=Fh.toLowerCase(),iM=Fh[0].toUpperCase()+Fh.slice(1);Ei(nM,"on"+iM)}Ei(Xm,"onAnimationEnd"),Ei(km,"onAnimationIteration"),Ei(qm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(hS,"onTransitionRun"),Ei(dS,"onTransitionStart"),Ei(pS,"onTransitionCancel"),Ei(Ym,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xo));function _v(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var T=r[v],I=T.instance,K=T.currentTarget;if(T=T.listener,I!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=K;try{f(u)}catch(lt){Il(lt)}u.currentTarget=null,f=I}else for(v=0;v<r.length;v++){if(T=r[v],I=T.instance,K=T.currentTarget,T=T.listener,I!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=K;try{f(u)}catch(lt){Il(lt)}u.currentTarget=null,f=I}}}}function Te(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var r=t+"__bubble";a.has(r)||(xv(n,t,2,!1),a.add(r))}function Hh(t,n,a){var r=0;n&&(r|=4),xv(a,t,r,n)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Gh(t){if(!t[zu]){t[zu]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(aM.has(a)||Hh(a,!1,t),Hh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[zu]||(n[zu]=!0,Hh("selectionchange",!1,n))}}function xv(t,n,a,r){switch(l_(n)){case 2:var u=KM;break;case 8:u=QM;break;default:u=od}a=u.bind(null,n,a,t),u=void 0,!jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Vh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var T=r.stateNode.containerInfo;if(T===u)break;if(v===4)for(v=r.return;v!==null;){var I=v.tag;if((I===3||I===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;T!==null;){if(v=ze(T),v===null)return;if(I=v.tag,I===5||I===6||I===26||I===27){r=f=v;continue t}T=T.parentNode}}r=r.return}xm(function(){var K=f,lt=Yc(a),yt=[];t:{var W=Wm.get(t);if(W!==void 0){var it=Ol,Ot=t;switch(t){case"keypress":if(Ul(a)===0)break t;case"keydown":case"keyup":it=Vy;break;case"focusin":Ot="focus",it=Jc;break;case"focusout":Ot="blur",it=Jc;break;case"beforeblur":case"afterblur":it=Jc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Dy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Wy;break;case Xm:case km:case qm:it=Ly;break;case Ym:it=Zy;break;case"scroll":case"scrollend":it=Cy;break;case"wheel":it=Qy;break;case"copy":case"cut":case"paste":it=zy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Tm;break;case"submit":it=qy;break;case"toggle":case"beforetoggle":it=$y}var Wt=(n&4)!==0,pe=!Wt&&(t==="scroll"||t==="scrollend"),Z=Wt?W!==null?W+"Capture":null:W;Wt=[];for(var X=K,nt;X!==null;){var _t=X;if(nt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||nt===null||Z===null||(_t=co(X,Z),_t!=null&&Wt.push(ko(X,_t,nt))),pe)break;X=X.return}0<Wt.length&&(W=new it(W,Ot,null,a,lt),yt.push({event:W,listeners:Wt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==qc&&(Ot=a.relatedTarget||a.fromElement)&&(ze(Ot)||Ot[se]))break t;(W||it)&&(Ot=lt.window===lt?lt:(it=lt.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=K,it=it?ze(it):null,it!==null&&(pe=c(it),Wt=it.tag,it!==pe||Wt!==5&&Wt!==27&&Wt!==6)&&(it=null)):(W=null,it=K),W!==it&&(Wt=Mm,_t="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=Tm,_t="onPointerLeave",Z="onPointerEnter",X="pointer"),pe=W==null?Ot:gn(W),nt=it==null?Ot:gn(it),Ot=new Wt(_t,X+"leave",W,a,lt),Ot.target=pe,Ot.relatedTarget=nt,_t=null,ze(lt)===K&&(Wt=new Wt(Z,X+"enter",it,a,lt),Wt.target=nt,Wt.relatedTarget=pe,_t=Wt),pe=_t,Wt=W&&it?B(W,it,sM):null,W!==null&&yv(yt,Ot,W,Wt,!1),it!==null&&pe!==null&&yv(yt,pe,it,Wt,!0)))}t:{if(W=K?gn(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Xt=Um;else if(Dm(W))if(Lm)Xt=uS;else{Xt=oS;var Ce=rS}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&kc(K.elementType)&&(Xt=Um):Xt=lS;if(Xt&&(Xt=Xt(t,K))){Nm(yt,Xt,a,lt);break t}Ce&&Ce(t,W,K)}switch(Ce=K?gn(K):window,t){case"focusin":(Dm(Ce)||Ce.contentEditable==="true")&&(nr=Ce,rf=K,xo=null);break;case"focusout":xo=rf=nr=null;break;case"mousedown":of=!0;break;case"contextmenu":case"mouseup":case"dragend":of=!1,Gm(yt,a,lt);break;case"selectionchange":if(fS)break;case"keydown":case"keyup":Gm(yt,a,lt)}var ee;if(tf)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else er?Cm(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(bm&&a.locale!=="ko"&&(er||le!=="onCompositionStart"?le==="onCompositionEnd"&&er&&(ee=ym()):(Ra=lt,Zc="value"in Ra?Ra.value:Ra.textContent,er=!0)),Ce=Pu(K,le),0<Ce.length&&(le=new Em(le,t,null,a,lt),yt.push({event:le,listeners:Ce}),ee?le.data=ee:(ee=wm(a),ee!==null&&(le.data=ee)))),(ee=eS?nS(t,a):iS(t,a))&&(le=Pu(K,"onBeforeInput"),0<le.length&&(Ce=new Em("onBeforeInput","beforeinput",null,a,lt),yt.push({event:Ce,listeners:le}),Ce.data=ee)),eM(yt,t,K,a,lt)}_v(yt,n)})}function ko(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Pu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=co(t,a),u!=null&&r.unshift(ko(t,u,f)),u=co(t,n),u!=null&&r.push(ko(t,u,f))),t.tag===3)return r;t=t.return}return[]}function sM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function yv(t,n,a,r,u){for(var f=n._reactName,v=[];a!==null&&a!==r;){var T=a,I=T.alternate,K=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||K===null||(I=K,u?(K=co(a,f),K!=null&&v.unshift(ko(a,K,I))):u||(K=co(a,f),K!=null&&v.push(ko(a,K,I)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var rM=/\r\n?/g,oM=/\u0000|\uFFFD/g;function Sv(t){return(typeof t=="string"?t:""+t).replace(rM,`
`).replace(oM,"")}function Mv(t,n){return n=Sv(n),Sv(t)===n}function Ge(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Js(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Js(t,""+r);else return;break;case"className":wl(t,"class",r);break;case"tabIndex":wl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":wl(t,a,r);break;case"style":vm(t,r,f);return;case"data":if(n!=="object"){wl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Dl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Dl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Dl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Cl(t,"popover",r);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Cl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ay.get(a)||a,Cl(t,a,r);else return}Ue=!0}function Xh(t,n,a,r,u,f){switch(a){case"style":vm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Js(t,r);else if(typeof r=="number"||typeof r=="bigint")Js(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Yt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Cl(t,a,r)}return}Ue=!0}function Dn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,v,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var T=f=v=u=null,I=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":u=lt;break;case"type":v=lt;break;case"checked":I=lt;break;case"defaultChecked":K=lt;break;case"value":f=lt;break;case"defaultValue":T=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,lt,a,null)}}dm(t,f,T,I,K,v,u,!1);return;case"select":Te("invalid",t),r=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":v=T;break;case"multiple":r=T;default:Ge(t,n,u,T,a,null)}n=f,a=v,t.multiple=!!r,n!=null?Qs(t,!!r,n,!1):a!=null&&Qs(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(T=a[v],T!=null))switch(v){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ge(t,n,v,T,a,null)}mm(t,r,u,f);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ge(t,n,I,r,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<Xo.length;r++)Te(Xo[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,K,r,a,null)}return;default:if(kc(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Xh(t,n,lt,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Ge(t,n,T,r,a,null))}var lM={};function uM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,T=null,I=null,K=null,lt=null;for(it in a){var yt=a[it];if(a.hasOwnProperty(it)&&yt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":I=yt;default:r.hasOwnProperty(it)||Ge(t,n,it,null,r,yt)}}for(var W in r){var it=r[W];if(yt=a[W],r.hasOwnProperty(W)&&(it!=null||yt!=null))switch(W){case"type":it!==yt&&(Ue=!0),f=it;break;case"name":it!==yt&&(Ue=!0),u=it;break;case"checked":it!==yt&&(Ue=!0),K=it;break;case"defaultChecked":it!==yt&&(Ue=!0),lt=it;break;case"value":it!==yt&&(Ue=!0),v=it;break;case"defaultValue":it!==yt&&(Ue=!0),T=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==yt&&Ge(t,n,W,it,r,yt)}}Vc(t,v,T,I,K,lt,f,u);return;case"select":it=v=T=W=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":it=I;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,I)}for(u in r)if(f=r[u],I=a[u],r.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":f!==I&&(Ue=!0),W=f;break;case"defaultValue":f!==I&&(Ue=!0),T=f;break;case"multiple":f!==I&&(Ue=!0),v=f;default:f!==I&&Ge(t,n,u,f,r,I)}n=T,a=v,r=it,W!=null?Qs(t,!!a,W,!1):!!r!=!!a&&(n!=null?Qs(t,!!a,n,!0):Qs(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ge(t,n,T,null,r,u)}for(v in r)if(u=r[v],f=a[v],r.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Ue=!0),W=u;break;case"defaultValue":u!==f&&(Ue=!0),it=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ge(t,n,v,u,r,f)}pm(t,W,it);return;case"option":for(var Ot in a)W=a[Ot],a.hasOwnProperty(Ot)&&W!=null&&!r.hasOwnProperty(Ot)&&(Ot==="selected"?t.selected=!1:Ge(t,n,Ot,null,r,W));for(I in r)W=r[I],it=a[I],r.hasOwnProperty(I)&&W!==it&&(W!=null||it!=null)&&(I==="selected"?(W!==it&&(Ue=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):Ge(t,n,I,W,r,it));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)W=a[Wt],a.hasOwnProperty(Wt)&&W!=null&&!r.hasOwnProperty(Wt)&&Ge(t,n,Wt,null,r,W);for(K in r)if(W=r[K],it=a[K],r.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Ge(t,n,K,W,r,it)}return;default:if(kc(n)){for(var pe in a)W=a[pe],a.hasOwnProperty(pe)&&W!==void 0&&!r.hasOwnProperty(pe)&&Xh(t,n,pe,void 0,r,W);for(lt in r)W=r[lt],it=a[lt],!r.hasOwnProperty(lt)||W===it||W===void 0&&it===void 0||Xh(t,n,lt,W,r,it);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&Ge(t,n,Z,null,r,W);for(yt in r)W=r[yt],it=a[yt],!r.hasOwnProperty(yt)||W===it||W==null&&it==null||Ge(t,n,yt,W,r,it)}function Ev(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,v=u.initiatorType,T=u.duration;if(f&&T&&Ev(v)){for(v=0,T=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],K=I.startTime;if(K>T)break;var lt=I.transferSize,yt=I.initiatorType;lt&&Ev(yt)&&(I=I.responseEnd,v+=lt*(I<T?1:(T-K)/(I-K)))}if(--r,n+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kh=null,qh=null;function qo(t){return t.nodeType===9?t:t.ownerDocument}function Tv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function bv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Av(t,n,a,r){return a=qo(a).createElement(t),a[Ut]=r,a[Yt]=n,Dn(a,t,n),Ne(a),a}function Yh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wh=null;function fM(){var t=window.event;return t&&t.type==="popstate"?t===Wh?!1:(Wh=t,!0):(Wh=null,!1)}var jh=typeof setTimeout=="function"?setTimeout:void 0,hM=typeof clearTimeout=="function"?clearTimeout:void 0,Rv=typeof Promise=="function"?Promise:void 0,Cv=typeof requestAnimationFrame=="function"?requestAnimationFrame:jh,dM=typeof queueMicrotask=="function"?queueMicrotask:typeof Rv<"u"?function(t){return Rv.resolve(null).then(t).catch(pM)}:jh;function pM(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function wv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),zr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")nd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,nd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,T=f.nodeName;f[Oe]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&nd(t.ownerDocument.body);a=u}while(a);zr(n)}function Dv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Nv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Uv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function mM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Zh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return mM(n,a,t)}function gM(t){return t.documentElement.clientHeight}function vM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function _M(t,n,a,r,u,f,v,T,I){var K=n.nodeType===9?n:n.ownerDocument;try{var lt=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,Ot=K.fonts.status;r();var Wt=[];if(Ot==="loaded"&&(gM(K),K.fonts.status==="loading"&&Wt.push(K.fonts.ready)),Ot=Wt.length,t!==null)for(var pe=t.suspenseyImages,Z=0,X=0;X<pe.length;X++){var nt=pe[X];if(!nt.complete){var _t=nt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<W.innerHeight&&_t.left<W.innerWidth){if(Z+=$v(nt),Z>Fu){Wt.length=Ot;break}nt=new Promise(vM.bind(nt)),Wt.push(nt)}}}if(0<Wt.length)return W=Promise.race([Promise.all(Wt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(it?Promise.allSettled([it.finished,W]):W).then(f,f);if(u(),it)return it.finished.then(f,f);f()},types:a});K.__reactViewTransition=lt;var yt=[];return lt.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var Ot=W[it],Wt=Ot.effect,pe=Wt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){yt.push(Ot),Ot=Wt.getKeyframes();for(var Z=pe=void 0,X=!0,nt=0;nt<Ot.length;nt++){var _t=Ot[nt],Xt=_t.width;if(pe===void 0)pe=Xt;else if(pe!==Xt){X=!1;break}if(Xt=_t.height,Z===void 0)Z=Xt;else if(Z!==Xt){X=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}X&&pe!==void 0&&Z!==void 0&&(Wt.setKeyframes(Ot),X=getComputedStyle(Wt.target,Wt.pseudoElement),X.width!==pe||X.height!==Z)&&(X=Ot[0],X.width=pe,X.height=Z,X=Ot[Ot.length-1],X.width=pe,X.height=Z,Wt.setKeyframes(Ot))}}v()},function(W){K.__reactViewTransition===lt&&(K.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&I(W)}finally{r(),u(),v()}}),lt.finished.finally(function(){for(var W=0;W<yt.length;W++)yt[W].cancel();K.__reactViewTransition===lt&&(K.__reactViewTransition=null),T()}),lt}catch{return r(),u(),v(),null}}function Ls(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ls.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ls.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Ls.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Lv(t){return{name:t,group:new Ls("group",t),imagePair:new Ls("image-pair",t),old:new Ls("old",t),new:new Ls("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(zv(f,t,n,a)===-1){var v=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(I){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(u=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=wr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),g(this._fragmentFiber.child,!1,xM,t,T,r)}this._eventListeners=f}};function xM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}oi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=zv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=wr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,yM,t,a,u),r.splice(n,1),f!==null&&f()}};function yM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function wr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ov(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function zv(t,n,a,r){if(t.length===0)return-1;r=Ov(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Ov(f.optionsOrUseCapture)===r)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,wr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,wr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Pv,t,void 0,void 0)};function Pv(t,n){return t.tag===6?!1:(t=M(t),UM(t,n))}oi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Kh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Pv(n[a],t);a--);};function Kh(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=qo(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,SM,t,void 0,void 0))};function SM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,MM,t,void 0,void 0)};function MM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,EM,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function EM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ci=[],Qh=!1;function TM(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Qh||(Qh=!0,LM(function(){Qh=!1;var r=Ci;Ci=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,bM,t,void 0,void 0),t};function bM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Kh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),I=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||I||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||AM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function AM(t,n,a,r,u){var f=ze(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=B(a,f,H),n===null?n=!1:(g(n,!0,N,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=B(r,f,H),n===null?n=!1:(g(n,!0,D,f,r),f=y,U=y=null,n=f!==null)),n):!1}function Iv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Kh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Iv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Iv(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function RM(t,n){return t=M(t),Bv(t,n),!1}function Bv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Fv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,wr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,T=0;T<Ci.length;T++){var I=Ci[T];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(Ci[v++]=I)}Ci.length=v,f.observe(t)}),Bv(t,n))}function CM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,wr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?TM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Jh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Jh(a),ie(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function wM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Oe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function DM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=_i(t.nextSibling),t===null))return null;return t}function Hv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function $h(t){return t.data==="$?"||t.data==="$~"}function td(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function NM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ed=null;function Gv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return _i(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Vv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function UM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function LM(t){Cv(function(){Cv(function(n){return t(n)})})}function Xv(t,n,a){switch(n=qo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function kv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,lM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),ie(t)}function nd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ie(t)}var xi=new Map,qv=new Set;function Yo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var pa=mt.d;mt.d={f:OM,r:zM,D:PM,C:IM,L:BM,m:FM,X:GM,S:HM,M:VM};function OM(){var t=pa.f(),n=Du();return t||n}function zM(t){var n=_e(t);n!==null&&n.tag===5&&n.type==="form"?Wg(n):pa.r(t)}var Dr=typeof document>"u"?null:document;function Yv(t,n,a){var r=Dr;if(r&&typeof n=="string"&&n){var u=fi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),qv.has(u)||(qv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Dn(n,"link",t),Ne(n),r.head.appendChild(n)))}}function PM(t){pa.D(t),Yv("dns-prefetch",t,null)}function IM(t,n){pa.C(t,n),Yv("preconnect",t,n)}function BM(t,n,a){pa.L(t,n,a);var r=Dr;if(r&&t&&n){var u='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fi(a.imageSizes)+'"]')):u+='[href="'+fi(t)+'"]';var f=u;switch(n){case"style":f=Nr(t);break;case"script":f=Ur(t)}if(!(xi.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),xi.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(Wo(f))||n==="script"&&r.querySelector(jo(f))))){var v=r.createElement("link");Dn(v,"link",t),n==="style"&&(v[De]=!0,v.onload=v.onerror=function(){Aa(v)}),Ne(v),r.head.appendChild(v)}}}function FM(t,n){pa.m(t,n);var a=Dr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fi(r)+'"][href="'+fi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Ur(t)}if(!xi.has(f)&&(t=O({rel:"modulepreload",href:t},n),xi.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(jo(f)))return}r=a.createElement("link"),Dn(r,"link",t),Ne(r),a.head.appendChild(r)}}}function HM(t,n,a){pa.S(t,n,a);var r=Dr;if(r&&t){var u=$n(r).hoistableStyles,f=Nr(t);n=n||"default";var v=u.get(f);if(!v){var T={loading:0,preload:null};if(v=r.querySelector(Wo(f)))T.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=xi.get(f))&&id(t,a);var I=v=r.createElement("link");Ne(I),Dn(I,"link",t),I._p=new Promise(function(K,lt){I.onload=K,I.onerror=lt}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Iu(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:T},u.set(f,v)}}}function GM(t,n){pa.X(t,n);var a=Dr;if(a&&t){var r=$n(a).hoistableScripts,u=Ur(t),f=r.get(u);f||(f=a.querySelector(jo(u)),f||(t=O({src:t,async:!0},n),(n=xi.get(u))&&ad(t,n),f=a.createElement("script"),Ne(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function VM(t,n){pa.M(t,n);var a=Dr;if(a&&t){var r=$n(a).hoistableScripts,u=Ur(t),f=r.get(u);f||(f=a.querySelector(jo(u)),f||(t=O({src:t,async:!0,type:"module"},n),(n=xi.get(u))&&ad(t,n),f=a.createElement("script"),Ne(f),Dn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Wv(t,n,a,r){var u=(u=Ye.current)?Yo(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Nr(a.href),n=$n(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Nr(a.href);var f=$n(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(Wo(t)))?f._p||(v.instance=f,v.state.loading=5):(f=xi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xi.set(t,f)),XM(u,t,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ur(a),n=$n(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Nr(t){return'href="'+fi(t)+'"'}function Wo(t){return'link[rel="stylesheet"]['+t+"]"}function jv(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function XM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[De]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[De]=!0,n.onload=n.onerror=Aa.bind(null,n),Dn(n,"link",a),Ne(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ur(t){return'[src="'+fi(t)+'"]'}function jo(t){return"script[async]"+t}function Zv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+fi(a.href)+'"]');if(r)return n.instance=r,Ne(r),r;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Dn(r,"style",u),Iu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Nr(a.href);var f=t.querySelector(Wo(u));if(f)return n.state.loading|=4,n.instance=f,Ne(f),f;r=jv(a),(u=xi.get(u))&&id(r,u),f=(t.ownerDocument||t).createElement("link"),Ne(f);var v=f;return v._p=new Promise(function(T,I){v.onload=T,v.onerror=I}),Dn(f,"link",r),n.state.loading|=4,Iu(f,a.precedence,t),n.instance=f;case"script":return f=Ur(a.src),(u=t.querySelector(jo(f)))?(n.instance=u,Ne(u),u):(r=a,(u=xi.get(f))&&(r=O({},a),ad(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ne(u),Dn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Iu(r,a.precedence,t));return n.instance}function Iu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,v=0;v<r.length;v++){var T=r[v];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function Kv(t,n,a){if(Bu===null){var r=new Map,u=Bu=new Map;u.set(a,r)}else u=Bu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Oe]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var T=r.get(v);T?T.push(f):r.set(v,[f])}}return r}function sd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function kM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Qv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Jv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function $v(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function t_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=$v(n),t.suspenseyImages.push(n)),t=WM.bind(t),n.decode().then(t,t))}function qM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Nr(r.href),f=n.querySelector(Wo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Zo.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ne(f);return}f=n.ownerDocument||n,r=jv(r),(u=xi.get(u))&&id(r,u),f=f.createElement("link"),Ne(f);var v=f;v._p=new Promise(function(T,I){v.onload=T,v.onerror=I}),Dn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Zo.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fu=0;function YM(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*cM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function e_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Zo(){this.count--,e_(this)}function WM(){this.imgCount--,e_(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(jM,t),Hu=null,Zo.call(t))}function jM(t,n){if(!(n.state.loading&4)){var a=Hu.get(t);if(a)var r=a.get(null);else{a=new Map,Hu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,u),a.set(v,u),this.count++,r=Zo.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Lr={$$typeof:ct,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function ZM(t,n,a,r,u,f,v,T,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uo(0),this.hiddenUpdates=uo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function n_(t,n,a,r,u,f,v,T,I,K,lt,yt){return t=new ZM(t,n,a,v,I,K,lt,yt,T),n=1,f===!0&&(n|=24),f=qn(3,null,null,n),t.current=f,f.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Tf(f),t}function i_(t){return t?(t=sr,t):sr}function a_(t,n,a,r,u,f){u=i_(u),r.context===null?r.context=u:r.pendingContext=u,r=za(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Pa(t,r,n),a!==null&&(Zn(a,t,n),Ao(a,t,n))}function s_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function rd(t,n){s_(t,n),(t=t.alternate)&&s_(t,n)}function r_(t){if(t.tag===13||t.tag===31){var n=gs(t,67108864);n!==null&&Zn(n,t,67108864),rd(t,67108864)}}function o_(t){if(t.tag===13||t.tag===31){var n=ri();n=ht(n);var a=gs(t,n);a!==null&&Zn(a,t,n),rd(t,n)}}var Or=!0;function KM(t,n,a,r){var u=G.T;G.T=null;var f=mt.p;try{mt.p=2,od(t,n,a,r)}finally{mt.p=f,G.T=u}}function QM(t,n,a,r){var u=G.T;G.T=null;var f=mt.p;try{mt.p=8,od(t,n,a,r)}finally{mt.p=f,G.T=u}}function od(t,n,a,r){if(Or){var u=ld(r);if(u===null)Vh(t,n,r,Vu,a),u_(t,r);else if($M(u,t,n,a,r))r.stopPropagation();else if(u_(t,r),n&4&&-1<JM.indexOf(t)){for(;u!==null;){var f=_e(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=ci(f.pendingLanes);if(v!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var I=1<<31-Un(v);T.entanglements[1]|=I,v&=~I}Yi(f),(Pe&6)===0&&(Ru=q()+500,Vo(0))}}break;case 31:case 13:T=gs(f,2),T!==null&&Zn(T,f,2),Du(),rd(f,2)}if(f=ld(r),f===null&&Vh(t,n,r,Vu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Vh(t,n,r,null,a)}}function ld(t){return t=Yc(t),ud(t)}var Vu=null;function ud(t){if(Vu=null,t=ze(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function l_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Lt:return 2;case kt:return 8;case At:case Mt:return 32;case jt:return 268435456;default:return 32}default:return 32}}var cd=!1,ja=null,Za=null,Ka=null,Ko=new Map,Qo=new Map,Qa=[],JM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function u_(t,n){switch(t){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Ka=null;break;case"pointerover":case"pointerout":Ko.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qo.delete(n.pointerId)}}function Jo(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=_e(n),n!==null&&r_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function $M(t,n,a,r,u){switch(n){case"focusin":return ja=Jo(ja,t,n,a,r,u),!0;case"dragenter":return Za=Jo(Za,t,n,a,r,u),!0;case"mouseover":return Ka=Jo(Ka,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Ko.set(f,Jo(Ko.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Qo.set(f,Jo(Qo.get(f)||null,t,n,a,r,u)),!0}return!1}function c_(t){var n=ze(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){o_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){o_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ld(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);qc=r,a.target.dispatchEvent(r),qc=null}else return n=_e(a),n!==null&&r_(n),t.blockedOn=a,!1;n.shift()}return!0}function f_(t,n,a){Xu(t)&&a.delete(n)}function tE(){cd=!1,ja!==null&&Xu(ja)&&(ja=null),Za!==null&&Xu(Za)&&(Za=null),Ka!==null&&Xu(Ka)&&(Ka=null),Ko.forEach(f_),Qo.forEach(f_)}function ku(t,n){t.blockedOn===n&&(t.blockedOn=null,cd||(cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,tE)))}var qu=null;function h_(t){qu!==t&&(qu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){qu===t&&(qu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(ud(r||a)===null)continue;break}var f=_e(a);f!==null&&(t.splice(n,3),n-=3,qf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function zr(t){function n(I){return ku(I,t)}ja!==null&&ku(ja,t),Za!==null&&ku(Za,t),Ka!==null&&ku(Ka,t),Ko.forEach(n),Qo.forEach(n);for(var a=0;a<Qa.length;a++){var r=Qa[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Qa.length&&(a=Qa[0],a.blockedOn===null);)c_(a),a.blockedOn===null&&Qa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],v=u[Yt]||null;if(typeof f=="function")v||h_(a);else if(v){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Yt]||null)T=v.formAction;else if(ud(u)!==null)continue}else T=v.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),h_(a)}}}function d_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function fd(t){this._internalRoot=t}Yu.prototype.render=fd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ri();a_(a,r,t,n,null,null)},Yu.prototype.unmount=fd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;a_(t.current,2,null,t,null,null),Du(),n[se]=null}};function Yu(t){this._internalRoot=t}Yu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Rt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Qa.length&&n!==0&&n<Qa[a].priority;a++);Qa.splice(a,0,t),a===0&&c_(t)}};var p_=e.version;if(p_!=="19.3.1")throw Error(s(527,p_,"19.3.1"));mt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var eE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:G,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{Ae=Wu.inject(eE),en=Wu}catch{}}return tl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=i0,f=a0,v=s0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=n_(t,1,!1,null,null,a,r,null,u,f,v,d_),t[se]=n.current,Gh(t),new fd(n)},tl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=i0,v=a0,T=s0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=n_(t,1,!0,n,a??null,r,u,I,f,v,T,d_),n.context=i_(null),a=n.current,r=ri(),r=ht(r),u=za(r),u.callback=null,Pa(a,u,r),a=r,n.current.lanes=a,ds(n,a),Yi(n),t[se]=n.current,Gh(t),new Yu(n)},tl.version="19.3.1",tl}var T_;function dE(){if(T_)return pd.exports;T_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=hE(),pd.exports}var pE=dE();const Wp="180",mE=0,b_=1,gE=2,zx=1,Px=2,ya=3,ls=0,Qn=1,Sa=2,rs=0,Jr=1,A_=2,R_=3,C_=4,vE=5,Vs=100,_E=101,xE=102,yE=103,SE=104,ME=200,EE=201,TE=202,bE=203,tp=204,ep=205,AE=206,RE=207,CE=208,wE=209,DE=210,NE=211,UE=212,LE=213,OE=214,np=0,ip=1,ap=2,to=3,sp=4,rp=5,op=6,lp=7,Ix=0,zE=1,PE=2,os=0,IE=1,BE=2,FE=3,Bx=4,HE=5,GE=6,VE=7,Fx=300,eo=301,no=302,up=303,cp=304,Oc=306,fp=1e3,ks=1001,hp=1002,Oi=1003,XE=1004,ju=1005,Zi=1006,_d=1007,qs=1008,Qi=1009,Hx=1010,Gx=1011,pl=1012,jp=1013,Ys=1014,Ma=1015,yl=1016,Zp=1017,Kp=1018,ml=1020,Vx=35902,Xx=35899,kx=1021,qx=1022,Li=1023,gl=1026,vl=1027,Yx=1028,Qp=1029,Wx=1030,Jp=1031,$p=1033,Mc=33776,Ec=33777,Tc=33778,bc=33779,dp=35840,pp=35841,mp=35842,gp=35843,vp=36196,_p=37492,xp=37496,yp=37808,Sp=37809,Mp=37810,Ep=37811,Tp=37812,bp=37813,Ap=37814,Rp=37815,Cp=37816,wp=37817,Dp=37818,Np=37819,Up=37820,Lp=37821,Op=36492,zp=36494,Pp=36495,Ip=36283,Bp=36284,Fp=36285,Hp=36286,kE=3200,qE=3201,jx=0,YE=1,ss="",Si="srgb",io="srgb-linear",Rc="linear",ke="srgb",Pr=7680,w_=519,WE=512,jE=513,ZE=514,Zx=515,KE=516,QE=517,JE=518,$E=519,D_=35044,N_="300 es",Ki=2e3,Cc=2001;class so{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let U_=1234567;const ul=Math.PI/180,_l=180/Math.PI;function ro(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(zn[o&255]+zn[o>>8&255]+zn[o>>16&255]+zn[o>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[i&63|128]+zn[i>>8&255]+"-"+zn[i>>16&255]+zn[i>>24&255]+zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]).toLowerCase()}function Se(o,e,i){return Math.max(e,Math.min(i,o))}function tm(o,e){return(o%e+e)%e}function tT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function eT(o,e,i){return o!==e?(i-o)/(e-o):0}function cl(o,e,i){return(1-i)*o+i*e}function nT(o,e,i,s){return cl(o,e,1-Math.exp(-i*s))}function iT(o,e=1){return e-Math.abs(tm(o,e*2)-e)}function aT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function sT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function rT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function oT(o,e){return o+Math.random()*(e-o)}function lT(o){return o*(.5-Math.random())}function uT(o){o!==void 0&&(U_=o);let e=U_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cT(o){return o*ul}function fT(o){return o*_l}function hT(o){return(o&o-1)===0&&o!==0}function dT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function pT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function mT(o,e,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),m=h(i/2),p=c((e+s)/2),_=h((e+s)/2),g=c((e-s)/2),x=h((e-s)/2),S=c((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*_,m*g,m*x,d*p);break;case"YZY":o.set(m*x,d*_,m*g,d*p);break;case"ZXZ":o.set(m*g,m*x,d*_,d*p);break;case"XZX":o.set(d*_,m*E,m*S,d*p);break;case"YXY":o.set(m*S,d*_,m*E,d*p);break;case"ZYZ":o.set(m*E,m*S,d*_,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Kr(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const gT={DEG2RAD:ul,RAD2DEG:_l,generateUUID:ro,clamp:Se,euclideanModulo:tm,mapLinear:tT,inverseLerp:eT,lerp:cl,damp:nT,pingpong:iT,smoothstep:aT,smootherstep:sT,randInt:rT,randFloat:oT,randFloatSpread:lT,seededRandom:uT,degToRad:cT,radToDeg:fT,isPowerOfTwo:hT,ceilPowerOfTwo:dT,floorPowerOfTwo:pT,setQuaternionFromProperEuler:mT,normalize:Xn,denormalize:Kr};class oe{constructor(e=0,i=0){oe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let m=s[l+0],p=s[l+1],_=s[l+2],g=s[l+3];const x=c[h+0],S=c[h+1],E=c[h+2],A=c[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=E,e[i+3]=A;return}if(g!==A||m!==x||p!==S||_!==E){let M=1-d;const y=m*x+p*S+_*E+g*A,U=y>=0?1:-1,N=1-y*y;if(N>Number.EPSILON){const H=Math.sqrt(N),B=Math.atan2(H,y*U);M=Math.sin(M*B)/H,d=Math.sin(d*B)/H}const D=d*U;if(m=m*M+x*D,p=p*M+S*D,_=_*M+E*D,g=g*M+A*D,M===1-d){const H=1/Math.sqrt(m*m+p*p+_*_+g*g);m*=H,p*=H,_*=H,g*=H}}e[i]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],m=s[l+1],p=s[l+2],_=s[l+3],g=c[h],x=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+_*g+m*S-p*x,e[i+1]=m*E+_*x+p*g-d*S,e[i+2]=p*E+_*S+d*x-m*g,e[i+3]=_*E-d*g-m*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),_=d(l/2),g=d(c/2),x=m(s/2),S=m(l/2),E=m(c/2);switch(h){case"XYZ":this._x=x*_*g+p*S*E,this._y=p*S*g-x*_*E,this._z=p*_*E+x*S*g,this._w=p*_*g-x*S*E;break;case"YXZ":this._x=x*_*g+p*S*E,this._y=p*S*g-x*_*E,this._z=p*_*E-x*S*g,this._w=p*_*g+x*S*E;break;case"ZXY":this._x=x*_*g-p*S*E,this._y=p*S*g+x*_*E,this._z=p*_*E+x*S*g,this._w=p*_*g-x*S*E;break;case"ZYX":this._x=x*_*g-p*S*E,this._y=p*S*g+x*_*E,this._z=p*_*E-x*S*g,this._w=p*_*g+x*S*E;break;case"YZX":this._x=x*_*g+p*S*E,this._y=p*S*g+x*_*E,this._z=p*_*E-x*S*g,this._w=p*_*g-x*S*E;break;case"XZY":this._x=x*_*g-p*S*E,this._y=p*S*g-x*_*E,this._z=p*_*E+x*S*g,this._w=p*_*g+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],_=i[6],g=i[10],x=s+d+g;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(_-m)*S,this._y=(c-p)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(_-m)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+p)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-p)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(m+_)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+p)/S,this._y=(m+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,_=i._w;return this._x=s*_+h*d+l*p-c*m,this._y=l*_+h*m+c*d-s*p,this._z=c*_+h*p+s*m-l*d,this._w=h*_-s*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),_=Math.atan2(p,d),g=Math.sin((1-i)*_)/p,x=Math.sin(i*_)/p;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,i=0,s=0){k.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(L_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(L_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),_=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+m*p+h*g-d*_,this.y=s+m*_+d*p-c*g,this.z=l+m*g+c*_-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return xd.copy(this).projectOnVector(e),this.sub(xd)}reflect(e){return this.sub(xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xd=new k,L_=new Sl;class me{constructor(e,i,s,l,c,h,d,m,p){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p)}set(e,i,s,l,c,h,d,m,p){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=m,_[6]=s,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],_=s[4],g=s[7],x=s[2],S=s[5],E=s[8],A=l[0],M=l[3],y=l[6],U=l[1],N=l[4],D=l[7],H=l[2],B=l[5],O=l[8];return c[0]=h*A+d*U+m*H,c[3]=h*M+d*N+m*B,c[6]=h*y+d*D+m*O,c[1]=p*A+_*U+g*H,c[4]=p*M+_*N+g*B,c[7]=p*y+_*D+g*O,c[2]=x*A+S*U+E*H,c[5]=x*M+S*N+E*B,c[8]=x*y+S*D+E*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8];return i*h*_-i*d*p-s*c*_+s*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=_*h-d*p,x=d*m-_*c,S=p*c-h*m,E=i*g+s*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=g*A,e[1]=(l*p-_*s)*A,e[2]=(d*s-l*h)*A,e[3]=x*A,e[4]=(_*i-l*m)*A,e[5]=(l*c-d*i)*A,e[6]=S*A,e[7]=(s*m-p*i)*A,e[8]=(h*i-s*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(yd.makeScale(e,i)),this}rotate(e){return this.premultiply(yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yd=new me;function Kx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function wc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function vT(){const o=wc("canvas");return o.style.display="block",o}const O_={};function xl(o){o in O_||(O_[o]=!0,console.warn(o))}function _T(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const z_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xT(){const o={enabled:!0,workingColorSpace:io,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===ke&&(l.r=Ea(l.r),l.g=Ea(l.g),l.b=Ea(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=$r(l.r),l.g=$r(l.g),l.b=$r(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ss?Rc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return xl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return xl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[io]:{primaries:e,whitePoint:s,transfer:Rc,toXYZ:z_,fromXYZ:P_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:s,transfer:ke,toXYZ:z_,fromXYZ:P_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),o}const Le=xT();function Ea(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function $r(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ir;class yT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Ir===void 0&&(Ir=wc("canvas")),Ir.width=e.width,Ir.height=e.height;const l=Ir.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Ir}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=wc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ea(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ea(i[s]/255)*255):i[s]=Ea(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ST=0;class em{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=ro(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Sd(l[h].image)):c.push(Sd(l[h]))}else c=Sd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Sd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?yT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let MT=0;const Md=new k;class Jn extends so{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=ks,l=ks,c=Zi,h=qs,d=Li,m=Qi,p=Jn.DEFAULT_ANISOTROPY,_=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=ro(),this.name="",this.source=new em(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fp:e.x=e.x-Math.floor(e.x);break;case ks:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fp:e.y=e.y-Math.floor(e.y);break;case ks:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Fx;Jn.DEFAULT_ANISOTROPY=1;class qe{constructor(e=0,i=0,s=0,l=1){qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const m=e.elements,p=m[0],_=m[4],g=m[8],x=m[1],S=m[5],E=m[9],A=m[2],M=m[6],y=m[10];if(Math.abs(_-x)<.01&&Math.abs(g-A)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+A)<.1&&Math.abs(E+M)<.1&&Math.abs(p+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(S+1)/2,H=(y+1)/2,B=(_+x)/4,O=(g+A)/4,P=(E+M)/4;return N>D&&N>H?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=B/s,c=O/s):D>H?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=B/l,c=P/l):H<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(H),s=O/c,l=P/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-E)*(M-E)+(g-A)*(g-A)+(x-_)*(x-_));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(g-A)/U,this.z=(x-_)/U,this.w=Math.acos((p+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this.w=Se(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this.w=Se(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ET extends so{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new qe(0,0,e,i),this.scissorTest=!1,this.viewport=new qe(0,0,e,i);const l={width:e,height:i,depth:s.depth},c=new Jn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Zi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new em(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends ET{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Qx extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class TT extends Jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ml{constructor(e=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,wi):wi.fromBufferAttribute(c,h),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Zu.copy(s.boundingBox)),Zu.applyMatrix4(e.matrixWorld),this.union(Zu)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),Ku.subVectors(this.max,el),Br.subVectors(e.a,el),Fr.subVectors(e.b,el),Hr.subVectors(e.c,el),$a.subVectors(Fr,Br),ts.subVectors(Hr,Fr),Os.subVectors(Br,Hr);let i=[0,-$a.z,$a.y,0,-ts.z,ts.y,0,-Os.z,Os.y,$a.z,0,-$a.x,ts.z,0,-ts.x,Os.z,0,-Os.x,-$a.y,$a.x,0,-ts.y,ts.x,0,-Os.y,Os.x,0];return!Ed(i,Br,Fr,Hr,Ku)||(i=[1,0,0,0,1,0,0,0,1],!Ed(i,Br,Fr,Hr,Ku))?!1:(Qu.crossVectors($a,ts),i=[Qu.x,Qu.y,Qu.z],Ed(i,Br,Fr,Hr,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ma=[new k,new k,new k,new k,new k,new k,new k,new k],wi=new k,Zu=new Ml,Br=new k,Fr=new k,Hr=new k,$a=new k,ts=new k,Os=new k,el=new k,Ku=new k,Qu=new k,zs=new k;function Ed(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){zs.fromArray(o,c);const d=l.x*Math.abs(zs.x)+l.y*Math.abs(zs.y)+l.z*Math.abs(zs.z),m=e.dot(zs),p=i.dot(zs),_=s.dot(zs);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const bT=new Ml,nl=new k,Td=new k;class El{constructor(e=new k,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):bT.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);const i=nl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(nl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(Td)),this.expandByPoint(nl.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ga=new k,bd=new k,Ju=new k,es=new k,Ad=new k,$u=new k,Rd=new k;class zc{constructor(e=new k,i=new k(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){bd.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),es.copy(this.origin).sub(bd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(Ju),d=es.dot(this.direction),m=-es.dot(Ju),p=es.lengthSq(),_=Math.abs(1-h*h);let g,x,S,E;if(_>0)if(g=h*m-d,x=h*d-m,E=c*_,g>=0)if(x>=-E)if(x<=E){const A=1/_;g*=A,x*=A,S=g*(g+h*x+2*d)+x*(h*g+x+2*m)+p}else x=c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*m)+p;else x=-c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*m)+p;else x<=-E?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-m),c),S=-g*g+x*(x+2*m)+p):x<=E?(g=0,x=Math.min(Math.max(-c,-m),c),S=x*(x+2*m)+p):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-m),c),S=-g*g+x*(x+2*m)+p);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(bd).addScaledVector(Ju,x),S}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const s=ga.dot(this.direction),l=ga.dot(ga)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,m;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return p>=0?(s=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(s=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),_>=0?(c=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(c=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,m=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,m=(e.min.z-x.z)*g),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,s,l,c){Ad.subVectors(i,e),$u.subVectors(s,e),Rd.crossVectors(Ad,$u);let h=this.direction.dot(Rd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;es.subVectors(this.origin,e);const m=d*this.direction.dot($u.crossVectors(es,$u));if(m<0)return null;const p=d*this.direction.dot(Ad.cross(es));if(p<0||m+p>h)return null;const _=-d*es.dot(Rd);return _<0?null:this.at(_/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,i,s,l,c,h,d,m,p,_,g,x,S,E,A,M){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,m,p,_,g,x,S,E,A,M)}set(e,i,s,l,c,h,d,m,p,_,g,x,S,E,A,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=m,y[2]=p,y[6]=_,y[10]=g,y[14]=x,y[3]=S,y[7]=E,y[11]=A,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Gr.setFromMatrixColumn(e,0).length(),c=1/Gr.setFromMatrixColumn(e,1).length(),h=1/Gr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=h*_,S=h*g,E=d*_,A=d*g;i[0]=m*_,i[4]=-m*g,i[8]=p,i[1]=S+E*p,i[5]=x-A*p,i[9]=-d*m,i[2]=A-x*p,i[6]=E+S*p,i[10]=h*m}else if(e.order==="YXZ"){const x=m*_,S=m*g,E=p*_,A=p*g;i[0]=x+A*d,i[4]=E*d-S,i[8]=h*p,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=S*d-E,i[6]=A+x*d,i[10]=h*m}else if(e.order==="ZXY"){const x=m*_,S=m*g,E=p*_,A=p*g;i[0]=x-A*d,i[4]=-h*g,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*_,i[9]=A-x*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const x=h*_,S=h*g,E=d*_,A=d*g;i[0]=m*_,i[4]=E*p-S,i[8]=x*p+A,i[1]=m*g,i[5]=A*p+x,i[9]=S*p-E,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const x=h*m,S=h*p,E=d*m,A=d*p;i[0]=m*_,i[4]=A-x*g,i[8]=E*g+S,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=S*g+E,i[10]=x-A*g}else if(e.order==="XZY"){const x=h*m,S=h*p,E=d*m,A=d*p;i[0]=m*_,i[4]=-g,i[8]=p*_,i[1]=x*g+A,i[5]=h*_,i[9]=S*g-E,i[2]=E*g-S,i[6]=d*_,i[10]=A*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AT,e,RT)}lookAt(e,i,s){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),ns.crossVectors(s,li),ns.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ns.crossVectors(s,li)),ns.normalize(),tc.crossVectors(li,ns),l[0]=ns.x,l[4]=tc.x,l[8]=li.x,l[1]=ns.y,l[5]=tc.y,l[9]=li.y,l[2]=ns.z,l[6]=tc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],_=s[1],g=s[5],x=s[9],S=s[13],E=s[2],A=s[6],M=s[10],y=s[14],U=s[3],N=s[7],D=s[11],H=s[15],B=l[0],O=l[4],P=l[8],C=l[12],R=l[1],V=l[5],J=l[9],ut=l[13],gt=l[2],ct=l[6],Y=l[10],ot=l[14],j=l[3],St=l[7],Et=l[11],Ht=l[15];return c[0]=h*B+d*R+m*gt+p*j,c[4]=h*O+d*V+m*ct+p*St,c[8]=h*P+d*J+m*Y+p*Et,c[12]=h*C+d*ut+m*ot+p*Ht,c[1]=_*B+g*R+x*gt+S*j,c[5]=_*O+g*V+x*ct+S*St,c[9]=_*P+g*J+x*Y+S*Et,c[13]=_*C+g*ut+x*ot+S*Ht,c[2]=E*B+A*R+M*gt+y*j,c[6]=E*O+A*V+M*ct+y*St,c[10]=E*P+A*J+M*Y+y*Et,c[14]=E*C+A*ut+M*ot+y*Ht,c[3]=U*B+N*R+D*gt+H*j,c[7]=U*O+N*V+D*ct+H*St,c[11]=U*P+N*J+D*Y+H*Et,c[15]=U*C+N*ut+D*ot+H*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],_=e[2],g=e[6],x=e[10],S=e[14],E=e[3],A=e[7],M=e[11],y=e[15];return E*(+c*m*g-l*p*g-c*d*x+s*p*x+l*d*S-s*m*S)+A*(+i*m*S-i*p*x+c*h*x-l*h*S+l*p*_-c*m*_)+M*(+i*p*g-i*d*S-c*h*g+s*h*S+c*d*_-s*p*_)+y*(-l*d*_-i*m*g+i*d*x+l*h*g-s*h*x+s*m*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=e[9],x=e[10],S=e[11],E=e[12],A=e[13],M=e[14],y=e[15],U=g*M*p-A*x*p+A*m*S-d*M*S-g*m*y+d*x*y,N=E*x*p-_*M*p-E*m*S+h*M*S+_*m*y-h*x*y,D=_*A*p-E*g*p+E*d*S-h*A*S-_*d*y+h*g*y,H=E*g*m-_*A*m-E*d*x+h*A*x+_*d*M-h*g*M,B=i*U+s*N+l*D+c*H;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=U*O,e[1]=(A*x*c-g*M*c-A*l*S+s*M*S+g*l*y-s*x*y)*O,e[2]=(d*M*c-A*m*c+A*l*p-s*M*p-d*l*y+s*m*y)*O,e[3]=(g*m*c-d*x*c-g*l*p+s*x*p+d*l*S-s*m*S)*O,e[4]=N*O,e[5]=(_*M*c-E*x*c+E*l*S-i*M*S-_*l*y+i*x*y)*O,e[6]=(E*m*c-h*M*c-E*l*p+i*M*p+h*l*y-i*m*y)*O,e[7]=(h*x*c-_*m*c+_*l*p-i*x*p-h*l*S+i*m*S)*O,e[8]=D*O,e[9]=(E*g*c-_*A*c-E*s*S+i*A*S+_*s*y-i*g*y)*O,e[10]=(h*A*c-E*d*c+E*s*p-i*A*p-h*s*y+i*d*y)*O,e[11]=(_*d*c-h*g*c-_*s*p+i*g*p+h*s*S-i*d*S)*O,e[12]=H*O,e[13]=(_*A*l-E*g*l+E*s*x-i*A*x-_*s*M+i*g*M)*O,e[14]=(E*d*l-h*A*l-E*s*m+i*A*m+h*s*M-i*d*M)*O,e[15]=(h*g*l-_*d*l+_*s*m-i*g*m-h*s*x+i*d*x)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,m=e.z,p=c*h,_=c*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,_*d+s,_*m-l*h,0,p*m-l*d,_*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,_=h+h,g=d+d,x=c*p,S=c*_,E=c*g,A=h*_,M=h*g,y=d*g,U=m*p,N=m*_,D=m*g,H=s.x,B=s.y,O=s.z;return l[0]=(1-(A+y))*H,l[1]=(S+D)*H,l[2]=(E-N)*H,l[3]=0,l[4]=(S-D)*B,l[5]=(1-(x+y))*B,l[6]=(M+U)*B,l[7]=0,l[8]=(E+N)*O,l[9]=(M-U)*O,l[10]=(1-(x+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=Gr.set(l[0],l[1],l[2]).length();const h=Gr.set(l[4],l[5],l[6]).length(),d=Gr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Di.copy(this);const p=1/c,_=1/h,g=1/d;return Di.elements[0]*=p,Di.elements[1]*=p,Di.elements[2]*=p,Di.elements[4]*=_,Di.elements[5]*=_,Di.elements[6]*=_,Di.elements[8]*=g,Di.elements[9]*=g,Di.elements[10]*=g,i.setFromRotationMatrix(Di),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=Ki,m=!1){const p=this.elements,_=2*c/(i-e),g=2*c/(s-l),x=(i+e)/(i-e),S=(s+l)/(s-l);let E,A;if(m)E=c/(h-c),A=h*c/(h-c);else if(d===Ki)E=-(h+c)/(h-c),A=-2*h*c/(h-c);else if(d===Cc)E=-h/(h-c),A=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=Ki,m=!1){const p=this.elements,_=2/(i-e),g=2/(s-l),x=-(i+e)/(i-e),S=-(s+l)/(s-l);let E,A;if(m)E=1/(h-c),A=h/(h-c);else if(d===Ki)E=-2/(h-c),A=-(h+c)/(h-c);else if(d===Cc)E=-1/(h-c),A=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=g,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=E,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Gr=new k,Di=new Je,AT=new k(0,0,0),RT=new k(1,1,1),ns=new k,tc=new k,li=new k,I_=new Je,B_=new Sl;class Ji{constructor(e=0,i=0,s=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],_=l[9],g=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Se(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return I_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return B_.setFromEuler(this),this.setFromQuaternion(B_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class nm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let CT=0;const F_=new k,Vr=new Sl,va=new Je,ec=new k,il=new k,wT=new k,DT=new Sl,H_=new k(1,0,0),G_=new k(0,1,0),V_=new k(0,0,1),X_={type:"added"},NT={type:"removed"},Xr={type:"childadded",child:null},Cd={type:"childremoved",child:null};class _n extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new k,i=new Ji,s=new Sl,l=new k(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Je},normalMatrix:{value:new me}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Vr.setFromAxisAngle(e,i),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,i){return Vr.setFromAxisAngle(e,i),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(H_,e)}rotateY(e){return this.rotateOnAxis(G_,e)}rotateZ(e){return this.rotateOnAxis(V_,e)}translateOnAxis(e,i){return F_.copy(e).applyQuaternion(this.quaternion),this.position.add(F_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(H_,e)}translateY(e){return this.translateOnAxis(G_,e)}translateZ(e){return this.translateOnAxis(V_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ec.copy(e):ec.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(il,ec,this.up):va.lookAt(ec,il,this.up),this.quaternion.setFromRotationMatrix(va),l&&(va.extractRotation(l.matrixWorld),Vr.setFromRotationMatrix(va),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X_),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(NT),Cd.child=e,this.dispatchEvent(Cd),Cd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X_),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,wT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,DT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const g=m[p];c(e.shapes,g)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}_n.DEFAULT_UP=new k(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new k,_a=new k,wd=new k,xa=new k,kr=new k,qr=new k,k_=new k,Dd=new k,Nd=new k,Ud=new k,Ld=new qe,Od=new qe,zd=new qe;class Ui{constructor(e=new k,i=new k,s=new k){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ni.subVectors(e,i),l.cross(Ni);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ni.subVectors(l,i),_a.subVectors(s,i),wd.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(_a),m=Ni.dot(wd),p=_a.dot(_a),_=_a.dot(wd),g=h*p-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,S=(p*m-d*_)*x,E=(h*_-d*m)*x;return c.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(e,i,s,l,c,h,d,m){return this.getBarycoord(e,i,s,l,xa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,xa.x),m.addScaledVector(h,xa.y),m.addScaledVector(d,xa.z),m)}static getInterpolatedAttribute(e,i,s,l,c,h){return Ld.setScalar(0),Od.setScalar(0),zd.setScalar(0),Ld.fromBufferAttribute(e,i),Od.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Ld,c.x),h.addScaledVector(Od,c.y),h.addScaledVector(zd,c.z),h}static isFrontFacing(e,i,s,l){return Ni.subVectors(s,i),_a.subVectors(e,i),Ni.cross(_a).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),Ni.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Ui.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;kr.subVectors(l,s),qr.subVectors(c,s),Dd.subVectors(e,s);const m=kr.dot(Dd),p=qr.dot(Dd);if(m<=0&&p<=0)return i.copy(s);Nd.subVectors(e,l);const _=kr.dot(Nd),g=qr.dot(Nd);if(_>=0&&g<=_)return i.copy(l);const x=m*g-_*p;if(x<=0&&m>=0&&_<=0)return h=m/(m-_),i.copy(s).addScaledVector(kr,h);Ud.subVectors(e,c);const S=kr.dot(Ud),E=qr.dot(Ud);if(E>=0&&S<=E)return i.copy(c);const A=S*p-m*E;if(A<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(s).addScaledVector(qr,d);const M=_*E-S*g;if(M<=0&&g-_>=0&&S-E>=0)return k_.subVectors(c,l),d=(g-_)/(g-_+(S-E)),i.copy(l).addScaledVector(k_,d);const y=1/(M+A+x);return h=A*y,d=x*y,i.copy(s).addScaledVector(kr,h).addScaledVector(qr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Pd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=tm(e,1),i=Se(i,0,1),s=Se(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Pd(h,c,e+1/3),this.g=Pd(h,c,e),this.b=Pd(h,c,e-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(e,i=Si){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Si){const s=Jx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return Le.workingToColorSpace(Pn.copy(this),e),Math.round(Se(Pn.r*255,0,255))*65536+Math.round(Se(Pn.g*255,0,255))*256+Math.round(Se(Pn.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.workingToColorSpace(Pn.copy(this),i);const s=Pn.r,l=Pn.g,c=Pn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let m,p;const _=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=_<=.5?g/(h+d):g/(2-h-d),h){case s:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-s)/g+2;break;case c:m=(s-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,i=Le.workingColorSpace){return Le.workingToColorSpace(Pn.copy(this),i),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Si){Le.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,l=Pn.b;return e!==Si?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(is),this.setHSL(is.h+e,is.s+i,is.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(is),e.getHSL(nc);const s=cl(is.h,nc.h,i),l=cl(is.s,nc.s,i),c=cl(is.l,nc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Me;Me.NAMES=Jx;let UT=0;class js extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UT++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=Jr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tp,this.blendDst=ep,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(s.blending=this.blending),this.side!==ls&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==tp&&(s.blendSrc=this.blendSrc),this.blendDst!==ep&&(s.blendDst=this.blendDst),this.blendEquation!==Vs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==w_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class $x extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Ix,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new k,ic=new oe;let LT=0;class Mi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=D_,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Kr(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Kr(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Kr(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Kr(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Kr(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array),c=Xn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==D_&&(e.usage=this.usage),e}}class ty extends Mi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ey extends Mi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class an extends Mi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let OT=0;const yi=new Je,Id=new _n,Yr=new k,ui=new Ml,al=new Ml,Tn=new k;class In extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OT++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kx(e)?ey:ty)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new me().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,i,s){return yi.makeTranslation(e,i,s),this.applyMatrix4(yi),this}scale(e,i,s){return yi.makeScale(e,i,s),this.applyMatrix4(yi),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new an(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ml);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new El);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const s=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];al.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ui.min,al.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,al.max),ui.expandByPoint(Tn)):(ui.expandByPoint(al.min),ui.expandByPoint(al.max))}ui.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)Tn.fromBufferAttribute(d,p),m&&(Yr.fromBufferAttribute(e,p),Tn.add(Yr)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let P=0;P<s.count;P++)d[P]=new k,m[P]=new k;const p=new k,_=new k,g=new k,x=new oe,S=new oe,E=new oe,A=new k,M=new k;function y(P,C,R){p.fromBufferAttribute(s,P),_.fromBufferAttribute(s,C),g.fromBufferAttribute(s,R),x.fromBufferAttribute(c,P),S.fromBufferAttribute(c,C),E.fromBufferAttribute(c,R),_.sub(p),g.sub(p),S.sub(x),E.sub(x);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(A.copy(_).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(V),M.copy(g).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(V),d[P].add(A),d[C].add(A),d[R].add(A),m[P].add(M),m[C].add(M),m[R].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let P=0,C=U.length;P<C;++P){const R=U[P],V=R.start,J=R.count;for(let ut=V,gt=V+J;ut<gt;ut+=3)y(e.getX(ut+0),e.getX(ut+1),e.getX(ut+2))}const N=new k,D=new k,H=new k,B=new k;function O(P){H.fromBufferAttribute(l,P),B.copy(H);const C=d[P];N.copy(C),N.sub(H.multiplyScalar(H.dot(C))).normalize(),D.crossVectors(B,C);const V=D.dot(m[P])<0?-1:1;h.setXYZW(P,N.x,N.y,N.z,V)}for(let P=0,C=U.length;P<C;++P){const R=U[P],V=R.start,J=R.count;for(let ut=V,gt=V+J;ut<gt;ut+=3)O(e.getX(ut+0)),O(e.getX(ut+1)),O(e.getX(ut+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Mi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new k,c=new k,h=new k,d=new k,m=new k,p=new k,_=new k,g=new k;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),A=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),p.fromBufferAttribute(s,M),d.add(_),m.add(_),p.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,m){const p=d.array,_=d.itemSize,g=d.normalized,x=new p.constructor(m.length*_);let S=0,E=0;for(let A=0,M=m.length;A<M;A++){d.isInterleavedBufferAttribute?S=m[A]*d.data.stride+d.offset:S=m[A]*_;for(let y=0;y<_;y++)x[E++]=p[S++]}return new Mi(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new In,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,g=p.length;_<g;_++){const x=p[_],S=e(x,s);m.push(S)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let g=0,x=p.length;g<x;g++){const S=p[g];_.push(S.toJSON(e.data))}_.length>0&&(l[m]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=e.morphAttributes;for(const p in c){const _=[],g=c[p];for(let x=0,S=g.length;x<S;x++)_.push(g[x].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,_=h.length;p<_;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const q_=new Je,Ps=new zc,ac=new El,Y_=new k,sc=new k,rc=new k,oc=new k,Bd=new k,lc=new k,W_=new k,uc=new k;class bn extends _n{constructor(e=new In,i=new $x){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){lc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],g=c[m];_!==0&&(Bd.fromBufferAttribute(g,e),h?lc.addScaledVector(Bd,_):lc.addScaledVector(Bd.sub(i),_))}i.add(lc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ac.copy(s.boundingSphere),ac.applyMatrix4(c),Ps.copy(e.ray).recast(e.near),!(ac.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(ac,Y_)===null||Ps.origin.distanceToSquared(Y_)>(e.far-e.near)**2))&&(q_.copy(c).invert(),Ps.copy(e.ray).applyMatrix4(q_),!(s.boundingBox!==null&&Ps.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Ps)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,x=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=U,H=N;D<H;D+=3){const B=d.getX(D),O=d.getX(D+1),P=d.getX(D+2);l=cc(this,y,e,s,p,_,g,B,O,P),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(d.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const U=d.getX(M),N=d.getX(M+1),D=d.getX(M+2);l=cc(this,h,e,s,p,_,g,U,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(m.count,Math.min(M.start+M.count,S.start+S.count));for(let D=U,H=N;D<H;D+=3){const B=D,O=D+1,P=D+2;l=cc(this,y,e,s,p,_,g,B,O,P),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),A=Math.min(m.count,S.start+S.count);for(let M=E,y=A;M<y;M+=3){const U=M,N=M+1,D=M+2;l=cc(this,h,e,s,p,_,g,U,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function zT(o,e,i,s,l,c,h,d){let m;if(e.side===Qn?m=s.intersectTriangle(h,c,l,!0,d):m=s.intersectTriangle(l,c,h,e.side===ls,d),m===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(uc);return p<i.near||p>i.far?null:{distance:p,point:uc.clone(),object:o}}function cc(o,e,i,s,l,c,h,d,m,p){o.getVertexPosition(d,sc),o.getVertexPosition(m,rc),o.getVertexPosition(p,oc);const _=zT(o,e,i,s,sc,rc,oc,W_);if(_){const g=new k;Ui.getBarycoord(W_,sc,rc,oc,g),l&&(_.uv=Ui.getInterpolatedAttribute(l,d,m,p,g,new oe)),c&&(_.uv1=Ui.getInterpolatedAttribute(c,d,m,p,g,new oe)),h&&(_.normal=Ui.getInterpolatedAttribute(h,d,m,p,g,new k),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new k,materialIndex:0};Ui.getNormal(sc,rc,oc,x.normal),_.face=x,_.barycoord=g}return _}class Zs extends In{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],_=[],g=[];let x=0,S=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(_,3)),this.setAttribute("uv",new an(g,2));function E(A,M,y,U,N,D,H,B,O,P,C){const R=D/O,V=H/P,J=D/2,ut=H/2,gt=B/2,ct=O+1,Y=P+1;let ot=0,j=0;const St=new k;for(let Et=0;Et<Y;Et++){const Ht=Et*V-ut;for(let ae=0;ae<ct;ae++){const ge=ae*R-J;St[A]=ge*U,St[M]=Ht*N,St[y]=gt,p.push(St.x,St.y,St.z),St[A]=0,St[M]=0,St[y]=B>0?1:-1,_.push(St.x,St.y,St.z),g.push(ae/O),g.push(1-Et/P),ot+=1}}for(let Et=0;Et<P;Et++)for(let Ht=0;Ht<O;Ht++){const ae=x+Ht+ct*Et,ge=x+Ht+ct*(Et+1),F=x+(Ht+1)+ct*(Et+1),dt=x+(Ht+1)+ct*Et;m.push(ae,ge,dt),m.push(ge,F,dt),j+=6}d.addGroup(S,j,C),S+=j,x+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ao(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function kn(o){const e={};for(let i=0;i<o.length;i++){const s=ao(o[i]);for(const l in s)e[l]=s[l]}return e}function PT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ny(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const IT={clone:ao,merge:kn};var BT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class us extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BT,this.fragmentShader=FT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=PT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class iy extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const as=new k,j_=new oe,Z_=new oe;class Kn extends iy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=_l*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,i){return this.getViewBounds(e,j_,Z_),i.subVectors(Z_,j_)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ul*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Wr=-90,jr=1;class HT extends _n{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Kn(Wr,jr,e,i);l.layers=this.layers,this.add(l);const c=new Kn(Wr,jr,e,i);c.layers=this.layers,this.add(c);const h=new Kn(Wr,jr,e,i);h.layers=this.layers,this.add(h);const d=new Kn(Wr,jr,e,i);d.layers=this.layers,this.add(d);const m=new Kn(Wr,jr,e,i);m.layers=this.layers,this.add(m);const p=new Kn(Wr,jr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Cc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(g,x,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class ay extends Jn{constructor(e=[],i=eo,s,l,c,h,d,m,p,_){super(e,i,s,l,c,h,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class GT extends Ws{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new ay(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Zs(5,5,5),c=new us({name:"CubemapFromEquirect",uniforms:ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Qn,blending:rs});c.uniforms.tEquirect.value=i;const h=new bn(l,c),d=i.minFilter;return i.minFilter===qs&&(i.minFilter=Zi),new HT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class ji extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VT={type:"move"};class Fd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const A of e.hand.values()){const M=i.getJointPose(A,s),y=this._getHandJoint(p,A);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],x=_.position.distanceTo(g.position),S=.02,E=.005;p.inputState.pinching&&x>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(VT)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new ji;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Pc{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=i}clone(){return new Pc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sy extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Hd=new k,XT=new k,kT=new me;class Hs{constructor(e=new k(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Hd.subVectors(s,i).cross(XT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Hd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||kT.getNormalMatrix(e),l=this.coplanarPoint(Hd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new El,qT=new oe(.5,.5),fc=new k;class im{constructor(e=new Hs,i=new Hs,s=new Hs,l=new Hs,c=new Hs,h=new Hs){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ki,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],m=c[2],p=c[3],_=c[4],g=c[5],x=c[6],S=c[7],E=c[8],A=c[9],M=c[10],y=c[11],U=c[12],N=c[13],D=c[14],H=c[15];if(l[0].setComponents(p-h,S-_,y-E,H-U).normalize(),l[1].setComponents(p+h,S+_,y+E,H+U).normalize(),l[2].setComponents(p+d,S+g,y+A,H+N).normalize(),l[3].setComponents(p-d,S-g,y-A,H-N).normalize(),s)l[4].setComponents(m,x,M,D).normalize(),l[5].setComponents(p-m,S-x,y-M,H-D).normalize();else if(l[4].setComponents(p-m,S-x,y-M,H-D).normalize(),i===Ki)l[5].setComponents(p+m,S+x,y+M,H+D).normalize();else if(i===Cc)l[5].setComponents(m,x,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);const i=qT.distanceTo(e.center);return Is.radius=.7071067811865476+i,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(fc.x=l.normal.x>0?e.max.x:e.min.x,fc.y=l.normal.y>0?e.max.y:e.min.y,fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ry extends js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Dc=new k,Nc=new k,K_=new Je,sl=new zc,hc=new El,Gd=new k,Q_=new k;class YT extends _n{constructor(e=new In,i=new ry){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Dc.fromBufferAttribute(i,l-1),Nc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Dc.distanceTo(Nc);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(l),hc.radius+=c,e.ray.intersectsSphere(hc)===!1)return;K_.copy(l).invert(),sl.copy(e.ray).applyMatrix4(K_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,_=s.index,x=s.attributes.position;if(_!==null){const S=Math.max(0,h.start),E=Math.min(_.count,h.start+h.count);for(let A=S,M=E-1;A<M;A+=p){const y=_.getX(A),U=_.getX(A+1),N=dc(this,e,sl,m,y,U,A);N&&i.push(N)}if(this.isLineLoop){const A=_.getX(E-1),M=_.getX(S),y=dc(this,e,sl,m,A,M,E-1);y&&i.push(y)}}else{const S=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let A=S,M=E-1;A<M;A+=p){const y=dc(this,e,sl,m,A,A+1,A);y&&i.push(y)}if(this.isLineLoop){const A=dc(this,e,sl,m,E-1,S,E-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function dc(o,e,i,s,l,c,h){const d=o.geometry.attributes.position;if(Dc.fromBufferAttribute(d,l),Nc.fromBufferAttribute(d,c),i.distanceSqToSegment(Dc,Nc,Gd,Q_)>s)return;Gd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Gd);if(!(p<e.near||p>e.far))return{distance:p,point:Q_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const J_=new k,$_=new k;class WT extends YT{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)J_.fromBufferAttribute(i,l),$_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+J_.distanceTo($_);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class am extends js{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tx=new Je,Gp=new zc,pc=new El,mc=new k;class oy extends _n{constructor(e=new In,i=new am){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),pc.copy(s.boundingSphere),pc.applyMatrix4(l),pc.radius+=c,e.ray.intersectsSphere(pc)===!1)return;tx.copy(l).invert(),Gp.copy(e.ray).applyMatrix4(tx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,g=s.attributes.position;if(p!==null){const x=Math.max(0,h.start),S=Math.min(p.count,h.start+h.count);for(let E=x,A=S;E<A;E++){const M=p.getX(E);mc.fromBufferAttribute(g,M),ex(mc,M,m,l,e,i,this)}}else{const x=Math.max(0,h.start),S=Math.min(g.count,h.start+h.count);for(let E=x,A=S;E<A;E++)mc.fromBufferAttribute(g,E),ex(mc,E,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function ex(o,e,i,s,l,c,h){const d=Gp.distanceSqToPoint(o);if(d<i){const m=new k;Gp.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class ly extends Jn{constructor(e,i,s=Ys,l,c,h,d=Oi,m=Oi,p,_=gl,g=1){if(_!==gl&&_!==vl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,l,c,h,d,m,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class uy extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sm extends In{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const _=[],g=[],x=[],S=[];let E=0;const A=[],M=s/2;let y=0;U(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(S,2));function U(){const D=new k,H=new k;let B=0;const O=(i-e)/s;for(let P=0;P<=c;P++){const C=[],R=P/c,V=R*(i-e)+e;for(let J=0;J<=l;J++){const ut=J/l,gt=ut*m+d,ct=Math.sin(gt),Y=Math.cos(gt);H.x=V*ct,H.y=-R*s+M,H.z=V*Y,g.push(H.x,H.y,H.z),D.set(ct,O,Y).normalize(),x.push(D.x,D.y,D.z),S.push(ut,1-R),C.push(E++)}A.push(C)}for(let P=0;P<l;P++)for(let C=0;C<c;C++){const R=A[C][P],V=A[C+1][P],J=A[C+1][P+1],ut=A[C][P+1];(e>0||C!==0)&&(_.push(R,V,ut),B+=3),(i>0||C!==c-1)&&(_.push(V,J,ut),B+=3)}p.addGroup(y,B,0),y+=B}function N(D){const H=E,B=new oe,O=new k;let P=0;const C=D===!0?e:i,R=D===!0?1:-1;for(let J=1;J<=l;J++)g.push(0,M*R,0),x.push(0,R,0),S.push(.5,.5),E++;const V=E;for(let J=0;J<=l;J++){const gt=J/l*m+d,ct=Math.cos(gt),Y=Math.sin(gt);O.x=C*Y,O.y=M*R,O.z=C*ct,g.push(O.x,O.y,O.z),x.push(0,R,0),B.x=ct*.5+.5,B.y=Y*.5*R+.5,S.push(B.x,B.y),E++}for(let J=0;J<l;J++){const ut=H+J,gt=V+J;D===!0?_.push(gt,gt+1,ut):_.push(gt+1,gt,ut),P+=3}p.addGroup(y,P,D===!0?1:2),y+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ta{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=e*s[c-1];let d=0,m=c-1,p;for(;d<=m;)if(l=Math.floor(d+(m-d)/2),p=s[l]-h,p<0)d=l+1;else if(p>0)m=l-1;else{m=l;break}if(l=m,s[l]===h)return l/(c-1);const _=s[l],x=s[l+1]-_,S=(h-_)/x;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),m=i||(h.isVector2?new oe:new k);return m.copy(d).sub(h).normalize(),m}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i=!1){const s=new k,l=[],c=[],h=[],d=new k,m=new Je;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new k)}c[0]=new k,h[0]=new k;let p=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),x=Math.abs(l[0].z);_<=p&&(p=_,s.set(1,0,0)),g<=p&&(p=g,s.set(0,1,0)),x<=p&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Se(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(m.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(Se(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(m.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class cy extends Ta{constructor(e=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=m}getPoint(e,i=new oe){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let m=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=m-this.aX,S=p-this.aY;m=x*_-S*g+this.aX,p=x*g+S*_+this.aY}return s.set(m,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jT extends cy{constructor(e,i,s,l,c,h){super(e,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function rm(){let o=0,e=0,i=0,s=0;function l(c,h,d,m){o=c,e=d,i=-3*c+3*h-2*d-m,s=2*c-2*h+d+m}return{initCatmullRom:function(c,h,d,m,p){l(h,d,p*(d-c),p*(m-h))},initNonuniformCatmullRom:function(c,h,d,m,p,_,g){let x=(h-c)/p-(d-c)/(p+_)+(d-h)/_,S=(d-h)/_-(m-h)/(_+g)+(m-d)/g;x*=_,S*=_,l(h,d,x,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+s*d}}}const gc=new k,Vd=new rm,Xd=new rm,kd=new rm;class Vp extends Ta{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new k){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),m=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:m===0&&d===c-1&&(d=c-2,m=1);let p,_;this.closed||d>0?p=l[(d-1)%c]:(gc.subVectors(l[0],l[1]).add(l[0]),p=gc);const g=l[d%c],x=l[(d+1)%c];if(this.closed||d+2<c?_=l[(d+2)%c]:(gc.subVectors(l[c-1],l[c-2]).add(l[c-1]),_=gc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(g),S),A=Math.pow(g.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(_),S);A<1e-4&&(A=1),E<1e-4&&(E=A),M<1e-4&&(M=A),Vd.initNonuniformCatmullRom(p.x,g.x,x.x,_.x,E,A,M),Xd.initNonuniformCatmullRom(p.y,g.y,x.y,_.y,E,A,M),kd.initNonuniformCatmullRom(p.z,g.z,x.z,_.z,E,A,M)}else this.curveType==="catmullrom"&&(Vd.initCatmullRom(p.x,g.x,x.x,_.x,this.tension),Xd.initCatmullRom(p.y,g.y,x.y,_.y,this.tension),kd.initCatmullRom(p.z,g.z,x.z,_.z,this.tension));return s.set(Vd.calc(m),Xd.calc(m),kd.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new k().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nx(o,e,i,s,l){const c=(s-e)*.5,h=(l-i)*.5,d=o*o,m=o*d;return(2*i-2*s+c+h)*m+(-3*i+3*s-2*c-h)*d+c*o+i}function ZT(o,e){const i=1-o;return i*i*e}function KT(o,e){return 2*(1-o)*o*e}function QT(o,e){return o*o*e}function fl(o,e,i,s){return ZT(o,e)+KT(o,i)+QT(o,s)}function JT(o,e){const i=1-o;return i*i*i*e}function $T(o,e){const i=1-o;return 3*i*i*o*e}function t1(o,e){return 3*(1-o)*o*o*e}function e1(o,e){return o*o*o*e}function hl(o,e,i,s,l){return JT(o,e)+$T(o,i)+t1(o,s)+e1(o,l)}class n1 extends Ta{constructor(e=new oe,i=new oe,s=new oe,l=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new oe){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(hl(e,l.x,c.x,h.x,d.x),hl(e,l.y,c.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class i1 extends Ta{constructor(e=new k,i=new k,s=new k,l=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new k){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(hl(e,l.x,c.x,h.x,d.x),hl(e,l.y,c.y,h.y,d.y),hl(e,l.z,c.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class a1 extends Ta{constructor(e=new oe,i=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new oe){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new oe){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class s1 extends Ta{constructor(e=new k,i=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new k){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new k){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class r1 extends Ta{constructor(e=new oe,i=new oe,s=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new oe){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(fl(e,l.x,c.x,h.x),fl(e,l.y,c.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fy extends Ta{constructor(e=new k,i=new k,s=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new k){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(fl(e,l.x,c.x,h.x),fl(e,l.y,c.y,h.y),fl(e,l.z,c.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class o1 extends Ta{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new oe){const s=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,m=l[h===0?h:h-1],p=l[h],_=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(nx(d,m.x,p.x,_.x,g.x),nx(d,m.y,p.y,_.y,g.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new oe().fromArray(l))}return this}}var l1=Object.freeze({__proto__:null,ArcCurve:jT,CatmullRomCurve3:Vp,CubicBezierCurve:n1,CubicBezierCurve3:i1,EllipseCurve:cy,LineCurve:a1,LineCurve3:s1,QuadraticBezierCurve:r1,QuadraticBezierCurve3:fy,SplineCurve:o1});class Tl extends In{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,_=m+1,g=e/d,x=i/m,S=[],E=[],A=[],M=[];for(let y=0;y<_;y++){const U=y*x-h;for(let N=0;N<p;N++){const D=N*g-c;E.push(D,-U,0),A.push(0,0,1),M.push(N/d),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let U=0;U<d;U++){const N=U+p*y,D=U+p*(y+1),H=U+1+p*(y+1),B=U+1+p*y;S.push(N,D,B),S.push(D,H,B)}this.setIndex(S),this.setAttribute("position",new an(E,3)),this.setAttribute("normal",new an(A,3)),this.setAttribute("uv",new an(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ic extends In{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],m=[],p=[],_=new k,g=new k,x=new k;for(let S=0;S<=s;S++)for(let E=0;E<=l;E++){const A=E/l*c,M=S/s*Math.PI*2;g.x=(e+i*Math.cos(M))*Math.cos(A),g.y=(e+i*Math.cos(M))*Math.sin(A),g.z=i*Math.sin(M),d.push(g.x,g.y,g.z),_.x=e*Math.cos(A),_.y=e*Math.sin(A),x.subVectors(g,_).normalize(),m.push(x.x,x.y,x.z),p.push(E/l),p.push(S/s)}for(let S=1;S<=s;S++)for(let E=1;E<=l;E++){const A=(l+1)*S+E-1,M=(l+1)*(S-1)+E-1,y=(l+1)*(S-1)+E,U=(l+1)*S+E;h.push(A,M,U),h.push(M,y,U)}this.setIndex(h),this.setAttribute("position",new an(d,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class om extends In{constructor(e=1,i=.4,s=64,l=8,c=2,h=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:s,radialSegments:l,p:c,q:h},s=Math.floor(s),l=Math.floor(l);const d=[],m=[],p=[],_=[],g=new k,x=new k,S=new k,E=new k,A=new k,M=new k,y=new k;for(let N=0;N<=s;++N){const D=N/s*c*Math.PI*2;U(D,c,h,e,S),U(D+.01,c,h,e,E),M.subVectors(E,S),y.addVectors(E,S),A.crossVectors(M,y),y.crossVectors(A,M),A.normalize(),y.normalize();for(let H=0;H<=l;++H){const B=H/l*Math.PI*2,O=-i*Math.cos(B),P=i*Math.sin(B);g.x=S.x+(O*y.x+P*A.x),g.y=S.y+(O*y.y+P*A.y),g.z=S.z+(O*y.z+P*A.z),m.push(g.x,g.y,g.z),x.subVectors(g,S).normalize(),p.push(x.x,x.y,x.z),_.push(N/s),_.push(H/l)}}for(let N=1;N<=s;N++)for(let D=1;D<=l;D++){const H=(l+1)*(N-1)+(D-1),B=(l+1)*N+(D-1),O=(l+1)*N+D,P=(l+1)*(N-1)+D;d.push(H,B,P),d.push(B,O,P)}this.setIndex(d),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(_,2));function U(N,D,H,B,O){const P=Math.cos(N),C=Math.sin(N),R=H/D*N,V=Math.cos(R);O.x=B*(2+V)*.5*P,O.y=B*(2+V)*C*.5,O.z=B*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new om(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Uc extends In{constructor(e=new fy(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),i=64,s=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:s,radialSegments:l,closed:c};const h=e.computeFrenetFrames(i,c);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new k,m=new k,p=new oe;let _=new k;const g=[],x=[],S=[],E=[];A(),this.setIndex(E),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(S,2));function A(){for(let N=0;N<i;N++)M(N);M(c===!1?i:0),U(),y()}function M(N){_=e.getPointAt(N/i,_);const D=h.normals[N],H=h.binormals[N];for(let B=0;B<=l;B++){const O=B/l*Math.PI*2,P=Math.sin(O),C=-Math.cos(O);m.x=C*D.x+P*H.x,m.y=C*D.y+P*H.y,m.z=C*D.z+P*H.z,m.normalize(),x.push(m.x,m.y,m.z),d.x=_.x+s*m.x,d.y=_.y+s*m.y,d.z=_.z+s*m.z,g.push(d.x,d.y,d.z)}}function y(){for(let N=1;N<=i;N++)for(let D=1;D<=l;D++){const H=(l+1)*(N-1)+(D-1),B=(l+1)*N+(D-1),O=(l+1)*N+D,P=(l+1)*(N-1)+D;E.push(H,B,P),E.push(B,O,P)}}function U(){for(let N=0;N<=i;N++)for(let D=0;D<=l;D++)p.x=N/i,p.y=D/l,S.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Uc(new l1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class dl extends js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jx,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class u1 extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class c1 extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lm extends _n{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class hy extends lm{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const qd=new Je,ix=new k,ax=new k;class dy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new im,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;ix.setFromMatrixPosition(e.matrixWorld),i.position.copy(ix),ax.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(ax),i.updateMatrixWorld(),qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sx=new Je,rl=new k,Yd=new k;class f1 extends dy{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),rl.setFromMatrixPosition(e.matrixWorld),s.position.copy(rl),Yd.copy(s.position),Yd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Yd),s.updateMatrixWorld(),l.makeTranslation(-rl.x,-rl.y,-rl.z),sx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sx,s.coordinateSystem,s.reversedDepth)}}class Xp extends lm{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new f1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class py extends iy{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class h1 extends dy{constructor(){super(new py(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class d1 extends lm{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new h1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class p1 extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class my{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}const rx=new Je;class m1{constructor(e,i,s=0,l=1/0){this.ray=new zc(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new nm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return rx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rx),this}intersectObject(e,i=!0,s=[]){return kp(e,this,s,i),s.sort(ox),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)kp(e[l],this,s,i);return s.sort(ox),s}}function ox(o,e){return o.distance-e.distance}function kp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)kp(c[h],e,i,!0)}}class g1 extends WT{constructor(e=10,i=10,s=4473924,l=8947848){s=new Me(s),l=new Me(l);const c=i/2,h=e/i,d=e/2,m=[],p=[];for(let x=0,S=0,E=-d;x<=i;x++,E+=h){m.push(-d,0,E,d,0,E),m.push(E,0,-d,E,0,d);const A=x===c?s:l;A.toArray(p,S),S+=3,A.toArray(p,S),S+=3,A.toArray(p,S),S+=3,A.toArray(p,S),S+=3}const _=new In;_.setAttribute("position",new an(m,3)),_.setAttribute("color",new an(p,3));const g=new ry({vertexColors:!0,toneMapped:!1});super(_,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function lx(o,e,i,s){const l=v1(s);switch(i){case kx:return o*e;case Yx:return o*e/l.components*l.byteLength;case Qp:return o*e/l.components*l.byteLength;case Wx:return o*e*2/l.components*l.byteLength;case Jp:return o*e*2/l.components*l.byteLength;case qx:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case $p:return o*e*4/l.components*l.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:case gp:return Math.max(o,16)*Math.max(e,8)/4;case dp:case mp:return Math.max(o,8)*Math.max(e,8)/2;case vp:case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Op:case zp:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ip:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function v1(o){switch(o){case Qi:case Hx:return{byteLength:1,components:1};case pl:case Gx:case yl:return{byteLength:2,components:1};case Zp:case Kp:return{byteLength:2,components:4};case Ys:case jp:case Ma:return{byteLength:4,components:1};case Vx:case Xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wp);function gy(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function _1(o){const e=new WeakMap;function i(d,m){const p=d.array,_=d.usage,g=p.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,p,_),d.onUploadCallback();let S;if(p instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=o.SHORT;else if(p instanceof Uint32Array)S=o.UNSIGNED_INT;else if(p instanceof Int32Array)S=o.INT;else if(p instanceof Int8Array)S=o.BYTE;else if(p instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,m,p){const _=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,_);else{g.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<g.length;S++){const E=g[x],A=g[S];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,g[x]=A)}g.length=x+1;for(let S=0,E=g.length;S<E;S++){const A=g[S];o.bufferSubData(p,A.start*_.BYTES_PER_ELEMENT,_,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y1=`#ifdef USE_ALPHAHASH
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
#endif`,S1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,A1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
#endif`,C1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U1=`#ifdef USE_IRIDESCENCE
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
#endif`,L1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V1=`#define PI 3.141592653589793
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
} // validated`,X1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",K1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ab=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rb=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cb=`uniform bool receiveShadow;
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
#endif`,fb=`#ifdef USE_ENVMAP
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
#endif`,hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gb=`PhysicalMaterial material;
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
#endif`,vb=`struct PhysicalMaterial {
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
}`,_b=`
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
#endif`,xb=`#if defined( RE_IndirectDiffuse )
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
#endif`,yb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ub=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`#ifdef USE_MORPHTARGETS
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
#endif`,zb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gb=`#ifdef USE_NORMALMAP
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
#endif`,Vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iA=`float getShadowMask() {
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
}`,aA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sA=`#ifdef USE_SKINNING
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
#endif`,rA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oA=`#ifdef USE_SKINNING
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
#endif`,lA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#ifdef USE_TRANSMISSION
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xA=`uniform sampler2D t2D;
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`#include <common>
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
}`,bA=`#if DEPTH_PACKING == 3200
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
}`,AA=`#define DISTANCE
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
}`,RA=`#define DISTANCE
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
}`,CA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DA=`uniform float scale;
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
}`,NA=`uniform vec3 diffuse;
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
}`,UA=`#include <common>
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
}`,LA=`uniform vec3 diffuse;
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
}`,OA=`#define LAMBERT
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
}`,zA=`#define LAMBERT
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
}`,PA=`#define MATCAP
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
}`,IA=`#define MATCAP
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
}`,BA=`#define NORMAL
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
}`,FA=`#define NORMAL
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
}`,HA=`#define PHONG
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
}`,GA=`#define PHONG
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
}`,VA=`#define STANDARD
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
}`,XA=`#define STANDARD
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
}`,kA=`#define TOON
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
}`,qA=`#define TOON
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
}`,YA=`uniform float size;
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
}`,WA=`uniform vec3 diffuse;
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
}`,jA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,KA=`uniform float rotation;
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
}`,QA=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:x1,alphahash_pars_fragment:y1,alphamap_fragment:S1,alphamap_pars_fragment:M1,alphatest_fragment:E1,alphatest_pars_fragment:T1,aomap_fragment:b1,aomap_pars_fragment:A1,batching_pars_vertex:R1,batching_vertex:C1,begin_vertex:w1,beginnormal_vertex:D1,bsdfs:N1,iridescence_fragment:U1,bumpmap_pars_fragment:L1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:P1,clipping_planes_vertex:I1,color_fragment:B1,color_pars_fragment:F1,color_pars_vertex:H1,color_vertex:G1,common:V1,cube_uv_reflection_fragment:X1,defaultnormal_vertex:k1,displacementmap_pars_vertex:q1,displacementmap_vertex:Y1,emissivemap_fragment:W1,emissivemap_pars_fragment:j1,colorspace_fragment:Z1,colorspace_pars_fragment:K1,envmap_fragment:Q1,envmap_common_pars_fragment:J1,envmap_pars_fragment:$1,envmap_pars_vertex:tb,envmap_physical_pars_fragment:fb,envmap_vertex:eb,fog_vertex:nb,fog_pars_vertex:ib,fog_fragment:ab,fog_pars_fragment:sb,gradientmap_pars_fragment:rb,lightmap_pars_fragment:ob,lights_lambert_fragment:lb,lights_lambert_pars_fragment:ub,lights_pars_begin:cb,lights_toon_fragment:hb,lights_toon_pars_fragment:db,lights_phong_fragment:pb,lights_phong_pars_fragment:mb,lights_physical_fragment:gb,lights_physical_pars_fragment:vb,lights_fragment_begin:_b,lights_fragment_maps:xb,lights_fragment_end:yb,logdepthbuf_fragment:Sb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:Eb,logdepthbuf_vertex:Tb,map_fragment:bb,map_pars_fragment:Ab,map_particle_fragment:Rb,map_particle_pars_fragment:Cb,metalnessmap_fragment:wb,metalnessmap_pars_fragment:Db,morphinstance_vertex:Nb,morphcolor_vertex:Ub,morphnormal_vertex:Lb,morphtarget_pars_vertex:Ob,morphtarget_vertex:zb,normal_fragment_begin:Pb,normal_fragment_maps:Ib,normal_pars_fragment:Bb,normal_pars_vertex:Fb,normal_vertex:Hb,normalmap_pars_fragment:Gb,clearcoat_normal_fragment_begin:Vb,clearcoat_normal_fragment_maps:Xb,clearcoat_pars_fragment:kb,iridescence_pars_fragment:qb,opaque_fragment:Yb,packing:Wb,premultiplied_alpha_fragment:jb,project_vertex:Zb,dithering_fragment:Kb,dithering_pars_fragment:Qb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:$b,shadowmap_pars_fragment:tA,shadowmap_pars_vertex:eA,shadowmap_vertex:nA,shadowmask_pars_fragment:iA,skinbase_vertex:aA,skinning_pars_vertex:sA,skinning_vertex:rA,skinnormal_vertex:oA,specularmap_fragment:lA,specularmap_pars_fragment:uA,tonemapping_fragment:cA,tonemapping_pars_fragment:fA,transmission_fragment:hA,transmission_pars_fragment:dA,uv_pars_fragment:pA,uv_pars_vertex:mA,uv_vertex:gA,worldpos_vertex:vA,background_vert:_A,background_frag:xA,backgroundCube_vert:yA,backgroundCube_frag:SA,cube_vert:MA,cube_frag:EA,depth_vert:TA,depth_frag:bA,distanceRGBA_vert:AA,distanceRGBA_frag:RA,equirect_vert:CA,equirect_frag:wA,linedashed_vert:DA,linedashed_frag:NA,meshbasic_vert:UA,meshbasic_frag:LA,meshlambert_vert:OA,meshlambert_frag:zA,meshmatcap_vert:PA,meshmatcap_frag:IA,meshnormal_vert:BA,meshnormal_frag:FA,meshphong_vert:HA,meshphong_frag:GA,meshphysical_vert:VA,meshphysical_frag:XA,meshtoon_vert:kA,meshtoon_frag:qA,points_vert:YA,points_frag:WA,shadow_vert:jA,shadow_frag:ZA,sprite_vert:KA,sprite_frag:QA},Ft={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Wi={basic:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:kn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:kn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:kn([Ft.points,Ft.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:kn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:kn([Ft.common,Ft.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:kn([Ft.sprite,Ft.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:kn([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:kn([Ft.lights,Ft.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Wi.physical={uniforms:kn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const vc={r:0,b:0,g:0},Bs=new Ji,JA=new Je;function $A(o,e,i,s,l,c,h){const d=new Me(0);let m=c===!0?0:1,p,_,g=null,x=0,S=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function A(N){let D=!1;const H=E(N);H===null?y(d,m):H&&H.isColor&&(y(H,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,D){const H=E(D);H&&(H.isCubeTexture||H.mapping===Oc)?(_===void 0&&(_=new bn(new Zs(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:ao(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Bs.copy(D.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(JA.makeRotationFromEuler(Bs)),_.material.toneMapped=Le.getTransfer(H.colorSpace)!==ke,(g!==H||x!==H.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,g=H,x=H.version,S=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(p===void 0&&(p=new bn(new Tl(2,2),new us({name:"BackgroundMaterial",uniforms:ao(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=H,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Le.getTransfer(H.colorSpace)!==ke,H.matrixAutoUpdate===!0&&H.updateMatrix(),p.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||x!==H.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,g=H,x=H.version,S=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function y(N,D){N.getRGB(vc,ny(o)),s.buffers.color.setClear(vc.r,vc.g,vc.b,D,h)}function U(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),m=D,y(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(N){m=N,y(d,m)},render:A,addToRenderList:M,dispose:U}}function tR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(R,V,J,ut,gt){let ct=!1;const Y=g(ut,J,V);c!==Y&&(c=Y,p(c.object)),ct=S(R,ut,J,gt),ct&&E(R,ut,J,gt),gt!==null&&e.update(gt,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,D(R,V,J,ut),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(gt).buffer))}function m(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function g(R,V,J){const ut=J.wireframe===!0;let gt=s[R.id];gt===void 0&&(gt={},s[R.id]=gt);let ct=gt[V.id];ct===void 0&&(ct={},gt[V.id]=ct);let Y=ct[ut];return Y===void 0&&(Y=x(m()),ct[ut]=Y),Y}function x(R){const V=[],J=[],ut=[];for(let gt=0;gt<i;gt++)V[gt]=0,J[gt]=0,ut[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:ut,object:R,attributes:{},index:null}}function S(R,V,J,ut){const gt=c.attributes,ct=V.attributes;let Y=0;const ot=J.getAttributes();for(const j in ot)if(ot[j].location>=0){const Et=gt[j];let Ht=ct[j];if(Ht===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Ht=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Ht=R.instanceColor)),Et===void 0||Et.attribute!==Ht||Ht&&Et.data!==Ht.data)return!0;Y++}return c.attributesNum!==Y||c.index!==ut}function E(R,V,J,ut){const gt={},ct=V.attributes;let Y=0;const ot=J.getAttributes();for(const j in ot)if(ot[j].location>=0){let Et=ct[j];Et===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Et=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Et=R.instanceColor));const Ht={};Ht.attribute=Et,Et&&Et.data&&(Ht.data=Et.data),gt[j]=Ht,Y++}c.attributes=gt,c.attributesNum=Y,c.index=ut}function A(){const R=c.newAttributes;for(let V=0,J=R.length;V<J;V++)R[V]=0}function M(R){y(R,0)}function y(R,V){const J=c.newAttributes,ut=c.enabledAttributes,gt=c.attributeDivisors;J[R]=1,ut[R]===0&&(o.enableVertexAttribArray(R),ut[R]=1),gt[R]!==V&&(o.vertexAttribDivisor(R,V),gt[R]=V)}function U(){const R=c.newAttributes,V=c.enabledAttributes;for(let J=0,ut=V.length;J<ut;J++)V[J]!==R[J]&&(o.disableVertexAttribArray(J),V[J]=0)}function N(R,V,J,ut,gt,ct,Y){Y===!0?o.vertexAttribIPointer(R,V,J,gt,ct):o.vertexAttribPointer(R,V,J,ut,gt,ct)}function D(R,V,J,ut){A();const gt=ut.attributes,ct=J.getAttributes(),Y=V.defaultAttributeValues;for(const ot in ct){const j=ct[ot];if(j.location>=0){let St=gt[ot];if(St===void 0&&(ot==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),ot==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),St!==void 0){const Et=St.normalized,Ht=St.itemSize,ae=e.get(St);if(ae===void 0)continue;const ge=ae.buffer,F=ae.type,dt=ae.bytesPerElement,et=F===o.INT||F===o.UNSIGNED_INT||St.gpuType===jp;if(St.isInterleavedBufferAttribute){const at=St.data,bt=at.stride,rt=St.offset;if(at.isInstancedInterleavedBuffer){for(let pt=0;pt<j.locationSize;pt++)y(j.location+pt,at.meshPerAttribute);R.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<j.locationSize;pt++)M(j.location+pt);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let pt=0;pt<j.locationSize;pt++)N(j.location+pt,Ht/j.locationSize,F,Et,bt*dt,(rt+Ht/j.locationSize*pt)*dt,et)}else{if(St.isInstancedBufferAttribute){for(let at=0;at<j.locationSize;at++)y(j.location+at,St.meshPerAttribute);R.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let at=0;at<j.locationSize;at++)M(j.location+at);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let at=0;at<j.locationSize;at++)N(j.location+at,Ht/j.locationSize,F,Et,Ht*dt,Ht/j.locationSize*at*dt,et)}}else if(Y!==void 0){const Et=Y[ot];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(j.location,Et);break;case 3:o.vertexAttrib3fv(j.location,Et);break;case 4:o.vertexAttrib4fv(j.location,Et);break;default:o.vertexAttrib1fv(j.location,Et)}}}}U()}function H(){P();for(const R in s){const V=s[R];for(const J in V){const ut=V[J];for(const gt in ut)_(ut[gt].object),delete ut[gt];delete V[J]}delete s[R]}}function B(R){if(s[R.id]===void 0)return;const V=s[R.id];for(const J in V){const ut=V[J];for(const gt in ut)_(ut[gt].object),delete ut[gt];delete V[J]}delete s[R.id]}function O(R){for(const V in s){const J=s[V];if(J[R.id]===void 0)continue;const ut=J[R.id];for(const gt in ut)_(ut[gt].object),delete ut[gt];delete J[R.id]}}function P(){C(),h=!0,c!==l&&(c=l,p(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:P,resetDefaultState:C,dispose:H,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:M,disableUnusedAttributes:U}}function eR(o,e,i){let s;function l(p){s=p}function c(p,_){o.drawArrays(s,p,_),i.update(_,s,1)}function h(p,_,g){g!==0&&(o.drawArraysInstanced(s,p,_,g),i.update(_,s,g))}function d(p,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,_,0,g);let S=0;for(let E=0;E<g;E++)S+=_[E];i.update(S,s,1)}function m(p,_,g,x){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)h(p[E],_[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(s,p,0,_,0,x,0,g);let E=0;for(let A=0;A<g;A++)E+=_[A]*x[A];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function nR(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Li&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const P=O===yl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Qi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ma&&!P)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:H,maxSamples:B}}function iR(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Hs,d=new me,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const S=g.length!==0||x||s!==0||l;return l=x,s=g.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,S){const E=g.clippingPlanes,A=g.clipIntersection,M=g.clipShadows,y=o.get(g);if(!l||E===null||E.length===0||c&&!M)c?_(null):p();else{const U=c?0:s,N=U*4;let D=y.clippingState||null;m.value=D,D=_(E,x,N,S);for(let H=0;H!==N;++H)D[H]=i[H];y.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(g,x,S,E){const A=g!==null?g.length:0;let M=null;if(A!==0){if(M=m.value,E!==!0||M===null){const y=S+A*4,U=x.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let N=0,D=S;N!==A;++N,D+=4)h.copy(g[N]).applyMatrix4(U,d),h.normal.toArray(M,D),M[D+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}function aR(o){let e=new WeakMap;function i(h,d){return d===up?h.mapping=eo:d===cp&&(h.mapping=no),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===up||d===cp)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new GT(m.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const Qr=4,ux=[.125,.215,.35,.446,.526,.582],Xs=20,Wd=new py,cx=new Me;let jd=null,Zd=0,Kd=0,Qd=!1;const Gs=(1+Math.sqrt(5))/2,Zr=1/Gs,fx=[new k(-Gs,Zr,0),new k(Gs,Zr,0),new k(-Zr,0,Gs),new k(Zr,0,Gs),new k(0,Gs,-Zr),new k(0,Gs,Zr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],sR=new k;class hx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=sR}=c;jd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jd,Zd,Kd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,_c(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===eo||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:yl,format:Li,colorSpace:io,depthBuffer:!1},l=dx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dx(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rR(c)),this._blurMaterial=oR(c,e,i)}return l}_compileMaterial(e){const i=new bn(this._lodPlanes[0],e);this._renderer.compile(i,Wd)}_sceneToCubeUV(e,i,s,l,c){const m=new Kn(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,S=g.toneMapping;g.getClearColor(cx),g.toneMapping=os,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const A=new $x({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),M=new bn(new Zs,A);let y=!1;const U=e.background;U?U.isColor&&(A.color.copy(U),e.background=null,y=!0):(A.color.copy(cx),y=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+_[N],c.y,c.z)):D===1?(m.up.set(0,0,p[N]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+_[N],c.z)):(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+_[N]));const H=this._cubeSize;_c(l,D*H,N>2?H:0,H,H),g.setRenderTarget(l),y&&g.render(M,m),g.render(e,m)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=S,g.autoClear=x,e.background=U}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===eo||e.mapping===no;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=px());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new bn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;_c(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,Wd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=fx[(l-c-1)%fx.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new bn(this._lodPlanes[l],p),x=p.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Xs-1),A=c/E,M=isFinite(c)?1+Math.floor(_*A):Xs;M>Xs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Xs}`);const y=[];let U=0;for(let O=0;O<Xs;++O){const P=O/A,C=Math.exp(-P*P/2);y.push(C),O===0?U+=C:O<M&&(U+=2*C)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=E,x.mipInt.value=N-s;const D=this._sizeLods[l],H=3*D*(l>N-Qr?l-N+Qr:0),B=4*(this._cubeSize-D);_c(i,H,B,3*D,2*D),m.setRenderTarget(i),m.render(g,Wd)}}function rR(o){const e=[],i=[],s=[];let l=o;const c=o-Qr+1+ux.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-Qr?m=ux[h-o+Qr-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),_=-p,g=1+p,x=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,E=6,A=3,M=2,y=1,U=new Float32Array(A*E*S),N=new Float32Array(M*E*S),D=new Float32Array(y*E*S);for(let B=0;B<S;B++){const O=B%3*2/3-1,P=B>2?0:-1,C=[O,P,0,O+2/3,P,0,O+2/3,P+1,0,O,P,0,O+2/3,P+1,0,O,P+1,0];U.set(C,A*E*B),N.set(x,M*E*B);const R=[B,B,B,B,B,B];D.set(R,y*E*B)}const H=new In;H.setAttribute("position",new Mi(U,A)),H.setAttribute("uv",new Mi(N,M)),H.setAttribute("faceIndex",new Mi(D,y)),e.push(H),l>Qr&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function dx(o,e,i){const s=new Ws(o,e,i);return s.texture.mapping=Oc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function _c(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function oR(o,e,i){const s=new Float32Array(Xs),l=new k(0,1,0);return new us({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:um(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function px(){return new us({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:um(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function mx(){return new us({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function um(){return`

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
	`}function lR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===up||m===cp,_=m===eo||m===no;if(p||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new hx(o)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return p&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new hx(o)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let m=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function uR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&xl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function cR(o,e,i,s){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const S=c.get(x);S&&(e.remove(S),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(g){const x=g.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function p(g){const x=[],S=g.index,E=g.attributes.position;let A=0;if(S!==null){const U=S.array;A=S.version;for(let N=0,D=U.length;N<D;N+=3){const H=U[N+0],B=U[N+1],O=U[N+2];x.push(H,B,B,O,O,H)}}else if(E!==void 0){const U=E.array;A=E.version;for(let N=0,D=U.length/3-1;N<D;N+=3){const H=N+0,B=N+1,O=N+2;x.push(H,B,B,O,O,H)}}else return;const M=new(Kx(x)?ey:ty)(x,1);M.version=A;const y=c.get(g);y&&e.remove(y),c.set(g,M)}function _(g){const x=c.get(g);if(x){const S=g.index;S!==null&&x.version<S.version&&p(g)}else p(g);return c.get(g)}return{get:d,update:m,getWireframeAttribute:_}}function fR(o,e,i){let s;function l(x){s=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function m(x,S){o.drawElements(s,S,c,x*h),i.update(S,s,1)}function p(x,S,E){E!==0&&(o.drawElementsInstanced(s,S,c,x*h,E),i.update(S,s,E))}function _(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,x,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function g(x,S,E,A){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)p(x[y]/h,S[y],A[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,x,0,A,0,E);let y=0;for(let U=0;U<E;U++)y+=S[U]*A[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function hR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function dR(o,e,i){const s=new WeakMap,l=new qe;function c(h,d,m){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let R=function(){P.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var S=R;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),M===!0&&(D=3);let H=d.attributes.position.count*D,B=1;H>e.maxTextureSize&&(B=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const O=new Float32Array(H*B*4*g),P=new Qx(O,H,B,g);P.type=Ma,P.needsUpdate=!0;const C=D*4;for(let V=0;V<g;V++){const J=y[V],ut=U[V],gt=N[V],ct=H*B*4*V;for(let Y=0;Y<J.count;Y++){const ot=Y*C;E===!0&&(l.fromBufferAttribute(J,Y),O[ct+ot+0]=l.x,O[ct+ot+1]=l.y,O[ct+ot+2]=l.z,O[ct+ot+3]=0),A===!0&&(l.fromBufferAttribute(ut,Y),O[ct+ot+4]=l.x,O[ct+ot+5]=l.y,O[ct+ot+6]=l.z,O[ct+ot+7]=0),M===!0&&(l.fromBufferAttribute(gt,Y),O[ct+ot+8]=l.x,O[ct+ot+9]=l.y,O[ct+ot+10]=l.z,O[ct+ot+11]=gt.itemSize===4?l.w:1)}}x={count:g,texture:P,size:new oe(H,B)},s.set(d,x),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<p.length;M++)E+=p[M];const A=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function pR(o,e,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,_=m.geometry,g=e.get(m,_);if(l.get(g)!==p&&(e.update(g),l.set(g,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return g}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const vy=new Jn,gx=new ly(1,1),_y=new Qx,xy=new TT,yy=new ay,vx=[],_x=[],xx=new Float32Array(16),yx=new Float32Array(9),Sx=new Float32Array(4);function oo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=vx[l];if(c===void 0&&(c=new Float32Array(l),vx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function xn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Bc(o,e){let i=_x[e];i===void 0&&(i=new Int32Array(e),_x[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function mR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function xR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;Sx.set(s),o.uniformMatrix2fv(this.addr,!1,Sx),yn(i,s)}}function yR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;yx.set(s),o.uniformMatrix3fv(this.addr,!1,yx),yn(i,s)}}function SR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(xn(i,s))return;xx.set(s),o.uniformMatrix4fv(this.addr,!1,xx),yn(i,s)}}function MR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function TR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function AR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function DR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(gx.compareFunction=Zx,c=gx):c=vy,i.setTexture2D(e||c,l)}function NR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||xy,l)}function UR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||yy,l)}function LR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||_y,l)}function OR(o){switch(o){case 5126:return mR;case 35664:return gR;case 35665:return vR;case 35666:return _R;case 35674:return xR;case 35675:return yR;case 35676:return SR;case 5124:case 35670:return MR;case 35667:case 35671:return ER;case 35668:case 35672:return TR;case 35669:case 35673:return bR;case 5125:return AR;case 36294:return RR;case 36295:return CR;case 36296:return wR;case 35678:case 36198:case 36298:case 36306:case 35682:return DR;case 35679:case 36299:case 36307:return NR;case 35680:case 36300:case 36308:case 36293:return UR;case 36289:case 36303:case 36311:case 36292:return LR}}function zR(o,e){o.uniform1fv(this.addr,e)}function PR(o,e){const i=oo(e,this.size,2);o.uniform2fv(this.addr,i)}function IR(o,e){const i=oo(e,this.size,3);o.uniform3fv(this.addr,i)}function BR(o,e){const i=oo(e,this.size,4);o.uniform4fv(this.addr,i)}function FR(o,e){const i=oo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function HR(o,e){const i=oo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function GR(o,e){const i=oo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function VR(o,e){o.uniform1iv(this.addr,e)}function XR(o,e){o.uniform2iv(this.addr,e)}function kR(o,e){o.uniform3iv(this.addr,e)}function qR(o,e){o.uniform4iv(this.addr,e)}function YR(o,e){o.uniform1uiv(this.addr,e)}function WR(o,e){o.uniform2uiv(this.addr,e)}function jR(o,e){o.uniform3uiv(this.addr,e)}function ZR(o,e){o.uniform4uiv(this.addr,e)}function KR(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||vy,c[h])}function QR(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||xy,c[h])}function JR(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||yy,c[h])}function $R(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);xn(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||_y,c[h])}function t2(o){switch(o){case 5126:return zR;case 35664:return PR;case 35665:return IR;case 35666:return BR;case 35674:return FR;case 35675:return HR;case 35676:return GR;case 5124:case 35670:return VR;case 35667:case 35671:return XR;case 35668:case 35672:return kR;case 35669:case 35673:return qR;case 5125:return YR;case 36294:return WR;case 36295:return jR;case 36296:return ZR;case 35678:case 36198:case 36298:case 36306:case 35682:return KR;case 35679:case 36299:case 36307:return QR;case 35680:case 36300:case 36308:case 36293:return JR;case 36289:case 36303:case 36311:case 36292:return $R}}class e2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=OR(i.type)}}class n2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=t2(i.type)}}class i2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const Jd=/(\w+)(\])?(\[|\.)?/g;function Mx(o,e){o.seq.push(e),o.map[e.id]=e}function a2(o,e,i){const s=o.name,l=s.length;for(Jd.lastIndex=0;;){const c=Jd.exec(s),h=Jd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){Mx(i,p===void 0?new e2(d,o,e):new n2(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new i2(d),Mx(i,g)),i=g}}}class Ac{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);a2(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Ex(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const s2=37297;let r2=0;function o2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Tx=new me;function l2(o){Le._getMatrix(Tx,Le.workingColorSpace,o);const e=`mat3( ${Tx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Rc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function bx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+o2(o.getShaderSource(e),d)}else return c}function u2(o,e){const i=l2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function c2(o,e){let i;switch(e){case IE:i="Linear";break;case BE:i="Reinhard";break;case FE:i="Cineon";break;case Bx:i="ACESFilmic";break;case GE:i="AgX";break;case VE:i="Neutral";break;case HE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xc=new k;function f2(){Le.getLuminanceCoefficients(xc);const o=xc.x.toFixed(4),e=xc.y.toFixed(4),i=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function d2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function p2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function ol(o){return o!==""}function Ax(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(o){return o.replace(m2,v2)}const g2=new Map;function v2(o,e){let i=ve[e];if(i===void 0){const s=g2.get(e);if(s!==void 0)i=ve[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return qp(i)}const _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(o){return o.replace(_2,x2)}function x2(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function wx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function y2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===zx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Px?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ya&&(e="SHADOWMAP_TYPE_VSM"),e}function S2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case eo:case no:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M2(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function E2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Ix:e="ENVMAP_BLENDING_MULTIPLY";break;case zE:e="ENVMAP_BLENDING_MIX";break;case PE:e="ENVMAP_BLENDING_ADD";break}return e}function T2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function b2(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=y2(i),p=S2(i),_=M2(i),g=E2(i),x=T2(i),S=h2(i),E=d2(c),A=l.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ol).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ol).join(`
`),y.length>0&&(y+=`
`)):(M=[wx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),y=[wx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==os?"#define TONE_MAPPING":"",i.toneMapping!==os?ve.tonemapping_pars_fragment:"",i.toneMapping!==os?c2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,u2("linearToOutputTexel",i.outputColorSpace),f2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ol).join(`
`)),h=qp(h),h=Ax(h,i),h=Rx(h,i),d=qp(d),d=Ax(d,i),d=Rx(d,i),h=Cx(h),d=Cx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===N_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===N_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=U+M+h,D=U+y+d,H=Ex(l,l.VERTEX_SHADER,N),B=Ex(l,l.FRAGMENT_SHADER,D);l.attachShader(A,H),l.attachShader(A,B),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(V){if(o.debug.checkShaderErrors){const J=l.getProgramInfoLog(A)||"",ut=l.getShaderInfoLog(H)||"",gt=l.getShaderInfoLog(B)||"",ct=J.trim(),Y=ut.trim(),ot=gt.trim();let j=!0,St=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(j=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,H,B);else{const Et=bx(l,H,"vertex"),Ht=bx(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ct+`
`+Et+`
`+Ht)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(Y===""||ot==="")&&(St=!1);St&&(V.diagnostics={runnable:j,programLog:ct,vertexShader:{log:Y,prefix:M},fragmentShader:{log:ot,prefix:y}})}l.deleteShader(H),l.deleteShader(B),P=new Ac(l,A),C=p2(l,A)}let P;this.getUniforms=function(){return P===void 0&&O(this),P};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,s2)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=r2++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=H,this.fragmentShader=B,this}let A2=0;class R2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new C2(e),i.set(e,s)),s}}class C2{constructor(e){this.id=A2++,this.code=e,this.usedTimes=0}}function w2(o,e,i,s,l,c,h){const d=new nm,m=new R2,p=new Set,_=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return p.add(C),C===0?"uv":`uv${C}`}function M(C,R,V,J,ut){const gt=J.fog,ct=ut.geometry,Y=C.isMeshStandardMaterial?J.environment:null,ot=(C.isMeshStandardMaterial?i:e).get(C.envMap||Y),j=ot&&ot.mapping===Oc?ot.image.height:null,St=E[C.type];C.precision!==null&&(S=l.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const Et=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ht=Et!==void 0?Et.length:0;let ae=0;ct.morphAttributes.position!==void 0&&(ae=1),ct.morphAttributes.normal!==void 0&&(ae=2),ct.morphAttributes.color!==void 0&&(ae=3);let ge,F,dt,et;if(St){const Ae=Wi[St];ge=Ae.vertexShader,F=Ae.fragmentShader}else ge=C.vertexShader,F=C.fragmentShader,m.update(C),dt=m.getVertexShaderID(C),et=m.getFragmentShaderID(C);const at=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),rt=ut.isInstancedMesh===!0,pt=ut.isBatchedMesh===!0,G=!!C.map,mt=!!C.matcap,z=!!ot,$t=!!C.aoMap,Kt=!!C.lightMap,zt=!!C.bumpMap,Dt=!!C.normalMap,te=!!C.displacementMap,Vt=!!C.emissiveMap,ue=!!C.metalnessMap,Ye=!!C.roughnessMap,je=C.anisotropy>0,L=C.clearcoat>0,b=C.dispersion>0,st=C.iridescence>0,xt=C.sheen>0,Tt=C.transmission>0,vt=je&&!!C.anisotropyMap,qt=L&&!!C.clearcoatMap,Nt=L&&!!C.clearcoatNormalMap,Zt=L&&!!C.clearcoatRoughnessMap,Jt=st&&!!C.iridescenceMap,Ct=st&&!!C.iridescenceThicknessMap,Pt=xt&&!!C.sheenColorMap,re=xt&&!!C.sheenRoughnessMap,Qt=!!C.specularMap,It=!!C.specularColorMap,he=!!C.specularIntensityMap,q=Tt&&!!C.transmissionMap,wt=Tt&&!!C.thicknessMap,Lt=!!C.gradientMap,kt=!!C.alphaMap,At=C.alphaTest>0,Mt=!!C.alphaHash,jt=!!C.extensions;let fe=os;C.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(fe=o.toneMapping);const Ve={shaderID:St,shaderType:C.type,shaderName:C.name,vertexShader:ge,fragmentShader:F,defines:C.defines,customVertexShaderID:dt,customFragmentShaderID:et,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:pt,batchingColor:pt&&ut._colorsTexture!==null,instancing:rt,instancingColor:rt&&ut.instanceColor!==null,instancingMorph:rt&&ut.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:io,alphaToCoverage:!!C.alphaToCoverage,map:G,matcap:mt,envMap:z,envMapMode:z&&ot.mapping,envMapCubeUVHeight:j,aoMap:$t,lightMap:Kt,bumpMap:zt,normalMap:Dt,displacementMap:x&&te,emissiveMap:Vt,normalMapObjectSpace:Dt&&C.normalMapType===YE,normalMapTangentSpace:Dt&&C.normalMapType===jx,metalnessMap:ue,roughnessMap:Ye,anisotropy:je,anisotropyMap:vt,clearcoat:L,clearcoatMap:qt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Zt,dispersion:b,iridescence:st,iridescenceMap:Jt,iridescenceThicknessMap:Ct,sheen:xt,sheenColorMap:Pt,sheenRoughnessMap:re,specularMap:Qt,specularColorMap:It,specularIntensityMap:he,transmission:Tt,transmissionMap:q,thicknessMap:wt,gradientMap:Lt,opaque:C.transparent===!1&&C.blending===Jr&&C.alphaToCoverage===!1,alphaMap:kt,alphaTest:At,alphaHash:Mt,combine:C.combine,mapUv:G&&A(C.map.channel),aoMapUv:$t&&A(C.aoMap.channel),lightMapUv:Kt&&A(C.lightMap.channel),bumpMapUv:zt&&A(C.bumpMap.channel),normalMapUv:Dt&&A(C.normalMap.channel),displacementMapUv:te&&A(C.displacementMap.channel),emissiveMapUv:Vt&&A(C.emissiveMap.channel),metalnessMapUv:ue&&A(C.metalnessMap.channel),roughnessMapUv:Ye&&A(C.roughnessMap.channel),anisotropyMapUv:vt&&A(C.anisotropyMap.channel),clearcoatMapUv:qt&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:re&&A(C.sheenRoughnessMap.channel),specularMapUv:Qt&&A(C.specularMap.channel),specularColorMapUv:It&&A(C.specularColorMap.channel),specularIntensityMapUv:he&&A(C.specularIntensityMap.channel),transmissionMapUv:q&&A(C.transmissionMap.channel),thicknessMapUv:wt&&A(C.thicknessMap.channel),alphaMapUv:kt&&A(C.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Dt||je),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:ut.isPoints===!0&&!!ct.attributes.uv&&(G||kt),fog:!!gt,useFog:C.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:bt,skinning:ut.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ae,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:G&&C.map.isVideoTexture===!0&&Le.getTransfer(C.map.colorSpace)===ke,decodeVideoTextureEmissive:Vt&&C.emissiveMap.isVideoTexture===!0&&Le.getTransfer(C.emissiveMap.colorSpace)===ke,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Sa,flipSided:C.side===Qn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:jt&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&C.extensions.multiDraw===!0||pt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Ve.vertexUv1s=p.has(1),Ve.vertexUv2s=p.has(2),Ve.vertexUv3s=p.has(3),p.clear(),Ve}function y(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const V in C.defines)R.push(V),R.push(C.defines[V]);return C.isRawShaderMaterial===!1&&(U(R,C),N(R,C),R.push(o.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function U(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function N(C,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),C.push(d.mask)}function D(C){const R=E[C.type];let V;if(R){const J=Wi[R];V=IT.clone(J.uniforms)}else V=C.uniforms;return V}function H(C,R){let V;for(let J=0,ut=_.length;J<ut;J++){const gt=_[J];if(gt.cacheKey===R){V=gt,++V.usedTimes;break}}return V===void 0&&(V=new b2(o,R,C,c),_.push(V)),V}function B(C){if(--C.usedTimes===0){const R=_.indexOf(C);_[R]=_[_.length-1],_.pop(),C.destroy()}}function O(C){m.remove(C)}function P(){m.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:D,acquireProgram:H,releaseProgram:B,releaseShaderCache:O,programs:_,dispose:P}}function D2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function N2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Dx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Nx(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(g,x,S,E,A,M){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:x,material:S,groupOrder:E,renderOrder:g.renderOrder,z:A,group:M},o[e]=y):(y.id=g.id,y.object=g,y.geometry=x,y.material=S,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=A,y.group=M),e++,y}function d(g,x,S,E,A,M){const y=h(g,x,S,E,A,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function m(g,x,S,E,A,M){const y=h(g,x,S,E,A,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function p(g,x){i.length>1&&i.sort(g||N2),s.length>1&&s.sort(x||Dx),l.length>1&&l.sort(x||Dx)}function _(){for(let g=e,x=o.length;g<x;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:m,finish:_,sort:p}}function U2(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new Nx,o.set(s,[h])):l>=c.length?(h=new Nx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function L2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new k,color:new Me};break;case"SpotLight":i={position:new k,direction:new k,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new k,halfWidth:new k,halfHeight:new k};break}return o[e.id]=i,i}}}function O2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let z2=0;function P2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function I2(o){const e=new L2,i=O2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new k);const l=new k,c=new Je,h=new Je;function d(p){let _=0,g=0,x=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let S=0,E=0,A=0,M=0,y=0,U=0,N=0,D=0,H=0,B=0,O=0;p.sort(P2);for(let C=0,R=p.length;C<R;C++){const V=p[C],J=V.color,ut=V.intensity,gt=V.distance,ct=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=J.r*ut,g+=J.g*ut,x+=J.b*ut;else if(V.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(V.sh.coefficients[Y],ut);O++}else if(V.isDirectionalLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ot=V.shadow,j=i.get(V);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,s.directionalShadow[S]=j,s.directionalShadowMap[S]=ct,s.directionalShadowMatrix[S]=V.shadow.matrix,U++}s.directional[S]=Y,S++}else if(V.isSpotLight){const Y=e.get(V);Y.position.setFromMatrixPosition(V.matrixWorld),Y.color.copy(J).multiplyScalar(ut),Y.distance=gt,Y.coneCos=Math.cos(V.angle),Y.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Y.decay=V.decay,s.spot[A]=Y;const ot=V.shadow;if(V.map&&(s.spotLightMap[H]=V.map,H++,ot.updateMatrices(V),V.castShadow&&B++),s.spotLightMatrix[A]=ot.matrix,V.castShadow){const j=i.get(V);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,s.spotShadow[A]=j,s.spotShadowMap[A]=ct,D++}A++}else if(V.isRectAreaLight){const Y=e.get(V);Y.color.copy(J).multiplyScalar(ut),Y.halfWidth.set(V.width*.5,0,0),Y.halfHeight.set(0,V.height*.5,0),s.rectArea[M]=Y,M++}else if(V.isPointLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),Y.distance=V.distance,Y.decay=V.decay,V.castShadow){const ot=V.shadow,j=i.get(V);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,s.pointShadow[E]=j,s.pointShadowMap[E]=ct,s.pointShadowMatrix[E]=V.shadow.matrix,N++}s.point[E]=Y,E++}else if(V.isHemisphereLight){const Y=e.get(V);Y.skyColor.copy(V.color).multiplyScalar(ut),Y.groundColor.copy(V.groundColor).multiplyScalar(ut),s.hemi[y]=Y,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=x;const P=s.hash;(P.directionalLength!==S||P.pointLength!==E||P.spotLength!==A||P.rectAreaLength!==M||P.hemiLength!==y||P.numDirectionalShadows!==U||P.numPointShadows!==N||P.numSpotShadows!==D||P.numSpotMaps!==H||P.numLightProbes!==O)&&(s.directional.length=S,s.spot.length=A,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+H-B,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=O,P.directionalLength=S,P.pointLength=E,P.spotLength=A,P.rectAreaLength=M,P.hemiLength=y,P.numDirectionalShadows=U,P.numPointShadows=N,P.numSpotShadows=D,P.numSpotMaps=H,P.numLightProbes=O,s.version=z2++)}function m(p,_){let g=0,x=0,S=0,E=0,A=0;const M=_.matrixWorldInverse;for(let y=0,U=p.length;y<U;y++){const N=p[y];if(N.isDirectionalLight){const D=s.directional[g];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),g++}else if(N.isSpotLight){const D=s.spot[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const D=s.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),A++}}}return{setup:d,setupView:m,state:s}}function Ux(o){const e=new I2(o),i=[],s=[];function l(_){p.camera=_,i.length=0,s.length=0}function c(_){i.push(_)}function h(_){s.push(_)}function d(){e.setup(i)}function m(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:h}}function B2(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Ux(o),e.set(l,[d])):c>=h.length?(d=new Ux(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`;function G2(o,e,i){let s=new im;const l=new oe,c=new oe,h=new qe,d=new u1({depthPacking:qE}),m=new c1,p={},_=i.maxTextureSize,g={[ls]:Qn,[Qn]:ls,[Sa]:Sa},x=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:F2,fragmentShader:H2}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new In;E.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new bn(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zx;let y=this.type;this.render=function(B,O,P){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const C=o.getRenderTarget(),R=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),J=o.state;J.setBlending(rs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ut=y!==ya&&this.type===ya,gt=y===ya&&this.type!==ya;for(let ct=0,Y=B.length;ct<Y;ct++){const ot=B[ct],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;l.copy(j.mapSize);const St=j.getFrameExtents();if(l.multiply(St),c.copy(j.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/St.x),l.x=c.x*St.x,j.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/St.y),l.y=c.y*St.y,j.mapSize.y=c.y)),j.map===null||ut===!0||gt===!0){const Ht=this.type!==ya?{minFilter:Oi,magFilter:Oi}:{};j.map!==null&&j.map.dispose(),j.map=new Ws(l.x,l.y,Ht),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}o.setRenderTarget(j.map),o.clear();const Et=j.getViewportCount();for(let Ht=0;Ht<Et;Ht++){const ae=j.getViewport(Ht);h.set(c.x*ae.x,c.y*ae.y,c.x*ae.z,c.y*ae.w),J.viewport(h),j.updateMatrices(ot,Ht),s=j.getFrustum(),D(O,P,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===ya&&U(j,P),j.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(C,R,V)};function U(B,O){const P=e.update(A);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Ws(l.x,l.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(O,null,P,x,A,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(O,null,P,S,A,null)}function N(B,O,P,C){let R=null;const V=P.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(V!==void 0)R=V;else if(R=P.isPointLight===!0?m:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const J=R.uuid,ut=O.uuid;let gt=p[J];gt===void 0&&(gt={},p[J]=gt);let ct=gt[ut];ct===void 0&&(ct=R.clone(),gt[ut]=ct,O.addEventListener("dispose",H)),R=ct}if(R.visible=O.visible,R.wireframe=O.wireframe,C===ya?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:g[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,P.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const J=o.properties.get(R);J.light=P}return R}function D(B,O,P,C,R){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&R===ya)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,B.matrixWorld);const ut=e.update(B),gt=B.material;if(Array.isArray(gt)){const ct=ut.groups;for(let Y=0,ot=ct.length;Y<ot;Y++){const j=ct[Y],St=gt[j.materialIndex];if(St&&St.visible){const Et=N(B,St,C,R);B.onBeforeShadow(o,B,O,P,ut,Et,j),o.renderBufferDirect(P,null,ut,Et,B,j),B.onAfterShadow(o,B,O,P,ut,Et,j)}}}else if(gt.visible){const ct=N(B,gt,C,R);B.onBeforeShadow(o,B,O,P,ut,ct,null),o.renderBufferDirect(P,null,ut,ct,B,null),B.onAfterShadow(o,B,O,P,ut,ct,null)}}const J=B.children;for(let ut=0,gt=J.length;ut<gt;ut++)D(J[ut],O,P,C,R)}function H(B){B.target.removeEventListener("dispose",H);for(const P in p){const C=p[P],R=B.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const V2={[np]:ip,[ap]:op,[sp]:lp,[to]:rp,[ip]:np,[op]:ap,[lp]:sp,[rp]:to};function X2(o,e){function i(){let q=!1;const wt=new qe;let Lt=null;const kt=new qe(0,0,0,0);return{setMask:function(At){Lt!==At&&!q&&(o.colorMask(At,At,At,At),Lt=At)},setLocked:function(At){q=At},setClear:function(At,Mt,jt,fe,Ve){Ve===!0&&(At*=fe,Mt*=fe,jt*=fe),wt.set(At,Mt,jt,fe),kt.equals(wt)===!1&&(o.clearColor(At,Mt,jt,fe),kt.copy(wt))},reset:function(){q=!1,Lt=null,kt.set(-1,0,0,0)}}}function s(){let q=!1,wt=!1,Lt=null,kt=null,At=null;return{setReversed:function(Mt){if(wt!==Mt){const jt=e.get("EXT_clip_control");Mt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),wt=Mt;const fe=At;At=null,this.setClear(fe)}},getReversed:function(){return wt},setTest:function(Mt){Mt?at(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(Mt){Lt!==Mt&&!q&&(o.depthMask(Mt),Lt=Mt)},setFunc:function(Mt){if(wt&&(Mt=V2[Mt]),kt!==Mt){switch(Mt){case np:o.depthFunc(o.NEVER);break;case ip:o.depthFunc(o.ALWAYS);break;case ap:o.depthFunc(o.LESS);break;case to:o.depthFunc(o.LEQUAL);break;case sp:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case op:o.depthFunc(o.GREATER);break;case lp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=Mt}},setLocked:function(Mt){q=Mt},setClear:function(Mt){At!==Mt&&(wt&&(Mt=1-Mt),o.clearDepth(Mt),At=Mt)},reset:function(){q=!1,Lt=null,kt=null,At=null,wt=!1}}}function l(){let q=!1,wt=null,Lt=null,kt=null,At=null,Mt=null,jt=null,fe=null,Ve=null;return{setTest:function(Ae){q||(Ae?at(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Ae){wt!==Ae&&!q&&(o.stencilMask(Ae),wt=Ae)},setFunc:function(Ae,en,mn){(Lt!==Ae||kt!==en||At!==mn)&&(o.stencilFunc(Ae,en,mn),Lt=Ae,kt=en,At=mn)},setOp:function(Ae,en,mn){(Mt!==Ae||jt!==en||fe!==mn)&&(o.stencilOp(Ae,en,mn),Mt=Ae,jt=en,fe=mn)},setLocked:function(Ae){q=Ae},setClear:function(Ae){Ve!==Ae&&(o.clearStencil(Ae),Ve=Ae)},reset:function(){q=!1,wt=null,Lt=null,kt=null,At=null,Mt=null,jt=null,fe=null,Ve=null}}}const c=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let _={},g={},x=new WeakMap,S=[],E=null,A=!1,M=null,y=null,U=null,N=null,D=null,H=null,B=null,O=new Me(0,0,0),P=0,C=!1,R=null,V=null,J=null,ut=null,gt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ot=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=ot>=2);let St=null,Et={};const Ht=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),ge=new qe().fromArray(Ht),F=new qe().fromArray(ae);function dt(q,wt,Lt,kt){const At=new Uint8Array(4),Mt=o.createTexture();o.bindTexture(q,Mt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<Lt;jt++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(wt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Mt}const et={};et[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),et[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),et[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),at(o.DEPTH_TEST),h.setFunc(to),zt(!1),Dt(b_),at(o.CULL_FACE),$t(rs);function at(q){_[q]!==!0&&(o.enable(q),_[q]=!0)}function bt(q){_[q]!==!1&&(o.disable(q),_[q]=!1)}function rt(q,wt){return g[q]!==wt?(o.bindFramebuffer(q,wt),g[q]=wt,q===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=wt),q===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function pt(q,wt){let Lt=S,kt=!1;if(q){Lt=x.get(wt),Lt===void 0&&(Lt=[],x.set(wt,Lt));const At=q.textures;if(Lt.length!==At.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let Mt=0,jt=At.length;Mt<jt;Mt++)Lt[Mt]=o.COLOR_ATTACHMENT0+Mt;Lt.length=At.length,kt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Lt)}function G(q){return E!==q?(o.useProgram(q),E=q,!0):!1}const mt={[Vs]:o.FUNC_ADD,[_E]:o.FUNC_SUBTRACT,[xE]:o.FUNC_REVERSE_SUBTRACT};mt[yE]=o.MIN,mt[SE]=o.MAX;const z={[ME]:o.ZERO,[EE]:o.ONE,[TE]:o.SRC_COLOR,[tp]:o.SRC_ALPHA,[DE]:o.SRC_ALPHA_SATURATE,[CE]:o.DST_COLOR,[AE]:o.DST_ALPHA,[bE]:o.ONE_MINUS_SRC_COLOR,[ep]:o.ONE_MINUS_SRC_ALPHA,[wE]:o.ONE_MINUS_DST_COLOR,[RE]:o.ONE_MINUS_DST_ALPHA,[NE]:o.CONSTANT_COLOR,[UE]:o.ONE_MINUS_CONSTANT_COLOR,[LE]:o.CONSTANT_ALPHA,[OE]:o.ONE_MINUS_CONSTANT_ALPHA};function $t(q,wt,Lt,kt,At,Mt,jt,fe,Ve,Ae){if(q===rs){A===!0&&(bt(o.BLEND),A=!1);return}if(A===!1&&(at(o.BLEND),A=!0),q!==vE){if(q!==M||Ae!==C){if((y!==Vs||D!==Vs)&&(o.blendEquation(o.FUNC_ADD),y=Vs,D=Vs),Ae)switch(q){case Jr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case A_:o.blendFunc(o.ONE,o.ONE);break;case R_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case C_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Jr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case A_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case R_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}U=null,N=null,H=null,B=null,O.set(0,0,0),P=0,M=q,C=Ae}return}At=At||wt,Mt=Mt||Lt,jt=jt||kt,(wt!==y||At!==D)&&(o.blendEquationSeparate(mt[wt],mt[At]),y=wt,D=At),(Lt!==U||kt!==N||Mt!==H||jt!==B)&&(o.blendFuncSeparate(z[Lt],z[kt],z[Mt],z[jt]),U=Lt,N=kt,H=Mt,B=jt),(fe.equals(O)===!1||Ve!==P)&&(o.blendColor(fe.r,fe.g,fe.b,Ve),O.copy(fe),P=Ve),M=q,C=!1}function Kt(q,wt){q.side===Sa?bt(o.CULL_FACE):at(o.CULL_FACE);let Lt=q.side===Qn;wt&&(Lt=!Lt),zt(Lt),q.blending===Jr&&q.transparent===!1?$t(rs):$t(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),h.setFunc(q.depthFunc),h.setTest(q.depthTest),h.setMask(q.depthWrite),c.setMask(q.colorWrite);const kt=q.stencilWrite;d.setTest(kt),kt&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Vt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function zt(q){R!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),R=q)}function Dt(q){q!==mE?(at(o.CULL_FACE),q!==V&&(q===b_?o.cullFace(o.BACK):q===gE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),V=q}function te(q){q!==J&&(Y&&o.lineWidth(q),J=q)}function Vt(q,wt,Lt){q?(at(o.POLYGON_OFFSET_FILL),(ut!==wt||gt!==Lt)&&(o.polygonOffset(wt,Lt),ut=wt,gt=Lt)):bt(o.POLYGON_OFFSET_FILL)}function ue(q){q?at(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function Ye(q){q===void 0&&(q=o.TEXTURE0+ct-1),St!==q&&(o.activeTexture(q),St=q)}function je(q,wt,Lt){Lt===void 0&&(St===null?Lt=o.TEXTURE0+ct-1:Lt=St);let kt=Et[Lt];kt===void 0&&(kt={type:void 0,texture:void 0},Et[Lt]=kt),(kt.type!==q||kt.texture!==wt)&&(St!==Lt&&(o.activeTexture(Lt),St=Lt),o.bindTexture(q,wt||et[q]),kt.type=q,kt.texture=wt)}function L(){const q=Et[St];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{o.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{o.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{o.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{o.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{o.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{o.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Jt(){try{o.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{o.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(q){ge.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),ge.copy(q))}function re(q){F.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),F.copy(q))}function Qt(q,wt){let Lt=p.get(wt);Lt===void 0&&(Lt=new WeakMap,p.set(wt,Lt));let kt=Lt.get(q);kt===void 0&&(kt=o.getUniformBlockIndex(wt,q.name),Lt.set(q,kt))}function It(q,wt){const kt=p.get(wt).get(q);m.get(wt)!==kt&&(o.uniformBlockBinding(wt,kt,q.__bindingPointIndex),m.set(wt,kt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},St=null,Et={},g={},x=new WeakMap,S=[],E=null,A=!1,M=null,y=null,U=null,N=null,D=null,H=null,B=null,O=new Me(0,0,0),P=0,C=!1,R=null,V=null,J=null,ut=null,gt=null,ge.set(0,0,o.canvas.width,o.canvas.height),F.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:at,disable:bt,bindFramebuffer:rt,drawBuffers:pt,useProgram:G,setBlending:$t,setMaterial:Kt,setFlipSided:zt,setCullFace:Dt,setLineWidth:te,setPolygonOffset:Vt,setScissorTest:ue,activeTexture:Ye,bindTexture:je,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:st,texImage2D:Jt,texImage3D:Ct,updateUBOMapping:Qt,uniformBlockBinding:It,texStorage2D:Nt,texStorage3D:Zt,texSubImage2D:xt,texSubImage3D:Tt,compressedTexSubImage2D:vt,compressedTexSubImage3D:qt,scissor:Pt,viewport:re,reset:he}}function k2(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new oe,_=new WeakMap;let g;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,b){return S?new OffscreenCanvas(L,b):wc("canvas")}function A(L,b,st){let xt=1;const Tt=je(L);if((Tt.width>st||Tt.height>st)&&(xt=st/Math.max(Tt.width,Tt.height)),xt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const vt=Math.floor(xt*Tt.width),qt=Math.floor(xt*Tt.height);g===void 0&&(g=E(vt,qt));const Nt=b?E(vt,qt):g;return Nt.width=vt,Nt.height=qt,Nt.getContext("2d").drawImage(L,0,0,vt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+vt+"x"+qt+")."),Nt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){o.generateMipmap(L)}function U(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(L,b,st,xt,Tt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt=b;if(b===o.RED&&(st===o.FLOAT&&(vt=o.R32F),st===o.HALF_FLOAT&&(vt=o.R16F),st===o.UNSIGNED_BYTE&&(vt=o.R8)),b===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(vt=o.R8UI),st===o.UNSIGNED_SHORT&&(vt=o.R16UI),st===o.UNSIGNED_INT&&(vt=o.R32UI),st===o.BYTE&&(vt=o.R8I),st===o.SHORT&&(vt=o.R16I),st===o.INT&&(vt=o.R32I)),b===o.RG&&(st===o.FLOAT&&(vt=o.RG32F),st===o.HALF_FLOAT&&(vt=o.RG16F),st===o.UNSIGNED_BYTE&&(vt=o.RG8)),b===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(vt=o.RG8UI),st===o.UNSIGNED_SHORT&&(vt=o.RG16UI),st===o.UNSIGNED_INT&&(vt=o.RG32UI),st===o.BYTE&&(vt=o.RG8I),st===o.SHORT&&(vt=o.RG16I),st===o.INT&&(vt=o.RG32I)),b===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(vt=o.RGB8UI),st===o.UNSIGNED_SHORT&&(vt=o.RGB16UI),st===o.UNSIGNED_INT&&(vt=o.RGB32UI),st===o.BYTE&&(vt=o.RGB8I),st===o.SHORT&&(vt=o.RGB16I),st===o.INT&&(vt=o.RGB32I)),b===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(vt=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(vt=o.RGBA16UI),st===o.UNSIGNED_INT&&(vt=o.RGBA32UI),st===o.BYTE&&(vt=o.RGBA8I),st===o.SHORT&&(vt=o.RGBA16I),st===o.INT&&(vt=o.RGBA32I)),b===o.RGB&&(st===o.UNSIGNED_INT_5_9_9_9_REV&&(vt=o.RGB9_E5),st===o.UNSIGNED_INT_10F_11F_11F_REV&&(vt=o.R11F_G11F_B10F)),b===o.RGBA){const qt=Tt?Rc:Le.getTransfer(xt);st===o.FLOAT&&(vt=o.RGBA32F),st===o.HALF_FLOAT&&(vt=o.RGBA16F),st===o.UNSIGNED_BYTE&&(vt=qt===ke?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT_4_4_4_4&&(vt=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(vt=o.RGB5_A1)}return(vt===o.R16F||vt===o.R32F||vt===o.RG16F||vt===o.RG32F||vt===o.RGBA16F||vt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function D(L,b){let st;return L?b===null||b===Ys||b===ml?st=o.DEPTH24_STENCIL8:b===Ma?st=o.DEPTH32F_STENCIL8:b===pl&&(st=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ys||b===ml?st=o.DEPTH_COMPONENT24:b===Ma?st=o.DEPTH_COMPONENT32F:b===pl&&(st=o.DEPTH_COMPONENT16),st}function H(L,b){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Oi&&L.minFilter!==Zi?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function B(L){const b=L.target;b.removeEventListener("dispose",B),P(b),b.isVideoTexture&&_.delete(b)}function O(L){const b=L.target;b.removeEventListener("dispose",O),R(b)}function P(L){const b=s.get(L);if(b.__webglInit===void 0)return;const st=L.source,xt=x.get(st);if(xt){const Tt=xt[b.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&C(L),Object.keys(xt).length===0&&x.delete(st)}s.remove(L)}function C(L){const b=s.get(L);o.deleteTexture(b.__webglTexture);const st=L.source,xt=x.get(st);delete xt[b.__cacheKey],h.memory.textures--}function R(L){const b=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(b.__webglFramebuffer[xt]))for(let Tt=0;Tt<b.__webglFramebuffer[xt].length;Tt++)o.deleteFramebuffer(b.__webglFramebuffer[xt][Tt]);else o.deleteFramebuffer(b.__webglFramebuffer[xt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[xt])}else{if(Array.isArray(b.__webglFramebuffer))for(let xt=0;xt<b.__webglFramebuffer.length;xt++)o.deleteFramebuffer(b.__webglFramebuffer[xt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xt=0;xt<b.__webglColorRenderbuffer.length;xt++)b.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[xt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const st=L.textures;for(let xt=0,Tt=st.length;xt<Tt;xt++){const vt=s.get(st[xt]);vt.__webglTexture&&(o.deleteTexture(vt.__webglTexture),h.memory.textures--),s.remove(st[xt])}s.remove(L)}let V=0;function J(){V=0}function ut(){const L=V;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),V+=1,L}function gt(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ct(L,b){const st=s.get(L);if(L.isVideoTexture&&ue(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&st.__version!==L.version){const xt=L.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(st,L,b);return}}else L.isExternalTexture&&(st.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+b)}function Y(L,b){const st=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){et(st,L,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+b)}function ot(L,b){const st=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){et(st,L,b);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+b)}function j(L,b){const st=s.get(L);if(L.version>0&&st.__version!==L.version){at(st,L,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+b)}const St={[fp]:o.REPEAT,[ks]:o.CLAMP_TO_EDGE,[hp]:o.MIRRORED_REPEAT},Et={[Oi]:o.NEAREST,[XE]:o.NEAREST_MIPMAP_NEAREST,[ju]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[_d]:o.LINEAR_MIPMAP_NEAREST,[qs]:o.LINEAR_MIPMAP_LINEAR},Ht={[WE]:o.NEVER,[$E]:o.ALWAYS,[jE]:o.LESS,[Zx]:o.LEQUAL,[ZE]:o.EQUAL,[JE]:o.GEQUAL,[KE]:o.GREATER,[QE]:o.NOTEQUAL};function ae(L,b){if(b.type===Ma&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Zi||b.magFilter===_d||b.magFilter===ju||b.magFilter===qs||b.minFilter===Zi||b.minFilter===_d||b.minFilter===ju||b.minFilter===qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,St[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,St[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,St[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Et[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Ht[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oi||b.minFilter!==ju&&b.minFilter!==qs||b.type===Ma&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const st=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function ge(L,b){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",B));const xt=b.source;let Tt=x.get(xt);Tt===void 0&&(Tt={},x.set(xt,Tt));const vt=gt(b);if(vt!==L.__cacheKey){Tt[vt]===void 0&&(Tt[vt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,st=!0),Tt[vt].usedTimes++;const qt=Tt[L.__cacheKey];qt!==void 0&&(Tt[L.__cacheKey].usedTimes--,qt.usedTimes===0&&C(b)),L.__cacheKey=vt,L.__webglTexture=Tt[vt].texture}return st}function F(L,b,st){return Math.floor(Math.floor(L/st)/b)}function dt(L,b,st,xt){const vt=L.updateRanges;if(vt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,st,xt,b.data);else{vt.sort((Ct,Pt)=>Ct.start-Pt.start);let qt=0;for(let Ct=1;Ct<vt.length;Ct++){const Pt=vt[qt],re=vt[Ct],Qt=Pt.start+Pt.count,It=F(re.start,b.width,4),he=F(Pt.start,b.width,4);re.start<=Qt+1&&It===he&&F(re.start+re.count-1,b.width,4)===It?Pt.count=Math.max(Pt.count,re.start+re.count-Pt.start):(++qt,vt[qt]=re)}vt.length=qt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,Pt=vt.length;Ct<Pt;Ct++){const re=vt[Ct],Qt=Math.floor(re.start/4),It=Math.ceil(re.count/4),he=Qt%b.width,q=Math.floor(Qt/b.width),wt=It,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,q),i.texSubImage2D(o.TEXTURE_2D,0,he,q,wt,Lt,st,xt,b.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function et(L,b,st){let xt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xt=o.TEXTURE_3D);const Tt=ge(L,b),vt=b.source;i.bindTexture(xt,L.__webglTexture,o.TEXTURE0+st);const qt=s.get(vt);if(vt.version!==qt.__version||Tt===!0){i.activeTexture(o.TEXTURE0+st);const Nt=Le.getPrimaries(Le.workingColorSpace),Zt=b.colorSpace===ss?null:Le.getPrimaries(b.colorSpace),Jt=b.colorSpace===ss||Nt===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let Ct=A(b.image,!1,l.maxTextureSize);Ct=Ye(b,Ct);const Pt=c.convert(b.format,b.colorSpace),re=c.convert(b.type);let Qt=N(b.internalFormat,Pt,re,b.colorSpace,b.isVideoTexture);ae(xt,b);let It;const he=b.mipmaps,q=b.isVideoTexture!==!0,wt=qt.__version===void 0||Tt===!0,Lt=vt.dataReady,kt=H(b,Ct);if(b.isDepthTexture)Qt=D(b.format===vl,b.type),wt&&(q?i.texStorage2D(o.TEXTURE_2D,1,Qt,Ct.width,Ct.height):i.texImage2D(o.TEXTURE_2D,0,Qt,Ct.width,Ct.height,0,Pt,re,null));else if(b.isDataTexture)if(he.length>0){q&&wt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,he[0].width,he[0].height);for(let At=0,Mt=he.length;At<Mt;At++)It=he[At],q?Lt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,It.width,It.height,Pt,re,It.data):i.texImage2D(o.TEXTURE_2D,At,Qt,It.width,It.height,0,Pt,re,It.data);b.generateMipmaps=!1}else q?(wt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,Ct.width,Ct.height),Lt&&dt(b,Ct,Pt,re)):i.texImage2D(o.TEXTURE_2D,0,Qt,Ct.width,Ct.height,0,Pt,re,Ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,he[0].width,he[0].height,Ct.depth);for(let At=0,Mt=he.length;At<Mt;At++)if(It=he[At],b.format!==Li)if(Pt!==null)if(q){if(Lt)if(b.layerUpdates.size>0){const jt=lx(It.width,It.height,b.format,b.type);for(const fe of b.layerUpdates){const Ve=It.data.subarray(fe*jt/It.data.BYTES_PER_ELEMENT,(fe+1)*jt/It.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,fe,It.width,It.height,1,Pt,Ve)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,It.width,It.height,Ct.depth,Pt,It.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,Qt,It.width,It.height,Ct.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,It.width,It.height,Ct.depth,Pt,re,It.data):i.texImage3D(o.TEXTURE_2D_ARRAY,At,Qt,It.width,It.height,Ct.depth,0,Pt,re,It.data)}else{q&&wt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,he[0].width,he[0].height);for(let At=0,Mt=he.length;At<Mt;At++)It=he[At],b.format!==Li?Pt!==null?q?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,It.width,It.height,Pt,It.data):i.compressedTexImage2D(o.TEXTURE_2D,At,Qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Lt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,It.width,It.height,Pt,re,It.data):i.texImage2D(o.TEXTURE_2D,At,Qt,It.width,It.height,0,Pt,re,It.data)}else if(b.isDataArrayTexture)if(q){if(wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,Ct.width,Ct.height,Ct.depth),Lt)if(b.layerUpdates.size>0){const At=lx(Ct.width,Ct.height,b.format,b.type);for(const Mt of b.layerUpdates){const jt=Ct.data.subarray(Mt*At/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*At/Ct.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,Ct.width,Ct.height,1,Pt,re,jt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Pt,re,Ct.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,Ct.width,Ct.height,Ct.depth,0,Pt,re,Ct.data);else if(b.isData3DTexture)q?(wt&&i.texStorage3D(o.TEXTURE_3D,kt,Qt,Ct.width,Ct.height,Ct.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Pt,re,Ct.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,Ct.width,Ct.height,Ct.depth,0,Pt,re,Ct.data);else if(b.isFramebufferTexture){if(wt)if(q)i.texStorage2D(o.TEXTURE_2D,kt,Qt,Ct.width,Ct.height);else{let At=Ct.width,Mt=Ct.height;for(let jt=0;jt<kt;jt++)i.texImage2D(o.TEXTURE_2D,jt,Qt,At,Mt,0,Pt,re,null),At>>=1,Mt>>=1}}else if(he.length>0){if(q&&wt){const At=je(he[0]);i.texStorage2D(o.TEXTURE_2D,kt,Qt,At.width,At.height)}for(let At=0,Mt=he.length;At<Mt;At++)It=he[At],q?Lt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Pt,re,It):i.texImage2D(o.TEXTURE_2D,At,Qt,Pt,re,It);b.generateMipmaps=!1}else if(q){if(wt){const At=je(Ct);i.texStorage2D(o.TEXTURE_2D,kt,Qt,At.width,At.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,re,Ct)}else i.texImage2D(o.TEXTURE_2D,0,Qt,Pt,re,Ct);M(b)&&y(xt),qt.__version=vt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function at(L,b,st){if(b.image.length!==6)return;const xt=ge(L,b),Tt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+st);const vt=s.get(Tt);if(Tt.version!==vt.__version||xt===!0){i.activeTexture(o.TEXTURE0+st);const qt=Le.getPrimaries(Le.workingColorSpace),Nt=b.colorSpace===ss?null:Le.getPrimaries(b.colorSpace),Zt=b.colorSpace===ss||qt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let Mt=0;Mt<6;Mt++)!Jt&&!Ct?Pt[Mt]=A(b.image[Mt],!0,l.maxCubemapSize):Pt[Mt]=Ct?b.image[Mt].image:b.image[Mt],Pt[Mt]=Ye(b,Pt[Mt]);const re=Pt[0],Qt=c.convert(b.format,b.colorSpace),It=c.convert(b.type),he=N(b.internalFormat,Qt,It,b.colorSpace),q=b.isVideoTexture!==!0,wt=vt.__version===void 0||xt===!0,Lt=Tt.dataReady;let kt=H(b,re);ae(o.TEXTURE_CUBE_MAP,b);let At;if(Jt){q&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,he,re.width,re.height);for(let Mt=0;Mt<6;Mt++){At=Pt[Mt].mipmaps;for(let jt=0;jt<At.length;jt++){const fe=At[jt];b.format!==Li?Qt!==null?q?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,fe.width,fe.height,Qt,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,he,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,fe.width,fe.height,Qt,It,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,he,fe.width,fe.height,0,Qt,It,fe.data)}}}else{if(At=b.mipmaps,q&&wt){At.length>0&&kt++;const Mt=je(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,he,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Pt[Mt].width,Pt[Mt].height,Qt,It,Pt[Mt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,he,Pt[Mt].width,Pt[Mt].height,0,Qt,It,Pt[Mt].data);for(let jt=0;jt<At.length;jt++){const Ve=At[jt].image[Mt].image;q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,Ve.width,Ve.height,Qt,It,Ve.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,he,Ve.width,Ve.height,0,Qt,It,Ve.data)}}else{q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Qt,It,Pt[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,he,Qt,It,Pt[Mt]);for(let jt=0;jt<At.length;jt++){const fe=At[jt];q?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,Qt,It,fe.image[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,he,Qt,It,fe.image[Mt])}}}M(b)&&y(o.TEXTURE_CUBE_MAP),vt.__version=Tt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function bt(L,b,st,xt,Tt,vt){const qt=c.convert(st.format,st.colorSpace),Nt=c.convert(st.type),Zt=N(st.internalFormat,qt,Nt,st.colorSpace),Jt=s.get(b),Ct=s.get(st);if(Ct.__renderTarget=b,!Jt.__hasExternalTextures){const Pt=Math.max(1,b.width>>vt),re=Math.max(1,b.height>>vt);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,vt,Zt,Pt,re,b.depth,0,qt,Nt,null):i.texImage2D(Tt,vt,Zt,Pt,re,0,qt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Vt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,Tt,Ct.__webglTexture,0,te(b)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,Tt,Ct.__webglTexture,vt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function rt(L,b,st){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer){const xt=b.depthTexture,Tt=xt&&xt.isDepthTexture?xt.type:null,vt=D(b.stencilBuffer,Tt),qt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=te(b);Vt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,vt,b.width,b.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,vt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,vt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,L)}else{const xt=b.textures;for(let Tt=0;Tt<xt.length;Tt++){const vt=xt[Tt],qt=c.convert(vt.format,vt.colorSpace),Nt=c.convert(vt.type),Zt=N(vt.internalFormat,qt,Nt,vt.colorSpace),Jt=te(b);st&&Vt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Zt,b.width,b.height):Vt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Zt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function pt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(b.depthTexture);xt.__renderTarget=b,(!xt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ct(b.depthTexture,0);const Tt=xt.__webglTexture,vt=te(b);if(b.depthTexture.format===gl)Vt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0);else if(b.depthTexture.format===vl)Vt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0,vt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function G(L){const b=s.get(L),st=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const xt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xt){const Tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xt.removeEventListener("dispose",Tt)};xt.addEventListener("dispose",Tt),b.__depthDisposeCallback=Tt}b.__boundDepthTexture=xt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");const xt=L.texture.mipmaps;xt&&xt.length>0?pt(b.__webglFramebuffer[0],L):pt(b.__webglFramebuffer,L)}else if(st){b.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[xt]),b.__webglDepthbuffer[xt]===void 0)b.__webglDepthbuffer[xt]=o.createRenderbuffer(),rt(b.__webglDepthbuffer[xt],L,!1);else{const Tt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,vt)}}else{const xt=L.texture.mipmaps;if(xt&&xt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),rt(b.__webglDepthbuffer,L,!1);else{const Tt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,vt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function mt(L,b,st){const xt=s.get(L);b!==void 0&&bt(xt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&G(L)}function z(L){const b=L.texture,st=s.get(L),xt=s.get(b);L.addEventListener("dispose",O);const Tt=L.textures,vt=L.isWebGLCubeRenderTarget===!0,qt=Tt.length>1;if(qt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=b.version,h.memory.textures++),vt){st.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(b.mipmaps&&b.mipmaps.length>0){st.__webglFramebuffer[Nt]=[];for(let Zt=0;Zt<b.mipmaps.length;Zt++)st.__webglFramebuffer[Nt][Zt]=o.createFramebuffer()}else st.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){st.__webglFramebuffer=[];for(let Nt=0;Nt<b.mipmaps.length;Nt++)st.__webglFramebuffer[Nt]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Nt=0,Zt=Tt.length;Nt<Zt;Nt++){const Jt=s.get(Tt[Nt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&Vt(L)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Nt=0;Nt<Tt.length;Nt++){const Zt=Tt[Nt];st.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[Nt]);const Jt=c.convert(Zt.format,Zt.colorSpace),Ct=c.convert(Zt.type),Pt=N(Zt.internalFormat,Jt,Ct,Zt.colorSpace,L.isXRRenderTarget===!0),re=te(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,re,Pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,st.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),rt(st.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(vt){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,b);for(let Nt=0;Nt<6;Nt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Zt=0;Zt<b.mipmaps.length;Zt++)bt(st.__webglFramebuffer[Nt][Zt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Zt);else bt(st.__webglFramebuffer[Nt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);M(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Nt=0,Zt=Tt.length;Nt<Zt;Nt++){const Jt=Tt[Nt],Ct=s.get(Jt);let Pt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,Ct.__webglTexture),ae(Pt,Jt),bt(st.__webglFramebuffer,L,Jt,o.COLOR_ATTACHMENT0+Nt,Pt,0),M(Jt)&&y(Pt)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Nt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,xt.__webglTexture),ae(Nt,b),b.mipmaps&&b.mipmaps.length>0)for(let Zt=0;Zt<b.mipmaps.length;Zt++)bt(st.__webglFramebuffer[Zt],L,b,o.COLOR_ATTACHMENT0,Nt,Zt);else bt(st.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,Nt,0);M(b)&&y(Nt),i.unbindTexture()}L.depthBuffer&&G(L)}function $t(L){const b=L.textures;for(let st=0,xt=b.length;st<xt;st++){const Tt=b[st];if(M(Tt)){const vt=U(L),qt=s.get(Tt).__webglTexture;i.bindTexture(vt,qt),y(vt),i.unbindTexture()}}}const Kt=[],zt=[];function Dt(L){if(L.samples>0){if(Vt(L)===!1){const b=L.textures,st=L.width,xt=L.height;let Tt=o.COLOR_BUFFER_BIT;const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(L),Nt=b.length>1;if(Nt)for(let Jt=0;Jt<b.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Zt=L.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Jt=0;Jt<b.length;Jt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const Ct=s.get(b[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ct,0)}o.blitFramebuffer(0,0,st,xt,0,0,st,xt,Tt,o.NEAREST),m===!0&&(Kt.length=0,zt.length=0,Kt.push(o.COLOR_ATTACHMENT0+Jt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Kt.push(vt),zt.push(vt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,zt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Kt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Jt=0;Jt<b.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const Ct=s.get(b[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,Ct,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const b=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function te(L){return Math.min(l.maxSamples,L.samples)}function Vt(L){const b=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ue(L){const b=h.render.frame;_.get(L)!==b&&(_.set(L,b),L.update())}function Ye(L,b){const st=L.colorSpace,xt=L.format,Tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||st!==io&&st!==ss&&(Le.getTransfer(st)===ke?(xt!==Li||Tt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),b}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=ut,this.resetTextureUnits=J,this.setTexture2D=ct,this.setTexture2DArray=Y,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=mt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Vt}function q2(o,e){function i(s,l=ss){let c;const h=Le.getTransfer(l);if(s===Qi)return o.UNSIGNED_BYTE;if(s===Zp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Kp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Vx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Xx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Hx)return o.BYTE;if(s===Gx)return o.SHORT;if(s===pl)return o.UNSIGNED_SHORT;if(s===jp)return o.INT;if(s===Ys)return o.UNSIGNED_INT;if(s===Ma)return o.FLOAT;if(s===yl)return o.HALF_FLOAT;if(s===kx)return o.ALPHA;if(s===qx)return o.RGB;if(s===Li)return o.RGBA;if(s===gl)return o.DEPTH_COMPONENT;if(s===vl)return o.DEPTH_STENCIL;if(s===Yx)return o.RED;if(s===Qp)return o.RED_INTEGER;if(s===Wx)return o.RG;if(s===Jp)return o.RG_INTEGER;if(s===$p)return o.RGBA_INTEGER;if(s===Mc||s===Ec||s===Tc||s===bc)if(h===ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Mc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Mc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dp||s===pp||s===mp||s===gp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===dp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===mp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===gp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vp||s===_p||s===xp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===vp||s===_p)return h===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===xp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===yp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Dp||s===Np||s===Up||s===Lp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===yp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Sp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Mp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ep)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Tp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===bp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ap)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Rp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===wp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Dp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Np)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Up)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Lp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Op||s===zp||s===Pp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Op)return h===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ip||s===Bp||s===Fp||s===Hp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ip)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Bp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Fp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Hp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ml?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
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

}`;class j2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new uy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new us({vertexShader:Y2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new bn(new Tl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z2 extends so{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,_=null,g=null,x=null,S=null,E=null;const A=typeof XRWebGLBinding<"u",M=new j2,y={},U=i.getContextAttributes();let N=null,D=null;const H=[],B=[],O=new oe;let P=null;const C=new Kn;C.viewport=new qe;const R=new Kn;R.viewport=new qe;const V=[C,R],J=new p1;let ut=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=H[et];return at===void 0&&(at=new Fd,H[et]=at),at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=H[et];return at===void 0&&(at=new Fd,H[et]=at),at.getGripSpace()},this.getHand=function(et){let at=H[et];return at===void 0&&(at=new Fd,H[et]=at),at.getHandSpace()};function ct(et){const at=B.indexOf(et.inputSource);if(at===-1)return;const bt=H[at];bt!==void 0&&(bt.update(et.inputSource,et.frame,p||h),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){l.removeEventListener("select",ct),l.removeEventListener("selectstart",ct),l.removeEventListener("selectend",ct),l.removeEventListener("squeeze",ct),l.removeEventListener("squeezestart",ct),l.removeEventListener("squeezeend",ct),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",ot);for(let et=0;et<H.length;et++){const at=B[et];at!==null&&(B[et]=null,H[et].disconnect(at))}ut=null,gt=null,M.reset();for(const et in y)delete y[et];e.setRenderTarget(N),S=null,x=null,g=null,l=null,D=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(P),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){c=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){d=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(et){p=et},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(et){if(l=et,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",ct),l.addEventListener("selectstart",ct),l.addEventListener("selectend",ct),l.addEventListener("squeeze",ct),l.addEventListener("squeezestart",ct),l.addEventListener("squeezeend",ct),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",ot),U.xrCompatible!==!0&&await i.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(O),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,rt=null,pt=null;U.depth&&(pt=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=U.stencil?vl:gl,rt=U.stencil?ml:Ys);const G={colorFormat:i.RGBA8,depthFormat:pt,scaleFactor:c};g=this.getBinding(),x=g.createProjectionLayer(G),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new Ws(x.textureWidth,x.textureHeight,{format:Li,type:Qi,depthTexture:new ly(x.textureWidth,x.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const bt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new Ws(S.framebufferWidth,S.framebufferHeight,{format:Li,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot(et){for(let at=0;at<et.removed.length;at++){const bt=et.removed[at],rt=B.indexOf(bt);rt>=0&&(B[rt]=null,H[rt].disconnect(bt))}for(let at=0;at<et.added.length;at++){const bt=et.added[at];let rt=B.indexOf(bt);if(rt===-1){for(let G=0;G<H.length;G++)if(G>=B.length){B.push(bt),rt=G;break}else if(B[G]===null){B[G]=bt,rt=G;break}if(rt===-1)break}const pt=H[rt];pt&&pt.connect(bt)}}const j=new k,St=new k;function Et(et,at,bt){j.setFromMatrixPosition(at.matrixWorld),St.setFromMatrixPosition(bt.matrixWorld);const rt=j.distanceTo(St),pt=at.projectionMatrix.elements,G=bt.projectionMatrix.elements,mt=pt[14]/(pt[10]-1),z=pt[14]/(pt[10]+1),$t=(pt[9]+1)/pt[5],Kt=(pt[9]-1)/pt[5],zt=(pt[8]-1)/pt[0],Dt=(G[8]+1)/G[0],te=mt*zt,Vt=mt*Dt,ue=rt/(-zt+Dt),Ye=ue*-zt;if(at.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ye),et.translateZ(ue),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),pt[10]===-1)et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const je=mt+ue,L=z+ue,b=te-Ye,st=Vt+(rt-Ye),xt=$t*z/L*je,Tt=Kt*z/L*je;et.projectionMatrix.makePerspective(b,st,xt,Tt,je,L),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Ht(et,at){at===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(l===null)return;let at=et.near,bt=et.far;M.texture!==null&&(M.depthNear>0&&(at=M.depthNear),M.depthFar>0&&(bt=M.depthFar)),J.near=R.near=C.near=at,J.far=R.far=C.far=bt,(ut!==J.near||gt!==J.far)&&(l.updateRenderState({depthNear:J.near,depthFar:J.far}),ut=J.near,gt=J.far),J.layers.mask=et.layers.mask|6,C.layers.mask=J.layers.mask&3,R.layers.mask=J.layers.mask&5;const rt=et.parent,pt=J.cameras;Ht(J,rt);for(let G=0;G<pt.length;G++)Ht(pt[G],rt);pt.length===2?Et(J,C,R):J.projectionMatrix.copy(C.projectionMatrix),ae(et,J,rt)};function ae(et,at,bt){bt===null?et.matrix.copy(at.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=_l*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(x===null&&S===null))return m},this.setFoveation=function(et){m=et,x!==null&&(x.fixedFoveation=et),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=et)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(J)},this.getCameraTexture=function(et){return y[et]};let ge=null;function F(et,at){if(_=at.getViewerPose(p||h),E=at,_!==null){const bt=_.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let rt=!1;bt.length!==J.cameras.length&&(J.cameras.length=0,rt=!0);for(let z=0;z<bt.length;z++){const $t=bt[z];let Kt=null;if(S!==null)Kt=S.getViewport($t);else{const Dt=g.getViewSubImage(x,$t);Kt=Dt.viewport,z===0&&(e.setRenderTargetTextures(D,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(D))}let zt=V[z];zt===void 0&&(zt=new Kn,zt.layers.enable(z),zt.viewport=new qe,V[z]=zt),zt.matrix.fromArray($t.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray($t.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),z===0&&(J.matrix.copy(zt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),rt===!0&&J.cameras.push(zt)}const pt=l.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){g=s.getBinding();const z=g.getDepthInformation(bt[0]);z&&z.isValid&&z.texture&&M.init(z,l.renderState)}if(pt&&pt.includes("camera-access")&&A){e.state.unbindTexture(),g=s.getBinding();for(let z=0;z<bt.length;z++){const $t=bt[z].camera;if($t){let Kt=y[$t];Kt||(Kt=new uy,y[$t]=Kt);const zt=g.getCameraImage($t);Kt.sourceTexture=zt}}}}for(let bt=0;bt<H.length;bt++){const rt=B[bt],pt=H[bt];rt!==null&&pt!==void 0&&pt.update(rt,at,p||h)}ge&&ge(et,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),E=null}const dt=new gy;dt.setAnimationLoop(F),this.setAnimationLoop=function(et){ge=et},this.dispose=function(){}}}const Fs=new Ji,K2=new Je;function Q2(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,ny(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,U,N,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),g(M,y)):y.isMeshPhongMaterial?(c(M,y),_(M,y)):y.isMeshStandardMaterial?(c(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,D)):y.isMeshMatcapMaterial?(c(M,y),E(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),A(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?m(M,y,U,N):y.isSpriteMaterial?p(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Qn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Qn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),N=U.envMap,D=U.envMapRotation;N&&(M.envMap.value=N,Fs.copy(D),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),M.envMapRotation.value.setFromMatrix4(K2.makeRotationFromEuler(Fs)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,U,N){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=N*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function _(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Qn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function A(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function J2(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(U,N){const D=N.program;s.uniformBlockBinding(U,D)}function p(U,N){let D=l[U.id];D===void 0&&(E(U),D=_(U),l[U.id]=D,U.addEventListener("dispose",M));const H=N.program;s.updateUBOMapping(U,H);const B=e.render.frame;c[U.id]!==B&&(x(U),c[U.id]=B)}function _(U){const N=g();U.__bindingPointIndex=N;const D=o.createBuffer(),H=U.__size,B=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,H,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function g(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const N=l[U.id],D=U.uniforms,H=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let B=0,O=D.length;B<O;B++){const P=Array.isArray(D[B])?D[B]:[D[B]];for(let C=0,R=P.length;C<R;C++){const V=P[C];if(S(V,B,C,H)===!0){const J=V.__offset,ut=Array.isArray(V.value)?V.value:[V.value];let gt=0;for(let ct=0;ct<ut.length;ct++){const Y=ut[ct],ot=A(Y);typeof Y=="number"||typeof Y=="boolean"?(V.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,J+gt,V.__data)):Y.isMatrix3?(V.__data[0]=Y.elements[0],V.__data[1]=Y.elements[1],V.__data[2]=Y.elements[2],V.__data[3]=0,V.__data[4]=Y.elements[3],V.__data[5]=Y.elements[4],V.__data[6]=Y.elements[5],V.__data[7]=0,V.__data[8]=Y.elements[6],V.__data[9]=Y.elements[7],V.__data[10]=Y.elements[8],V.__data[11]=0):(Y.toArray(V.__data,gt),gt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,J,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,N,D,H){const B=U.value,O=N+"_"+D;if(H[O]===void 0)return typeof B=="number"||typeof B=="boolean"?H[O]=B:H[O]=B.clone(),!0;{const P=H[O];if(typeof B=="number"||typeof B=="boolean"){if(P!==B)return H[O]=B,!0}else if(P.equals(B)===!1)return P.copy(B),!0}return!1}function E(U){const N=U.uniforms;let D=0;const H=16;for(let O=0,P=N.length;O<P;O++){const C=Array.isArray(N[O])?N[O]:[N[O]];for(let R=0,V=C.length;R<V;R++){const J=C[R],ut=Array.isArray(J.value)?J.value:[J.value];for(let gt=0,ct=ut.length;gt<ct;gt++){const Y=ut[gt],ot=A(Y),j=D%H,St=j%ot.boundary,Et=j+St;D+=St,Et!==0&&H-Et<ot.storage&&(D+=H-Et),J.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=D,D+=ot.storage}}}const B=D%H;return B>0&&(D+=H-B),U.__size=D,U.__cache={},this}function A(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},c={}}return{bind:m,update:p,dispose:y}}class Sy{constructor(e={}){const{canvas:i=vT(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),A=new Int32Array(4);let M=null,y=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let H=!1;this._outputColorSpace=Si;let B=0,O=0,P=null,C=-1,R=null;const V=new qe,J=new qe;let ut=null;const gt=new Me(0);let ct=0,Y=i.width,ot=i.height,j=1,St=null,Et=null;const Ht=new qe(0,0,Y,ot),ae=new qe(0,0,Y,ot);let ge=!1;const F=new im;let dt=!1,et=!1;const at=new Je,bt=new k,rt=new qe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let G=!1;function mt(){return P===null?j:1}let z=s;function $t(w,$){return i.getContext(w,$)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Wp}`),i.addEventListener("webglcontextlost",Lt,!1),i.addEventListener("webglcontextrestored",kt,!1),i.addEventListener("webglcontextcreationerror",At,!1),z===null){const $="webgl2";if(z=$t($,w),z===null)throw $t($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Kt,zt,Dt,te,Vt,ue,Ye,je,L,b,st,xt,Tt,vt,qt,Nt,Zt,Jt,Ct,Pt,re,Qt,It,he;function q(){Kt=new uR(z),Kt.init(),Qt=new q2(z,Kt),zt=new nR(z,Kt,e,Qt),Dt=new X2(z,Kt),zt.reversedDepthBuffer&&x&&Dt.buffers.depth.setReversed(!0),te=new hR(z),Vt=new D2,ue=new k2(z,Kt,Dt,Vt,zt,Qt,te),Ye=new aR(D),je=new lR(D),L=new _1(z),It=new tR(z,L),b=new cR(z,L,te,It),st=new pR(z,b,L,te),Ct=new dR(z,zt,ue),Nt=new iR(Vt),xt=new w2(D,Ye,je,Kt,zt,It,Nt),Tt=new Q2(D,Vt),vt=new U2,qt=new B2(Kt),Jt=new $A(D,Ye,je,Dt,st,S,m),Zt=new G2(D,st,zt),he=new J2(z,te,zt,Dt),Pt=new eR(z,Kt,te),re=new fR(z,Kt,te),te.programs=xt.programs,D.capabilities=zt,D.extensions=Kt,D.properties=Vt,D.renderLists=vt,D.shadowMap=Zt,D.state=Dt,D.info=te}q();const wt=new Z2(D,z);this.xr=wt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(Y,ot,!1))},this.getSize=function(w){return w.set(Y,ot)},this.setSize=function(w,$,ft=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ot=$,i.width=Math.floor(w*j),i.height=Math.floor($*j),ft===!0&&(i.style.width=w+"px",i.style.height=$+"px"),this.setViewport(0,0,w,$)},this.getDrawingBufferSize=function(w){return w.set(Y*j,ot*j).floor()},this.setDrawingBufferSize=function(w,$,ft){Y=w,ot=$,j=ft,i.width=Math.floor(w*ft),i.height=Math.floor($*ft),this.setViewport(0,0,w,$)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(Ht)},this.setViewport=function(w,$,ft,ht){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,$,ft,ht),Dt.viewport(V.copy(Ht).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(ae)},this.setScissor=function(w,$,ft,ht){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,$,ft,ht),Dt.scissor(J.copy(ae).multiplyScalar(j).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){Dt.setScissorTest(ge=w)},this.setOpaqueSort=function(w){St=w},this.setTransparentSort=function(w){Et=w},this.getClearColor=function(w){return w.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(w=!0,$=!0,ft=!0){let ht=0;if(w){let tt=!1;if(P!==null){const Rt=P.texture.format;tt=Rt===$p||Rt===Jp||Rt===Qp}if(tt){const Rt=P.texture.type,Bt=Rt===Qi||Rt===Ys||Rt===pl||Rt===ml||Rt===Zp||Rt===Kp,Gt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),Yt=Gt.r,se=Gt.g,ne=Gt.b;Bt?(E[0]=Yt,E[1]=se,E[2]=ne,E[3]=Ut,z.clearBufferuiv(z.COLOR,0,E)):(A[0]=Yt,A[1]=se,A[2]=ne,A[3]=Ut,z.clearBufferiv(z.COLOR,0,A))}else ht|=z.COLOR_BUFFER_BIT}$&&(ht|=z.DEPTH_BUFFER_BIT),ft&&(ht|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Lt,!1),i.removeEventListener("webglcontextrestored",kt,!1),i.removeEventListener("webglcontextcreationerror",At,!1),Jt.dispose(),vt.dispose(),qt.dispose(),Vt.dispose(),Ye.dispose(),je.dispose(),st.dispose(),It.dispose(),he.dispose(),xt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",mn),wt.removeEventListener("sessionend",Un),$i.stop()};function Lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const w=te.autoReset,$=Zt.enabled,ft=Zt.autoUpdate,ht=Zt.needsUpdate,tt=Zt.type;q(),te.autoReset=w,Zt.enabled=$,Zt.autoUpdate=ft,Zt.needsUpdate=ht,Zt.type=tt}function At(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){const $=w.target;$.removeEventListener("dispose",Mt),jt($)}function jt(w){fe(w),Vt.remove(w)}function fe(w){const $=Vt.get(w).programs;$!==void 0&&($.forEach(function(ft){xt.releaseProgram(ft)}),w.isShaderMaterial&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,$,ft,ht,tt,Rt){$===null&&($=pt);const Bt=tt.isMesh&&tt.matrixWorld.determinant()<0,Gt=Al(w,$,ft,ht,tt);Dt.setMaterial(ht,Bt);let Ut=ft.index,Yt=1;if(ht.wireframe===!0){if(Ut=b.getWireframeAttribute(ft),Ut===void 0)return;Yt=2}const se=ft.drawRange,ne=ft.attributes.position;let ye=se.start*Yt,Ie=(se.start+se.count)*Yt;Rt!==null&&(ye=Math.max(ye,Rt.start*Yt),Ie=Math.min(Ie,(Rt.start+Rt.count)*Yt)),Ut!==null?(ye=Math.max(ye,0),Ie=Math.min(Ie,Ut.count)):ne!=null&&(ye=Math.max(ye,0),Ie=Math.min(Ie,ne.count));const $e=Ie-ye;if($e<0||$e===1/0)return;It.setup(tt,ht,Gt,ft,Ut);let Oe,De=Pt;if(Ut!==null&&(Oe=L.get(Ut),De=re,De.setIndex(Oe)),tt.isMesh)ht.wireframe===!0?(Dt.setLineWidth(ht.wireframeLinewidth*mt()),De.setMode(z.LINES)):De.setMode(z.TRIANGLES);else if(tt.isLine){let ie=ht.linewidth;ie===void 0&&(ie=1),Dt.setLineWidth(ie*mt()),tt.isLineSegments?De.setMode(z.LINES):tt.isLineLoop?De.setMode(z.LINE_LOOP):De.setMode(z.LINE_STRIP)}else tt.isPoints?De.setMode(z.POINTS):tt.isSprite&&De.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)xl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))De.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ie=tt._multiDrawStarts,ze=tt._multiDrawCounts,_e=tt._multiDrawCount,gn=Ut?L.get(Ut).bytesPerElement:1,$n=Vt.get(ht).currentProgram.getUniforms();for(let Ne=0;Ne<_e;Ne++)$n.setValue(z,"_gl_DrawID",Ne),De.render(ie[Ne]/gn,ze[Ne])}else if(tt.isInstancedMesh)De.renderInstances(ye,$e,tt.count);else if(ft.isInstancedBufferGeometry){const ie=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,ze=Math.min(ft.instanceCount,ie);De.renderInstances(ye,$e,ze)}else De.render(ye,$e)};function Ve(w,$,ft){w.transparent===!0&&w.side===Sa&&w.forceSinglePass===!1?(w.side=Qn,w.needsUpdate=!0,ci(w,$,ft),w.side=ls,w.needsUpdate=!0,ci(w,$,ft),w.side=Sa):ci(w,$,ft)}this.compile=function(w,$,ft=null){ft===null&&(ft=w),y=qt.get(ft),y.init($),N.push(y),ft.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),w!==ft&&w.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ht=new Set;return w.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Bt=0;Bt<Rt.length;Bt++){const Gt=Rt[Bt];Ve(Gt,ft,tt),ht.add(Gt)}else Ve(Rt,ft,tt),ht.add(Rt)}),y=N.pop(),ht},this.compileAsync=function(w,$,ft=null){const ht=this.compile(w,$,ft);return new Promise(tt=>{function Rt(){if(ht.forEach(function(Bt){Vt.get(Bt).currentProgram.isReady()&&ht.delete(Bt)}),ht.size===0){tt(w);return}setTimeout(Rt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ae=null;function en(w){Ae&&Ae(w)}function mn(){$i.stop()}function Un(){$i.start()}const $i=new gy;$i.setAnimationLoop(en),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(w){Ae=w,wt.setAnimationLoop(w),w===null?$i.stop():$i.start()},wt.addEventListener("sessionstart",mn),wt.addEventListener("sessionend",Un),this.render=function(w,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera($),$=wt.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,$,P),y=qt.get(w,N.length),y.init($),N.push(y),at.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F.setFromProjectionMatrix(at,Ki,$.reversedDepth),et=this.localClippingEnabled,dt=Nt.init(this.clippingPlanes,et),M=vt.get(w,U.length),M.init(),U.push(M),wt.enabled===!0&&wt.isPresenting===!0){const Rt=D.xr.getDepthSensingMesh();Rt!==null&&lo(Rt,$,-1/0,D.sortObjects)}lo(w,$,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(St,Et),G=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,G&&Jt.addToRenderList(M,w),this.info.render.frame++,dt===!0&&Nt.beginShadows();const ft=y.state.shadowsArray;Zt.render(ft,w,$),dt===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(y.setupLights(),$.isArrayCamera){const Rt=$.cameras;if(tt.length>0)for(let Bt=0,Gt=Rt.length;Bt<Gt;Bt++){const Ut=Rt[Bt];cs(ht,tt,w,Ut)}G&&Jt.render(w);for(let Bt=0,Gt=Rt.length;Bt<Gt;Bt++){const Ut=Rt[Bt];bl(M,w,Ut,Ut.viewport)}}else tt.length>0&&cs(ht,tt,w,$),G&&Jt.render(w),bl(M,w,$);P!==null&&O===0&&(ue.updateMultisampleRenderTarget(P),ue.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(D,w,$),It.resetDefaultState(),C=-1,R=null,N.pop(),N.length>0?(y=N[N.length-1],dt===!0&&Nt.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function lo(w,$,ft,ht){if(w.visible===!1)return;if(w.layers.test($.layers)){if(w.isGroup)ft=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update($);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||F.intersectsSprite(w)){ht&&rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(at);const Bt=st.update(w),Gt=w.material;Gt.visible&&M.push(w,Bt,Gt,ft,rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||F.intersectsObject(w))){const Bt=st.update(w),Gt=w.material;if(ht&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),rt.copy(w.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),rt.copy(Bt.boundingSphere.center)),rt.applyMatrix4(w.matrixWorld).applyMatrix4(at)),Array.isArray(Gt)){const Ut=Bt.groups;for(let Yt=0,se=Ut.length;Yt<se;Yt++){const ne=Ut[Yt],ye=Gt[ne.materialIndex];ye&&ye.visible&&M.push(w,Bt,ye,ft,rt.z,ne)}}else Gt.visible&&M.push(w,Bt,Gt,ft,rt.z,null)}}const Rt=w.children;for(let Bt=0,Gt=Rt.length;Bt<Gt;Bt++)lo(Rt[Bt],$,ft,ht)}function bl(w,$,ft,ht){const tt=w.opaque,Rt=w.transmissive,Bt=w.transparent;y.setupLightsView(ft),dt===!0&&Nt.setGlobalState(D.clippingPlanes,ft),ht&&Dt.viewport(V.copy(ht)),tt.length>0&&ta(tt,$,ft),Rt.length>0&&ta(Rt,$,ft),Bt.length>0&&ta(Bt,$,ft),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function cs(w,$,ft,ht){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ht.id]===void 0&&(y.state.transmissionRenderTarget[ht.id]=new Ws(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?yl:Qi,minFilter:qs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Rt=y.state.transmissionRenderTarget[ht.id],Bt=ht.viewport||V;Rt.setSize(Bt.z*D.transmissionResolutionScale,Bt.w*D.transmissionResolutionScale);const Gt=D.getRenderTarget(),Ut=D.getActiveCubeFace(),Yt=D.getActiveMipmapLevel();D.setRenderTarget(Rt),D.getClearColor(gt),ct=D.getClearAlpha(),ct<1&&D.setClearColor(16777215,.5),D.clear(),G&&Jt.render(ft);const se=D.toneMapping;D.toneMapping=os;const ne=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),y.setupLightsView(ht),dt===!0&&Nt.setGlobalState(D.clippingPlanes,ht),ta(w,ft,ht),ue.updateMultisampleRenderTarget(Rt),ue.updateRenderTargetMipmap(Rt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ie=0,$e=$.length;Ie<$e;Ie++){const Oe=$[Ie],De=Oe.object,ie=Oe.geometry,ze=Oe.material,_e=Oe.group;if(ze.side===Sa&&De.layers.test(ht.layers)){const gn=ze.side;ze.side=Qn,ze.needsUpdate=!0,fs(De,ft,ht,ie,ze,_e),ze.side=gn,ze.needsUpdate=!0,ye=!0}}ye===!0&&(ue.updateMultisampleRenderTarget(Rt),ue.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Gt,Ut,Yt),D.setClearColor(gt,ct),ne!==void 0&&(ht.viewport=ne),D.toneMapping=se}function ta(w,$,ft){const ht=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Rt=w.length;tt<Rt;tt++){const Bt=w[tt],Gt=Bt.object,Ut=Bt.geometry,Yt=Bt.group;let se=Bt.material;se.allowOverride===!0&&ht!==null&&(se=ht),Gt.layers.test(ft.layers)&&fs(Gt,$,ft,Ut,se,Yt)}}function fs(w,$,ft,ht,tt,Rt){w.onBeforeRender(D,$,ft,ht,tt,Rt),w.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),tt.onBeforeRender(D,$,ft,ht,w,Rt),tt.transparent===!0&&tt.side===Sa&&tt.forceSinglePass===!1?(tt.side=Qn,tt.needsUpdate=!0,D.renderBufferDirect(ft,$,ht,tt,w,Rt),tt.side=ls,tt.needsUpdate=!0,D.renderBufferDirect(ft,$,ht,tt,w,Rt),tt.side=Sa):D.renderBufferDirect(ft,$,ht,tt,w,Rt),w.onAfterRender(D,$,ft,ht,tt,Rt)}function ci(w,$,ft){$.isScene!==!0&&($=pt);const ht=Vt.get(w),tt=y.state.lights,Rt=y.state.shadowsArray,Bt=tt.state.version,Gt=xt.getParameters(w,tt.state,Rt,$,ft),Ut=xt.getProgramCacheKey(Gt);let Yt=ht.programs;ht.environment=w.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(w.isMeshStandardMaterial?je:Ye).get(w.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&w.envMap===null?$.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",Mt),Yt=new Map,ht.programs=Yt);let se=Yt.get(Ut);if(se!==void 0){if(ht.currentProgram===se&&ht.lightsStateVersion===Bt)return ba(w,Gt),se}else Gt.uniforms=xt.getUniforms(w),w.onBeforeCompile(Gt,D),se=xt.acquireProgram(Gt,Ut),Yt.set(Ut,se),ht.uniforms=Gt.uniforms;const ne=ht.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ne.clippingPlanes=Nt.uniform),ba(w,Gt),ht.needsLights=Rl(w),ht.lightsStateVersion=Bt,ht.needsLights&&(ne.ambientLightColor.value=tt.state.ambient,ne.lightProbe.value=tt.state.probe,ne.directionalLights.value=tt.state.directional,ne.directionalLightShadows.value=tt.state.directionalShadow,ne.spotLights.value=tt.state.spot,ne.spotLightShadows.value=tt.state.spotShadow,ne.rectAreaLights.value=tt.state.rectArea,ne.ltc_1.value=tt.state.rectAreaLTC1,ne.ltc_2.value=tt.state.rectAreaLTC2,ne.pointLights.value=tt.state.point,ne.pointLightShadows.value=tt.state.pointShadow,ne.hemisphereLights.value=tt.state.hemi,ne.directionalShadowMap.value=tt.state.directionalShadowMap,ne.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ne.spotShadowMap.value=tt.state.spotShadowMap,ne.spotLightMatrix.value=tt.state.spotLightMatrix,ne.spotLightMap.value=tt.state.spotLightMap,ne.pointShadowMap.value=tt.state.pointShadowMap,ne.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=se,ht.uniformsList=null,se}function hs(w){if(w.uniformsList===null){const $=w.currentProgram.getUniforms();w.uniformsList=Ac.seqWithValue($.seq,w.uniforms)}return w.uniformsList}function ba(w,$){const ft=Vt.get(w);ft.outputColorSpace=$.outputColorSpace,ft.batching=$.batching,ft.batchingColor=$.batchingColor,ft.instancing=$.instancing,ft.instancingColor=$.instancingColor,ft.instancingMorph=$.instancingMorph,ft.skinning=$.skinning,ft.morphTargets=$.morphTargets,ft.morphNormals=$.morphNormals,ft.morphColors=$.morphColors,ft.morphTargetsCount=$.morphTargetsCount,ft.numClippingPlanes=$.numClippingPlanes,ft.numIntersection=$.numClipIntersection,ft.vertexAlphas=$.vertexAlphas,ft.vertexTangents=$.vertexTangents,ft.toneMapping=$.toneMapping}function Al(w,$,ft,ht,tt){$.isScene!==!0&&($=pt),ue.resetTextureUnits();const Rt=$.fog,Bt=ht.isMeshStandardMaterial?$.environment:null,Gt=P===null?D.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:io,Ut=(ht.isMeshStandardMaterial?je:Ye).get(ht.envMap||Bt),Yt=ht.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,se=!!ft.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ne=!!ft.morphAttributes.position,ye=!!ft.morphAttributes.normal,Ie=!!ft.morphAttributes.color;let $e=os;ht.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=D.toneMapping);const Oe=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,De=Oe!==void 0?Oe.length:0,ie=Vt.get(ht),ze=y.state.lights;if(dt===!0&&(et===!0||w!==R)){const sn=w===R&&ht.id===C;Nt.setState(ht,w,sn)}let _e=!1;ht.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==ze.state.version||ie.outputColorSpace!==Gt||tt.isBatchedMesh&&ie.batching===!1||!tt.isBatchedMesh&&ie.batching===!0||tt.isBatchedMesh&&ie.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ie.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ie.instancing===!1||!tt.isInstancedMesh&&ie.instancing===!0||tt.isSkinnedMesh&&ie.skinning===!1||!tt.isSkinnedMesh&&ie.skinning===!0||tt.isInstancedMesh&&ie.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ie.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ie.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ie.instancingMorph===!1&&tt.morphTexture!==null||ie.envMap!==Ut||ht.fog===!0&&ie.fog!==Rt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Nt.numPlanes||ie.numIntersection!==Nt.numIntersection)||ie.vertexAlphas!==Yt||ie.vertexTangents!==se||ie.morphTargets!==ne||ie.morphNormals!==ye||ie.morphColors!==Ie||ie.toneMapping!==$e||ie.morphTargetsCount!==De)&&(_e=!0):(_e=!0,ie.__version=ht.version);let gn=ie.currentProgram;_e===!0&&(gn=ci(ht,$,tt));let $n=!1,Ne=!1,Aa=!1;const Ze=gn.getUniforms(),Bn=ie.uniforms;if(Dt.useProgram(gn.program)&&($n=!0,Ne=!0,Aa=!0),ht.id!==C&&(C=ht.id,Ne=!0),$n||R!==w){Dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ze.setValue(z,"projectionMatrix",w.projectionMatrix),Ze.setValue(z,"viewMatrix",w.matrixWorldInverse);const Ln=Ze.map.cameraPosition;Ln!==void 0&&Ln.setValue(z,bt.setFromMatrixPosition(w.matrixWorld)),zt.logarithmicDepthBuffer&&Ze.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ze.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,Ne=!0,Aa=!0)}if(tt.isSkinnedMesh){Ze.setOptional(z,tt,"bindMatrix"),Ze.setOptional(z,tt,"bindMatrixInverse");const sn=tt.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ze.setValue(z,"boneTexture",sn.boneTexture,ue))}tt.isBatchedMesh&&(Ze.setOptional(z,tt,"batchingTexture"),Ze.setValue(z,"batchingTexture",tt._matricesTexture,ue),Ze.setOptional(z,tt,"batchingIdTexture"),Ze.setValue(z,"batchingIdTexture",tt._indirectTexture,ue),Ze.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ze.setValue(z,"batchingColorTexture",tt._colorsTexture,ue));const un=ft.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ct.update(tt,ft,gn),(Ne||ie.receiveShadow!==tt.receiveShadow)&&(ie.receiveShadow=tt.receiveShadow,Ze.setValue(z,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Bn.envMap.value=Ut,Bn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(Bn.envMapIntensity.value=$.environmentIntensity),Ne&&(Ze.setValue(z,"toneMappingExposure",D.toneMappingExposure),ie.needsLights&&Fc(Bn,Aa),Rt&&ht.fog===!0&&Tt.refreshFogUniforms(Bn,Rt),Tt.refreshMaterialUniforms(Bn,ht,j,ot,y.state.transmissionRenderTarget[w.id]),Ac.upload(z,hs(ie),Bn,ue)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ac.upload(z,hs(ie),Bn,ue),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ze.setValue(z,"center",tt.center),Ze.setValue(z,"modelViewMatrix",tt.modelViewMatrix),Ze.setValue(z,"normalMatrix",tt.normalMatrix),Ze.setValue(z,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const sn=ht.uniformsGroups;for(let Ln=0,Ks=sn.length;Ln<Ks;Ln++){const zi=sn[Ln];he.update(zi,gn),he.bind(zi,gn)}}return gn}function Fc(w,$){w.ambientLightColor.needsUpdate=$,w.lightProbe.needsUpdate=$,w.directionalLights.needsUpdate=$,w.directionalLightShadows.needsUpdate=$,w.pointLights.needsUpdate=$,w.pointLightShadows.needsUpdate=$,w.spotLights.needsUpdate=$,w.spotLightShadows.needsUpdate=$,w.rectAreaLights.needsUpdate=$,w.hemisphereLights.needsUpdate=$}function Rl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,$,ft){const ht=Vt.get(w);ht.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Vt.get(w.texture).__webglTexture=$,Vt.get(w.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ft,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,$){const ft=Vt.get(w);ft.__webglFramebuffer=$,ft.__useDefaultFramebuffer=$===void 0};const uo=z.createFramebuffer();this.setRenderTarget=function(w,$=0,ft=0){P=w,B=$,O=ft;let ht=!0,tt=null,Rt=!1,Bt=!1;if(w){const Ut=Vt.get(w);if(Ut.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(z.FRAMEBUFFER,null),ht=!1;else if(Ut.__webglFramebuffer===void 0)ue.setupRenderTarget(w);else if(Ut.__hasExternalTextures)ue.rebindTextures(w,Vt.get(w.texture).__webglTexture,Vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ne=w.depthTexture;if(Ut.__boundDepthTexture!==ne){if(ne!==null&&Vt.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(w)}}const Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Bt=!0);const se=Vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[$])?tt=se[$][ft]:tt=se[$],Rt=!0):w.samples>0&&ue.useMultisampledRTT(w)===!1?tt=Vt.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?tt=se[ft]:tt=se,V.copy(w.viewport),J.copy(w.scissor),ut=w.scissorTest}else V.copy(Ht).multiplyScalar(j).floor(),J.copy(ae).multiplyScalar(j).floor(),ut=ge;if(ft!==0&&(tt=uo),Dt.bindFramebuffer(z.FRAMEBUFFER,tt)&&ht&&Dt.drawBuffers(w,tt),Dt.viewport(V),Dt.scissor(J),Dt.setScissorTest(ut),Rt){const Ut=Vt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ft)}else if(Bt){const Ut=$;for(let Yt=0;Yt<w.textures.length;Yt++){const se=Vt.get(w.textures[Yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Yt,se.__webglTexture,ft,Ut)}}else if(w!==null&&ft!==0){const Ut=Vt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ut.__webglTexture,ft)}C=-1},this.readRenderTargetPixels=function(w,$,ft,ht,tt,Rt,Bt,Gt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Ut){Dt.bindFramebuffer(z.FRAMEBUFFER,Ut);try{const Yt=w.textures[Gt],se=Yt.format,ne=Yt.type;if(!zt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=w.width-ht&&ft>=0&&ft<=w.height-tt&&(w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Gt),z.readPixels($,ft,ht,tt,Qt.convert(se),Qt.convert(ne),Rt))}finally{const Yt=P!==null?Vt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,$,ft,ht,tt,Rt,Bt,Gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Ut)if($>=0&&$<=w.width-ht&&ft>=0&&ft<=w.height-tt){Dt.bindFramebuffer(z.FRAMEBUFFER,Ut);const Yt=w.textures[Gt],se=Yt.format,ne=Yt.type;if(!zt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.bufferData(z.PIXEL_PACK_BUFFER,Rt.byteLength,z.STREAM_READ),w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Gt),z.readPixels($,ft,ht,tt,Qt.convert(se),Qt.convert(ne),0);const Ie=P!==null?Vt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,Ie);const $e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _T(z,$e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Rt),z.deleteBuffer(ye),z.deleteSync($e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,$=null,ft=0){const ht=Math.pow(2,-ft),tt=Math.floor(w.image.width*ht),Rt=Math.floor(w.image.height*ht),Bt=$!==null?$.x:0,Gt=$!==null?$.y:0;ue.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,ft,0,0,Bt,Gt,tt,Rt),Dt.unbindTexture()};const ds=z.createFramebuffer(),Hc=z.createFramebuffer();this.copyTextureToTexture=function(w,$,ft=null,ht=null,tt=0,Rt=null){Rt===null&&(tt!==0?(xl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=tt,tt=0):Rt=0);let Bt,Gt,Ut,Yt,se,ne,ye,Ie,$e;const Oe=w.isCompressedTexture?w.mipmaps[Rt]:w.image;if(ft!==null)Bt=ft.max.x-ft.min.x,Gt=ft.max.y-ft.min.y,Ut=ft.isBox3?ft.max.z-ft.min.z:1,Yt=ft.min.x,se=ft.min.y,ne=ft.isBox3?ft.min.z:0;else{const un=Math.pow(2,-tt);Bt=Math.floor(Oe.width*un),Gt=Math.floor(Oe.height*un),w.isDataArrayTexture?Ut=Oe.depth:w.isData3DTexture?Ut=Math.floor(Oe.depth*un):Ut=1,Yt=0,se=0,ne=0}ht!==null?(ye=ht.x,Ie=ht.y,$e=ht.z):(ye=0,Ie=0,$e=0);const De=Qt.convert($.format),ie=Qt.convert($.type);let ze;$.isData3DTexture?(ue.setTexture3D($,0),ze=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ue.setTexture2DArray($,0),ze=z.TEXTURE_2D_ARRAY):(ue.setTexture2D($,0),ze=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const _e=z.getParameter(z.UNPACK_ROW_LENGTH),gn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),$n=z.getParameter(z.UNPACK_SKIP_PIXELS),Ne=z.getParameter(z.UNPACK_SKIP_ROWS),Aa=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yt),z.pixelStorei(z.UNPACK_SKIP_ROWS,se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ne);const Ze=w.isDataArrayTexture||w.isData3DTexture,Bn=$.isDataArrayTexture||$.isData3DTexture;if(w.isDepthTexture){const un=Vt.get(w),sn=Vt.get($),Ln=Vt.get(un.__renderTarget),Ks=Vt.get(sn.__renderTarget);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let zi=0;zi<Ut;zi++)Ze&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get(w).__webglTexture,tt,ne+zi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.get($).__webglTexture,Rt,$e+zi)),z.blitFramebuffer(Yt,se,Bt,Gt,ye,Ie,Bt,Gt,z.DEPTH_BUFFER_BIT,z.NEAREST);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||w.isRenderTargetTexture||Vt.has(w)){const un=Vt.get(w),sn=Vt.get($);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,ds),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Hc);for(let Ln=0;Ln<Ut;Ln++)Ze?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,tt,ne+Ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,tt),Bn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,Rt,$e+Ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,Rt),tt!==0?z.blitFramebuffer(Yt,se,Bt,Gt,ye,Ie,Bt,Gt,z.COLOR_BUFFER_BIT,z.NEAREST):Bn?z.copyTexSubImage3D(ze,Rt,ye,Ie,$e+Ln,Yt,se,Bt,Gt):z.copyTexSubImage2D(ze,Rt,ye,Ie,Yt,se,Bt,Gt);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Bn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(ze,Rt,ye,Ie,$e,Bt,Gt,Ut,De,ie,Oe.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(ze,Rt,ye,Ie,$e,Bt,Gt,Ut,De,Oe.data):z.texSubImage3D(ze,Rt,ye,Ie,$e,Bt,Gt,Ut,De,ie,Oe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Rt,ye,Ie,Bt,Gt,De,ie,Oe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Rt,ye,Ie,Oe.width,Oe.height,De,Oe.data):z.texSubImage2D(z.TEXTURE_2D,Rt,ye,Ie,Bt,Gt,De,ie,Oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,$n),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Aa),Rt===0&&$.generateMipmaps&&z.generateMipmap(ze),Dt.unbindTexture()},this.initRenderTarget=function(w){Vt.get(w).__webglFramebuffer===void 0&&ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ue.setTextureCube(w,0):w.isData3DTexture?ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ue.setTexture2DArray(w,0):ue.setTexture2D(w,0),Dt.unbindTexture()},this.resetState=function(){B=0,O=0,P=null,Dt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}function $2({performance:o=!1,reduced:e=!1}){const i=be.useRef(null);return be.useEffect(()=>{const s=i.current;let l;try{l=new Sy({antialias:!o,alpha:!0})}catch{return}l.setPixelRatio(Math.min(devicePixelRatio,o?1:1.6)),s.appendChild(l.domElement);const c=new sy;c.fog=new Pc(725280,.045);const h=new Kn(55,1,.1,100);h.position.z=14,c.add(new hy(10477567,725280,1.4));const d=new Xp(61695,90,40);d.position.set(5,4,6),c.add(d);const m=new dl({color:1461859,roughness:.25,metalness:.85,emissive:61695,emissiveIntensity:.18}),p=[];for(let P=0;P<(o?5:9);P++){const C=new ji,R=new bn(new Ic(1,.22,12,36),m);C.add(R);for(let V=0;V<8;V++){const J=new bn(new Zs(.32,.55,.35),m),ut=V/8*Math.PI*2;J.position.set(Math.cos(ut)*1.15,Math.sin(ut)*1.15,0),J.rotation.z=ut,C.add(J)}C.position.set((Math.random()-.5)*20,(Math.random()-.5)*10,-4-Math.random()*7),C.rotation.set(Math.random(),Math.random(),0),c.add(C),p.push(C)}const _=new bn(new om(1.7,.42,o?80:160,18),new dl({color:947344,roughness:.15,metalness:.9,emissive:61695,emissiveIntensity:.25}));_.position.set(-6,1.5,-3),c.add(_);const g=o?350:1200,x=new Float32Array(g*3);for(let P=0;P<g;P++)x[P*3]=(Math.random()-.5)*30,x[P*3+1]=(Math.random()-.5)*16,x[P*3+2]=-Math.random()*14;const S=new In;S.setAttribute("position",new Mi(x,3));const E=new oy(S,new am({color:6809849,size:.05,transparent:!0,opacity:.8}));c.add(E);let A=0,M=0,y=0;const U=P=>{A=P.clientX/innerWidth-.5,M=P.clientY/innerHeight-.5},N=()=>y=scrollY;addEventListener("pointermove",U),addEventListener("scroll",N,{passive:!0});const D=()=>{l.setSize(innerWidth,innerHeight),h.aspect=innerWidth/innerHeight,h.updateProjectionMatrix()};D(),addEventListener("resize",D);const H=new my;let B;const O=()=>{B=requestAnimationFrame(O);const P=e?0:H.getElapsedTime();p.forEach((C,R)=>{C.rotation.z=P*(R%2?.25:-.2),C.position.y+=Math.sin(P+R)*.0015}),_.rotation.x=P*.25,_.rotation.y=P*.35,E.rotation.y=P*.02,h.position.x=A*2.2,h.position.y=-M*1.4-y*.0012,h.lookAt(0,0,-3),l.render(c,h)};return O(),()=>{cancelAnimationFrame(B),removeEventListener("pointermove",U),removeEventListener("scroll",N),removeEventListener("resize",D),l.dispose(),s.innerHTML=""}},[o,e]),Q.jsx("div",{ref:i,"aria-hidden":!0,className:"fixed inset-0 -z-10 opacity-80"})}function tC({workshop:o,onTask:e,performance:i=!1,reduced:s=!1}){const l=be.useRef(null),[c,h]=be.useState("اسحب للتدوير • اضغط العناصر المضيئة لإنجاز المهام");return be.useEffect(()=>{const d=l.current;if(!d)return;let m;try{m=new Sy({antialias:!i,powerPreference:"high-performance"})}catch{h("WebGL غير متاح على هذا الجهاز");return}m.setPixelRatio(Math.min(devicePixelRatio,i?1:1.8)),m.shadowMap.enabled=!i,m.shadowMap.type=Px,m.toneMapping=Bx,m.toneMappingExposure=1.15,d.appendChild(m.domElement);const p=new sy;p.background=new Me(725280),p.fog=new Pc(725280,.028);const _=new Kn(48,1,.1,100);let g=.6,x=1.05,S=13,E=g;p.add(new hy(10477567,1120295,1.1));const A=new d1(16777215,2.4);A.position.set(6,10,4),A.castShadow=!i,A.shadow.mapSize.set(1024,1024),p.add(A);const M=new Xp(61695,60,30);M.position.set(-5,4,3),p.add(M);const y=new Xp(16758891,35,25);y.position.set(5,3,-4),p.add(y);const U=(rt,pt=.45,G=.55,mt=0)=>new dl({color:rt,roughness:pt,metalness:G,emissive:mt,emissiveIntensity:mt?1.4:0}),N=(rt,pt,G,mt,z=0,$t=0,Kt=0,zt=p)=>{const Dt=new bn(new Zs(rt,pt,G),mt);return Dt.position.set(z,$t,Kt),Dt.castShadow=Dt.receiveShadow=!0,zt.add(Dt),Dt},D=(rt,pt,G,mt,z=0,$t=0,Kt=0,zt=p,Dt=28)=>{const te=new bn(new sm(rt,pt,G,Dt),mt);return te.position.set(z,$t,Kt),te.castShadow=te.receiveShadow=!0,zt.add(te),te},H=new bn(new Tl(34,24),new dl({color:1055278,roughness:.18,metalness:.75}));H.rotation.x=-Math.PI/2,H.receiveShadow=!0,p.add(H);const B=new g1(32,32,61695,1981023);B.position.y=.02,B.material.transparent=!0,B.material.opacity=.35,p.add(B);for(let rt=-3;rt<=3;rt++)N(3.6,5.4,.18,U(1254207,.6,.3),rt*3.8,2.7,-7.5);for(let rt=-2;rt<=2;rt++)D(.5,.7,.25,U(2236962,.3,.8,16769704),rt*4,5.6,-1),D(.03,.03,1.4,U(3355443),rt*4,6.4,-1);const O=(rt,pt)=>{N(3.2,.18,1.2,U(9067059,.7,.1),rt,1.05,pt),[[-1.4,-.45],[1.4,-.45],[-1.4,.45],[1.4,.45]].forEach(G=>N(.12,1,.12,U(3359061,.4,.8),rt+G[0],.5,pt+G[1])),N(.7,.35,.5,U(14427686,.5,.3),rt-.8,1.32,pt),N(.5,.12,.35,U(61695,.3,.2,61695),rt+.7,1.2,pt)};O(-4.6,2.6),O(4.6,2.6),O(0,-5.6);const P=[],C=(rt,pt)=>{rt.userData.task=pt,P.push(rt);const G=new bn(new Ic(.55,.035,10,40),U(61695,.2,.1,61695));G.position.copy(rt.position),G.rotation.x=Math.PI/2,p.add(G),rt.userData.ring=G},R=[];if(o==="robotics"){D(1.1,1.3,.5,U(3359061,.35,.85),0,.25,0);const rt=new ji;rt.position.y=.5,p.add(rt),N(.8,1.6,.8,U(16096779,.35,.6),0,.8,0,rt);const pt=new ji;pt.position.set(0,1.6,0),rt.add(pt),N(2.6,.45,.45,U(16498468,.3,.65),1.2,0,0,pt),D(.42,.42,.7,U(2042167,.3,.9),0,0,0,pt).rotation.x=Math.PI/2;const G=new ji;G.position.set(2.5,0,0),pt.add(G),N(2,.35,.35,U(15067115,.25,.8),.9,0,0,G),D(.34,.34,.6,U(1120295,.3,.9),0,0,0,G).rotation.x=Math.PI/2;const mt=new ji;mt.position.set(1.9,-.3,0),G.add(mt),N(.18,.8,.12,U(61695,.3,.5,61695),-.18,-.3,0,mt),N(.18,.8,.12,U(61695,.3,.5,61695),.18,-.3,0,mt);const z=N(.65,.65,.65,U(2278750,.4,.4),3.4,.35,1.6);C(z,2);const $t=D(.28,.28,.5,U(61695,.2,.3,61695),-3,1.5,-2);C($t,1);const Kt=D(.5,.5,.8,U(15680580,.35,.6),-2.6,.6,1.8);C(Kt,0),N(6,.25,1.1,U(2042167,.5,.7),0,.55,3.4);for(let zt=-2;zt<=2;zt++)N(.7,.55,.7,U(zt%2?3718648:16096779,.5,.3),zt*1.25,1,3.4);R.push(zt=>{rt.rotation.y=Math.sin(zt*.6)*.7,pt.rotation.z=.45+Math.sin(zt*.9)*.28,G.rotation.z=-.8+Math.cos(zt*.9)*.35,mt.rotation.y=zt*1.2})}else if(o==="ev"){const rt=new ji;p.add(rt),N(5.6,.85,2.2,U(959977,.18,.85),0,.95,0,rt),N(2.7,.8,1.95,new dl({color:725280,roughness:.08,metalness:.9,transparent:!0,opacity:.92}),-.2,1.7,0,rt),N(5.7,.22,2.25,U(1120295,.4,.8),0,.48,0,rt);const pt=[];[[-1.9,1.12],[1.9,1.12],[-1.9,-1.12],[1.9,-1.12]].forEach(($t,Kt)=>{const zt=D(.55,.55,.35,U(592139,.85,.1),$t[0],.55,$t[1],rt,36);zt.rotation.x=Math.PI/2;const Dt=D(.24,.24,.38,U(15067115,.2,.95),$t[0],.55,$t[1],rt,24);Dt.rotation.x=Math.PI/2,pt.push(zt,Dt),Kt===0&&C(zt,1)}),N(.25,.18,1.7,U(16777215,.2,.2,16777215),2.85,1.05,0,rt),N(.2,.16,1.7,U(15680580,.2,.2,15680580),-2.85,1.05,0,rt);const G=N(3.4,.35,1.5,U(2278750,.3,.5,1483594),0,.25,2.4);C(G,0),N(.8,1.7,.6,U(15067115,.35,.6),4.2,.85,-2.4),N(.55,.7,.08,U(61695,.2,.2,61695),4.2,1.25,-2.05);const mt=D(.22,.22,.7,U(16096779,.4,.5),3.2,.7,-1.6);mt.rotation.z=1.1,C(mt,2);const z=new Vp([new k(4.2,1.2,-2.1),new k(3.6,.4,-1.2),new k(2.8,.8,-.6)]);p.add(new bn(new Uc(z,24,.045,8),U(1120295,.6,.3))),R.push($t=>{rt.position.y=Math.sin($t*1.4)*.035,pt.forEach(Kt=>Kt.rotation.y=$t*.8),G.material.emissiveIntensity=1+Math.sin($t*3)*.6})}else{const rt=[];for(let mt=-2;mt<=2;mt++){const z=N(1.5,3.6,1,U(1120295,.35,.85),mt*2,1.8,-3.2);rt.push(z);for(let $t=0;$t<6;$t++){N(1.25,.32,.06,U(2042167,.4,.7),mt*2,.55+$t*.52,-2.66);const Kt=N(.09,.09,.05,U($t%2?2278750:61695,.2,.1,$t%2?2278750:61695),mt*2-.45,.55+$t*.52,-2.6);R.push(zt=>{Kt.material.emissiveIntensity=.6+Math.abs(Math.sin(zt*3+mt+$t))*1.8})}}C(rt[2],1);const pt=U(16096779,.5,.3);for(let mt=-1;mt<=1;mt++){const z=new Vp([new k(mt*2,3.4,-2.7),new k(mt*2+.7,2,0),new k(0,1.2,2.4)]),$t=new bn(new Uc(z,32,.04,8),mt===0?U(61695,.3,.2,61695):pt);p.add($t),mt===0&&C($t,0)}const G=N(3.2,1.8,.12,U(132631,.15,.6,959977),0,2.2,2.8);C(G,2);for(let mt=0;mt<7;mt++)N(2.6-mt%3*.5,.09,.05,U(61695,.2,.1,61695),-.2,2.85-mt*.22,2.72);N(4,.18,1.3,U(3359061,.5,.7),0,1,3.2),R.push(mt=>{G.material.emissiveIntensity=.8+Math.sin(mt*2)*.35})}const V=i?250:900,J=new Float32Array(V*3);for(let rt=0;rt<V;rt++)J[rt*3]=(Math.random()-.5)*26,J[rt*3+1]=Math.random()*7,J[rt*3+2]=(Math.random()-.5)*18;const ut=new In;ut.setAttribute("position",new Mi(J,3));const gt=new oy(ut,new am({color:61695,size:.045,transparent:!0,opacity:.75}));p.add(gt);const ct=()=>{const rt=d.clientWidth,pt=d.clientHeight||480;m.setSize(rt,pt),_.aspect=rt/pt,_.updateProjectionMatrix()};ct();const Y=new ResizeObserver(ct);Y.observe(d);let ot=!1,j=0,St=0;const Et=rt=>{ot=!0,j=rt.clientX,St=rt.clientY},Ht=()=>ot=!1,ae=rt=>{rt.clientX/innerWidth-.5,ot&&(E-=(rt.clientX-j)*.006,x=gT.clamp(x-(rt.clientY-St)*.004,.55,1.35),j=rt.clientX,St=rt.clientY)};d.addEventListener("pointerdown",Et),addEventListener("pointerup",Ht),d.addEventListener("pointermove",ae);const ge=new m1,F=new oe,dt=rt=>{const pt=m.domElement.getBoundingClientRect();F.set((rt.clientX-pt.left)/pt.width*2-1,-((rt.clientY-pt.top)/pt.height)*2+1),ge.setFromCamera(F,_);const G=ge.intersectObjects(P,!1)[0];G&&(e?.(G.object.userData.task),h("أحسنت! تم إنجاز مهمة داخل الورشة ✅"))};m.domElement.addEventListener("click",dt);const et=new my;let at;const bt=()=>{at=requestAnimationFrame(bt);const rt=s?0:et.getElapsedTime();g+=(E-g)*.06;const pt=S+Math.sin(rt*.35)*.5;_.position.set(Math.sin(g)*Math.sin(x)*pt,Math.cos(x)*pt+1.6,Math.cos(g)*Math.sin(x)*pt),_.lookAt(0,1.2,0),R.forEach(G=>G(rt)),gt.rotation.y=rt*.025,M.intensity=55+Math.sin(rt*2.2)*10,P.forEach((G,mt)=>{G.userData.ring&&(G.userData.ring.scale.setScalar(1+Math.sin(rt*3+mt)*.14),G.userData.ring.rotation.z=rt)}),m.render(p,_)};return bt(),()=>{cancelAnimationFrame(at),Y.disconnect(),d.removeEventListener("pointerdown",Et),removeEventListener("pointerup",Ht),d.removeEventListener("pointermove",ae),m.dispose(),d.innerHTML="",p.traverse(rt=>{rt.geometry?.dispose(),rt.material&&(Array.isArray(rt.material)?rt.material:[rt.material]).forEach(pt=>pt.dispose())})}},[o,i,s]),Q.jsxs("div",{className:"relative h-[480px] max-md:h-[380px] overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#0B1120]",children:[Q.jsx("div",{ref:l,className:"absolute inset-0 cursor-grab active:cursor-grabbing touch-none"}),Q.jsxs("div",{className:"absolute bottom-3 right-3 left-3 flex justify-between gap-2 text-xs",children:[Q.jsx("span",{className:"glass px-3 py-2 rounded-full",children:c}),Q.jsx("span",{className:"glass px-3 py-2 rounded-full text-cyan-200",children:"محاكاة 3D مدمجة"})]})]})}const Lc=[{id:"we",name:"مدارس WE للتكنولوجيا التطبيقية",cat:"اتصالات",spec:"البرمجة والشبكات والاتصالات",gov:"القاهرة والجيزة ومحافظات",min:230,partner:"المصرية للاتصالات WE"},{id:"sewedy",name:"أكاديمية السويدي للتكنولوجيا",cat:"اتصالات",spec:"الذكاء الاصطناعي والبرمجة",gov:"العاشر من رمضان",min:240,partner:"السويدي"},{id:"ghabbour",name:"مدرسة غبور للتكنولوجيا التطبيقية",cat:"صناعة",spec:"صيانة السيارات",gov:"القاهرة",min:210,partner:"غبور أوتو"},{id:"vw",name:"مدرسة فولكس فاجن",cat:"صناعة",spec:"ميكاترونيكس السيارات",gov:"القاهرة",min:220,partner:"فولكس فاجن"},{id:"dabaa",name:"مدرسة الضبعة النووية",cat:"صناعة",spec:"الطاقة النووية",gov:"مطروح",min:260,partner:"هيئة المحطات النووية"},{id:"elaraby",name:"مدارس العربي للتكنولوجيا",cat:"صناعة",spec:"الميكاترونيكس والإلكترونيات",gov:"المنوفية والقاهرة",min:225,partner:"مجموعة العربي"},{id:"btech",name:"مدرسة بي تك",cat:"تجارة",spec:"التسويق واللوجستيات",gov:"القاهرة",min:200,partner:"بي تك"},{id:"fathalla",name:"مدرسة فتح الله",cat:"تجارة",spec:"اللوجستيات وسلاسل الإمداد",gov:"الإسكندرية",min:195,partner:"فتح الله"},{id:"gold",name:"مدرسة إيجيبت جولد",cat:"متخصصة",spec:"الحلي والمجوهرات",gov:"القاهرة",min:205,partner:"إيجيبت جولد"},{id:"hotel",name:"مدارس الفندقة التطبيقية",cat:"متخصصة",spec:"الفندقة والسياحة",gov:"محافظات سياحية",min:190,partner:"شركاء فندقة"},{id:"agri",name:"مدارس الزراعة الحديثة",cat:"متخصصة",spec:"الزراعة الذكية",gov:"محافظات زراعية",min:190,partner:"شركاء زراعة"}],ll={robotics:{id:"robotics",name:"ورشة الميكاترونيكس والروبوتات",icon:"🦾",scene:"RoboticsScene",tasks:["افحص مفصل الذراع الروبوتية","عاير حساس المسافة","شغّل خط الإنتاج التجريبي"]},ev:{id:"ev",name:"ورشة صيانة السيارات الكهربائية",icon:"🚗",scene:"ElectricCarScene",tasks:["افحص بطارية السيارة","اختبر محرك العجلة","راجع دائرة الشحن"]},network:{id:"network",name:"ورشة البرمجة والشبكات",icon:"🖥️",scene:"NetworkScene",tasks:["وصّل كابل الشبكة","فعّل السيرفر","اختبر سرعة الاتصال"]}},yc=o=>String(o||"").toLowerCase().replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();function eC({cat:o="الكل",q:e="",gov:i=""}={}){const s=yc(e);return Lc.filter(l=>(o==="الكل"||l.cat===o)&&(!i||yc(l.gov).includes(yc(i)))&&(!s||yc(l.name+l.spec+l.partner+l.gov).includes(s)))}function nC(o,e){if(o=+o,e=+e,!o||!e)return{ok:!1,msg:"أدخل المجموع والسن",schools:[]};if(e>=18)return{ok:!1,msg:"السن لازم يكون أقل من 18 سنة",schools:[]};const i=Lc.filter(s=>o>=s.min);return{ok:i.length>0,msg:i.length?`مناسب مبدئيًا لـ ${i.length} مدرسة حسب الحد الاسترشادي`:"المجموع أقل من الحدود الاسترشادية الحالية، راجع تنسيق السنة",schools:i}}function iC(o,e){let i=0;for(const s of o+e)i=i*31+s.charCodeAt(0)>>>0;return"FA-"+i.toString(36).toUpperCase().padStart(6,"0").slice(0,6)}function Lx(o){return{type:"CHANGE_SCENE",gameObject:"WorkshopManager",method:"LoadWorkshop",value:ll[o]?.scene||o}}function $d(o,e){return e?Math.round(o/e*100):0}function aC(o=new Date){return[1,2,3].map(e=>{const i=new Date(o);return i.setDate(i.getDate()+e),i.setHours(17,0,0,0),i.toISOString()})}function sC({workshop:o,onTask:e,performance:i,reduced:s}){const l=be.useRef(null),c=be.useRef(null),h=be.useRef(null),[d,m]=be.useState("checking"),[p,_]=be.useState(0);be.useEffect(()=>{let x=!1;return fetch("unity-build/build.loader.js",{method:"HEAD"}).then(async S=>{if(x)return;if(!S.ok){m("fallback");return}m("loading");const E=document.createElement("script");E.src="unity-build/build.loader.js",E.onload=async()=>{try{const A=await window.createUnityInstance(l.current,{dataUrl:"unity-build/build.data",frameworkUrl:"unity-build/build.framework.js",codeUrl:"unity-build/build.wasm",streamingAssetsUrl:"unity-build/StreamingAssets",companyName:"FutureAcademy",productName:"VirtualWorkshops",productVersion:"1.0"},y=>_(Math.round(y*100)));if(x){A.Quit?.();return}h.current=A,m("unity");const M=Lx(o);A.SendMessage(M.gameObject,M.method,M.value)}catch{m("fallback")}},E.onerror=()=>m("fallback"),document.body.appendChild(E)}).catch(()=>!x&&m("fallback")),()=>{x=!0,h.current?.Quit?.()}},[]),be.useEffect(()=>{if(d==="unity"&&h.current){const x=Lx(o);h.current.SendMessage(x.gameObject,x.method,x.value)}},[o,d]);const g=()=>c.current?.requestFullscreen?.();return d==="fallback"?Q.jsxs("div",{ref:c,children:[Q.jsx(tC,{workshop:o,onTask:e,performance:i,reduced:s}),Q.jsx("button",{onClick:g,className:"btn-ghost mt-3",children:"⛶ ملء الشاشة"})]}):Q.jsxs("div",{ref:c,className:"relative h-[480px] max-md:h-[380px] rounded-3xl overflow-hidden border border-cyan-300/25 bg-black",children:[Q.jsx("canvas",{ref:l,className:"w-full h-full block"}),d!=="unity"&&Q.jsx("div",{className:"absolute inset-0 grid place-items-center bg-[#0B1120]/90",children:Q.jsxs("div",{className:"w-72 text-center",children:[Q.jsx("div",{className:"text-5xl mb-4 animate-pulse",children:"⚙️"}),Q.jsxs("p",{className:"mb-3",children:["جاري تحميل محرك Unity… ",p,"%"]}),Q.jsx("div",{className:"h-3 rounded-full bg-white/10 overflow-hidden",children:Q.jsx("div",{className:"h-full bg-cyan-300 transition-all",style:{width:p+"%"}})})]})}),Q.jsx("button",{onClick:g,className:"btn-ghost absolute bottom-3 left-3",children:"⛶ ملء الشاشة"})]})}const Ox=["القاهرة","الجيزة","الإسكندرية","المنوفية","مطروح","العاشر من رمضان","أخرى"],Sc=[["الافتتاحية والمشكلة الواقعية",10],["العرض العملي",20],["التطبيق داخل المحاكي",30],["التقييم والشهادة",15]],rC=[["نظام الدراسة","🎓","3 سنوات • 70% تدريب عملي بالمصانع • 30% نظري • مصروفات رمزية 100-200 جنيه"],["شروط القبول","📋","شهادة إعدادية بتنسيق 190-260 درجة • السن أقل من 18 • اختبارات إنجليزي ورياضيات وعلوم • مقابلة شخصية"],["المميزات","🏆","دبلوم دولي • مكافآت مالية أثناء التدريب • أولوية التعيين بالشركات الشريكة"],["المسارات الجامعية","🚀","الجامعات التكنولوجية • المعاهد الفنية • كليات الهندسة والحاسبات بالمعادلة"]];function oC(){const[o,e]=be.useState("robotics"),[i,s]=be.useState(()=>JSON.parse(localStorage.getItem("fa-done")||"{}")),[l,c]=be.useState(localStorage.getItem("fa-role")||"فني متدرب"),[h,d]=be.useState(localStorage.getItem("fa-perf")==="1"),[m,p]=be.useState(matchMedia("(prefers-reduced-motion: reduce)").matches),[_,g]=be.useState("الكل"),[x,S]=be.useState(""),[E,A]=be.useState(""),[M,y]=be.useState([]),[U,N]=be.useState(""),[D,H]=be.useState(""),[B,O]=be.useState(null),[P,C]=be.useState({name:"",gov:"القاهرة",spec:"الميكاترونيكس والروبوتات",device:"موبايل",slot:""}),[R,V]=be.useState(()=>JSON.parse(localStorage.getItem("fa-pass")||"null")),[J,ut]=be.useState(0),[gt,ct]=be.useState(Sc[0][1]*60),[Y,ot]=be.useState(!1),[j,St]=be.useState(0),Et=be.useMemo(aC,[]),Ht=ll[o].tasks,ae=i[o]||[],ge=Object.values(i).flat().length,F=9,dt=$d(ge,F);be.useEffect(()=>{localStorage.setItem("fa-done",JSON.stringify(i))},[i]),be.useEffect(()=>{localStorage.setItem("fa-role",l)},[l]),be.useEffect(()=>{localStorage.setItem("fa-perf",h?"1":"0")},[h]),be.useEffect(()=>{if(!Y)return;const G=setInterval(()=>ct(mt=>mt>0?mt-1:(ut(z=>{const $t=Math.min(z+1,3);return ct(Sc[$t][1]*60),z===3&&ot(!1),$t}),0)),1e3);return()=>clearInterval(G)},[Y]);const et=G=>s(mt=>{const z=new Set(mt[o]||[]);return z.add(G),{...mt,[o]:[...z]}}),at=eC({cat:_,q:x,gov:E}),bt=G=>{G.preventDefault();const mt={...P,role:l,code:iC(P.name,P.spec),slot:P.slot||Et[0],created:new Date().toISOString()};V(mt),localStorage.setItem("fa-pass",JSON.stringify(mt))},rt=async()=>{if(!R)return;const G=`بطاقة دخول أكاديمية المستقبل
${R.name} • ${R.spec}
الكود: ${R.code}`;navigator.share?await navigator.share({title:"بطاقة دخول 3D",text:G}).catch(()=>{}):await navigator.clipboard?.writeText(G)},pt=[["#hero","ابدأ من هنا واختر دورك"],["#lab","ادخل الورشة واضغط العناصر المضيئة"],["#guide","اقلب البطاقات لتعرف نظام الدراسة"],["#schools","فلتر المدارس وقارن بينها"],["#booking","احجز واصدر بطاقتك وشهادتك"]];return Q.jsxs("div",{className:"min-h-screen text-white",children:[Q.jsx($2,{performance:h,reduced:m}),Q.jsx("header",{className:"fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#0B1120]/70 border-b border-white/10",children:Q.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap",children:[Q.jsxs("a",{href:"#hero",className:"font-black text-lg",children:["⚙️ أكاديمية ",Q.jsx("span",{className:"text-cyan-300",children:"المستقبل"})]}),Q.jsxs("nav",{className:"flex gap-3 text-sm max-md:hidden",children:[Q.jsx("a",{href:"#lab",children:"المختبر 3D"}),Q.jsx("a",{href:"#guide",children:"الدليل"}),Q.jsx("a",{href:"#schools",children:"المدارس"}),Q.jsx("a",{href:"#booking",children:"الحجز"})]}),Q.jsxs("div",{className:"mr-auto flex gap-2 flex-wrap",children:[Q.jsxs("select",{"aria-label":"الدور",value:l,onChange:G=>c(G.target.value),className:"input !w-auto !py-1.5",children:[Q.jsx("option",{children:"فني متدرب"}),Q.jsx("option",{children:"مهندس متدرب"}),Q.jsx("option",{children:"ولي أمر"})]}),Q.jsx("button",{className:"btn-ghost !py-1.5",onClick:()=>d(!h),children:h?"⚡ وضع الأداء: يعمل":"وضع الأداء"}),Q.jsx("button",{className:"btn-ghost !py-1.5",onClick:()=>p(!m),children:m?"الحركة: مخفضة":"تقليل الحركة"}),Q.jsx("button",{className:"btn-ghost !py-1.5",onClick:()=>{St(1),document.querySelector("#hero")?.scrollIntoView({behavior:"smooth"})},children:"🧭 جولة"})]})]})}),Q.jsxs("main",{className:"max-w-7xl mx-auto px-4 pt-28 pb-20 space-y-24",children:[Q.jsxs("section",{id:"hero",className:"text-center py-14",children:[Q.jsx("p",{className:"glass inline-block px-4 py-2 rounded-full text-cyan-200 text-sm",children:"مصنع ومختبر افتراضي ثلاثي الأبعاد • Virtual Industrial Metaverse"}),Q.jsxs("h1",{className:"text-5xl max-md:text-3xl font-black leading-tight mt-6",children:["عِش تجربة التدريب العملي ",Q.jsx("span",{className:"text-cyan-300 drop-shadow-[0_0_18px_#00F0FF]",children:"ثلاثي الأبعاد"}),Q.jsx("br",{}),"لمدارس التكنولوجيا التطبيقية"]}),Q.jsxs("p",{className:"text-slate-300 max-w-2xl mx-auto mt-5",children:["ادخل كـ",l," إلى ورش حقيقية من منزلك: جرّب المعدات بيدك، أنجز مهام تفاعلية، واحصل على بطاقة دخول وشهادة تجريبية."]}),Q.jsxs("div",{className:"flex gap-3 justify-center mt-8 flex-wrap",children:[Q.jsx("a",{href:"#lab",className:"btn-primary",children:"🥽 ادخل المختبر الافتراضي 3D"}),Q.jsx("a",{href:"#schools",className:"btn-ghost !px-6 !py-3",children:"استكشف المدارس والتخصصات"})]}),Q.jsx("div",{className:"grid grid-cols-4 max-md:grid-cols-2 gap-3 mt-12 text-center",children:[["70%","تدريب عملي"],["3","ورش محاكاة"],[dt+"%","تقدمك الكلي"],["75 د","ورشة كاملة"]].map(G=>Q.jsxs("div",{className:"glass rounded-3xl p-5",children:[Q.jsx("b",{className:"text-3xl text-cyan-300",children:G[0]}),Q.jsx("p",{className:"text-slate-300 text-sm mt-1",children:G[1]})]},G[1]))})]}),Q.jsxs("section",{id:"lab",children:[Q.jsx("h2",{className:"h2",children:"🏭 المختبر الافتراضي التفاعلي"}),Q.jsx("p",{className:"sub",children:"بدّل بين الورش، دوّر الكاميرا بالسحب، واضغط العناصر المضيئة لإنجاز المهام وجمع النقاط."}),Q.jsx("div",{className:"flex gap-2 flex-wrap mb-4",children:Object.values(ll).map(G=>Q.jsxs("button",{onClick:()=>e(G.id),className:o===G.id?"btn-primary":"btn-ghost",children:[G.icon," ",G.name]},G.id))}),Q.jsxs("div",{className:"grid lg:grid-cols-[1fr_320px] gap-4",children:[Q.jsx(sC,{workshop:o,onTask:et,performance:h,reduced:m}),Q.jsxs("aside",{className:"glass rounded-3xl p-5 space-y-4",children:[Q.jsxs("div",{children:[Q.jsxs("div",{className:"flex justify-between text-sm",children:[Q.jsxs("span",{children:["مهام ",ll[o].name]}),Q.jsxs("b",{children:[$d(ae.length,Ht.length),"%"]})]}),Q.jsx("div",{className:"h-3 bg-white/10 rounded-full mt-2 overflow-hidden",children:Q.jsx("div",{className:"h-full bg-gradient-to-l from-cyan-300 to-emerald-400 transition-all",style:{width:$d(ae.length,Ht.length)+"%"}})})]}),Ht.map((G,mt)=>Q.jsxs("button",{onClick:()=>et(mt),className:"w-full text-right glass rounded-2xl p-3 flex gap-2",children:[Q.jsx("span",{children:ae.includes(mt)?"✅":"⬜"}),Q.jsx("span",{className:ae.includes(mt)?"line-through text-slate-400":"",children:G})]},G)),Q.jsxs("div",{className:"border-t border-white/10 pt-4",children:[Q.jsx("b",{children:"⏱️ مؤقت الورشة"}),Q.jsxs("p",{className:"text-4xl font-black text-cyan-300 my-2",dir:"ltr",children:[String(Math.floor(gt/60)).padStart(2,"0"),":",String(gt%60).padStart(2,"0")]}),Q.jsx("div",{className:"space-y-1 text-sm",children:Sc.map((G,mt)=>Q.jsxs("p",{className:mt===J?"text-cyan-200 font-bold":"text-slate-400",children:[mt===J?"▶":"•"," ",G[0]," — ",G[1]," د"]},G[0]))}),Q.jsxs("div",{className:"flex gap-2 mt-3",children:[Q.jsx("button",{className:"btn-primary flex-1",onClick:()=>ot(!Y),children:Y?"إيقاف":"ابدأ"}),Q.jsx("button",{className:"btn-ghost",onClick:()=>{ut(0),ct(Sc[0][1]*60),ot(!1)},children:"تصفير"})]})]})]})]})]}),Q.jsxs("section",{id:"guide",children:[Q.jsx("h2",{className:"h2",children:"📚 الدليل الشامل لمدارس التكنولوجيا التطبيقية"}),Q.jsx("p",{className:"sub",children:"اضغط أي بطاقة لقلبها."}),Q.jsx("div",{className:"grid md:grid-cols-4 gap-4",children:rC.map(G=>Q.jsx(lC,{title:G[0],icon:G[1],body:G[2]},G[0]))}),Q.jsxs("div",{className:"glass rounded-3xl p-6 mt-6",children:[Q.jsx("h3",{className:"font-black text-xl mb-3",children:"✅ فاحص الأهلية السريع"}),Q.jsxs("div",{className:"flex gap-3 flex-wrap",children:[Q.jsx("input",{className:"input !w-40",type:"number",placeholder:"مجموع الإعدادية",value:U,onChange:G=>N(G.target.value)}),Q.jsx("input",{className:"input !w-32",type:"number",placeholder:"السن",value:D,onChange:G=>H(G.target.value)}),Q.jsx("button",{className:"btn-primary",onClick:()=>O(nC(U,D)),children:"افحص"})]}),B&&Q.jsxs("div",{className:"mt-4",children:[Q.jsx("p",{className:B.ok?"text-emerald-300":"text-amber-300",children:B.msg}),Q.jsx("div",{className:"flex gap-2 flex-wrap mt-2",children:B.schools.map(G=>Q.jsx("span",{className:"glass px-3 py-1 rounded-full text-sm",children:G.name},G.id))}),Q.jsx("p",{className:"text-xs text-slate-400 mt-2",children:"حدود استرشادية من محتوى المنصة، والتنسيق الرسمي يتغير كل سنة."})]})]})]}),Q.jsxs("section",{id:"schools",children:[Q.jsx("h2",{className:"h2",children:"🗺️ خريطة التخصصات والمدارس"}),Q.jsxs("div",{className:"flex gap-2 flex-wrap mb-4",children:[["الكل","اتصالات","صناعة","تجارة","متخصصة"].map(G=>Q.jsx("button",{onClick:()=>g(G),className:_===G?"btn-primary":"btn-ghost",children:G},G)),Q.jsx("input",{className:"input !w-56",placeholder:"ابحث مدرسة أو تخصص…",value:x,onChange:G=>S(G.target.value)}),Q.jsxs("select",{className:"input !w-44",value:E,onChange:G=>A(G.target.value),children:[Q.jsx("option",{value:"",children:"كل المحافظات"}),Ox.map(G=>Q.jsx("option",{children:G},G))]})]}),at.length===0?Q.jsx("div",{className:"glass rounded-3xl p-8 text-center",children:"لا نتائج مطابقة. جرّب كلمة أخرى أو أعد الفلاتر."}):Q.jsx("div",{className:"grid md:grid-cols-3 gap-4",children:at.map(G=>Q.jsxs("article",{className:"glass card3d rounded-3xl p-5",children:[Q.jsx("span",{className:"text-cyan-300 text-sm",children:G.cat}),Q.jsx("h3",{className:"font-black text-lg mt-1",children:G.name}),Q.jsxs("p",{className:"text-slate-300 text-sm mt-2",children:["🛠️ ",G.spec,Q.jsx("br",{}),"📍 ",G.gov,Q.jsx("br",{}),"🤝 الشريك: ",G.partner,Q.jsx("br",{}),"🎯 حد استرشادي: ",G.min," درجة"]}),Q.jsx("button",{className:"btn-ghost mt-4",onClick:()=>y(mt=>mt.includes(G.id)?mt.filter(z=>z!==G.id):[...mt.slice(-2),G.id]),children:M.includes(G.id)?"إزالة من المقارنة":"＋ قارن"})]},G.id))}),M.length>1&&Q.jsxs("div",{className:"glass rounded-3xl p-5 mt-6 overflow-x-auto",children:[Q.jsx("h3",{className:"font-black mb-3",children:"⚖️ مقارنة المدارس"}),Q.jsxs("table",{className:"w-full text-sm",children:[Q.jsx("thead",{children:Q.jsxs("tr",{children:[Q.jsx("th",{className:"th",children:"وجه المقارنة"}),M.map(G=>Q.jsx("th",{className:"th",children:Lc.find(mt=>mt.id===G).name},G))]})}),Q.jsx("tbody",{children:[["التخصص","spec"],["المكان","gov"],["الشريك","partner"],["الحد الاسترشادي","min"]].map(G=>Q.jsxs("tr",{children:[Q.jsx("td",{className:"td font-bold",children:G[0]}),M.map(mt=>Q.jsx("td",{className:"td",children:Lc.find(z=>z.id===mt)[G[1]]},mt))]},G[1]))})]})]})]}),Q.jsxs("section",{id:"booking",children:[Q.jsx("h2",{className:"h2",children:"🎫 حجز الورشة وإصدار الشهادة التجريبية"}),Q.jsxs("div",{className:"grid lg:grid-cols-2 gap-5",children:[Q.jsxs("form",{onSubmit:bt,className:"glass rounded-3xl p-6 space-y-3",children:[Q.jsx("input",{required:!0,className:"input",placeholder:"الاسم بالكامل",value:P.name,onChange:G=>C({...P,name:G.target.value})}),Q.jsx("select",{className:"input",value:P.gov,onChange:G=>C({...P,gov:G.target.value}),children:Ox.map(G=>Q.jsx("option",{children:G},G))}),Q.jsxs("select",{className:"input",value:P.spec,onChange:G=>C({...P,spec:G.target.value}),children:[Object.values(ll).map(G=>Q.jsx("option",{children:G.name.replace("ورشة ","")},G.id)),Q.jsx("option",{children:"الدوائر الكهربائية"}),Q.jsx("option",{children:"صيانة السيارات"})]}),Q.jsxs("select",{className:"input",value:P.device,onChange:G=>C({...P,device:G.target.value}),children:[Q.jsx("option",{children:"موبايل"}),Q.jsx("option",{children:"تابلت"}),Q.jsx("option",{children:"كمبيوتر"}),Q.jsx("option",{children:"نظارة VR"})]}),Q.jsx("label",{className:"text-sm text-slate-300",children:"موعد الورشة القادم"}),Q.jsxs("select",{className:"input",value:P.slot,onChange:G=>C({...P,slot:G.target.value}),children:[Q.jsx("option",{value:"",children:"أقرب موعد"}),Et.map(G=>Q.jsx("option",{value:G,children:new Date(G).toLocaleString("ar-EG")},G))]}),Q.jsx("button",{className:"btn-primary w-full !py-3",children:"اصدر بطاقة الدخول الرقمية 3D"}),Q.jsx("p",{className:"text-xs text-slate-400",children:"تُحفظ البطاقة على جهازك فقط."})]}),Q.jsx("div",{children:R?Q.jsxs("div",{className:"space-y-4",children:[Q.jsxs("div",{className:"pass3d rounded-3xl p-6 border border-cyan-300/40",children:[Q.jsx("p",{className:"text-cyan-200 text-sm",children:"3D VIRTUAL PASS • أكاديمية المستقبل"}),Q.jsx("h3",{className:"text-3xl font-black mt-3",children:R.name}),Q.jsxs("p",{className:"mt-2",children:[R.role," • ",R.spec,Q.jsx("br",{}),"📍 ",R.gov," • 📱 ",R.device,Q.jsx("br",{}),"🕔 ",new Date(R.slot).toLocaleString("ar-EG")]}),Q.jsx("p",{className:"font-mono text-2xl tracking-widest mt-5",dir:"ltr",children:R.code}),Q.jsx("div",{className:"qr","aria-hidden":!0,children:Array.from({length:81}).map((G,mt)=>Q.jsx("span",{className:(mt*7+R.code.charCodeAt(mt%R.code.length))%3?"bg-white":"bg-transparent"},mt))})]}),Q.jsxs("div",{className:"glass rounded-3xl p-6 text-center border !border-amber-300/40",children:[Q.jsx("p",{className:"text-4xl",children:"🏅"}),Q.jsx("h3",{className:"font-black text-xl mt-2",children:"شهادة إتمام تجريبية"}),Q.jsxs("p",{className:"text-slate-300 mt-2",children:["تشهد أكاديمية المستقبل بأن ",Q.jsx("b",{className:"text-white",children:R.name})," أنجز ",ge," من ",F," مهام ورش افتراضية (",dt,"%)."]}),dt<100&&Q.jsx("p",{className:"text-amber-300 text-sm mt-2",children:"أكمل باقي المهام داخل المختبر لتصل الشهادة إلى 100%."})]}),Q.jsxs("div",{className:"flex gap-2",children:[Q.jsx("button",{className:"btn-primary flex-1",onClick:rt,children:"مشاركة / نسخ البطاقة"}),Q.jsx("button",{className:"btn-ghost flex-1",onClick:()=>print(),children:"🖨️ طباعة"})]})]}):Q.jsx("div",{className:"glass rounded-3xl p-8 text-center text-slate-300",children:"املأ النموذج وستظهر بطاقتك ثلاثية الأبعاد وشهادتك هنا فورًا."})})]})]})]}),Q.jsxs("footer",{className:"border-t border-white/10 py-8 text-center text-slate-400 text-sm",children:["أكاديمية المستقبل © ",new Date().getFullYear()," • منصة تعليمية تجريبية لمدارس التكنولوجيا التطبيقية"]}),j>0&&Q.jsxs("div",{className:"fixed bottom-5 inset-x-4 z-50 max-w-md mx-auto glass rounded-3xl p-5 text-center shadow-2xl",children:[Q.jsx("p",{className:"font-bold",children:pt[j-1][1]}),Q.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:[j," / ",pt.length]}),Q.jsxs("div",{className:"flex gap-2 mt-4",children:[Q.jsx("button",{className:"btn-ghost flex-1",onClick:()=>St(0),children:"إنهاء"}),Q.jsx("button",{className:"btn-primary flex-1",onClick:()=>{j>=pt.length?St(0):(St(j+1),document.querySelector(pt[j][0])?.scrollIntoView({behavior:"smooth"}))},children:"التالي"})]})]})]})}function lC({title:o,icon:e,body:i}){const[s,l]=be.useState(!1);return Q.jsx("button",{onClick:()=>l(!s),"aria-pressed":s,className:"flip h-52 text-right",children:Q.jsxs("span",{className:"flip-inner "+(s?"flipped":""),children:[Q.jsxs("span",{className:"flip-face glass",children:[Q.jsx("span",{className:"text-5xl",children:e}),Q.jsx("b",{className:"text-xl mt-4",children:o}),Q.jsx("small",{className:"text-cyan-300 mt-2",children:"اضغط للقلب ↻"})]}),Q.jsxs("span",{className:"flip-face flip-back glass",children:[Q.jsx("b",{className:"text-cyan-300",children:o}),Q.jsx("span",{className:"leading-8 mt-3",children:i})]})]})})}pE.createRoot(document.getElementById("root")).render(Q.jsx(oE.StrictMode,{children:Q.jsx(oC,{})}));"serviceWorker"in navigator&&addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
