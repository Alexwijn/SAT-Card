var z=globalThis,B=z.ShadowRoot&&(z.ShadyCSS===void 0||z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,X=Symbol(),ce=new WeakMap,T=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==X)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(B&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=ce.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&ce.set(t,e))}return e}toString(){return this.cssText}},pe=a=>new T(typeof a=="string"?a:a+"",void 0,X),J=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((i,s,n)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[n+1],a[0]);return new T(t,a,X)},he=(a,e)=>{if(B)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=z.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,a.appendChild(i)}},Y=B?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return pe(t)})(a):a;var{is:Te,defineProperty:Pe,getOwnPropertyDescriptor:Oe,getOwnPropertyNames:Me,getOwnPropertySymbols:Ne,getPrototypeOf:He}=Object,j=globalThis,ue=j.trustedTypes,Ve=ue?ue.emptyScript:"",Ue=j.reactiveElementPolyfillSupport,P=(a,e)=>a,Z={toAttribute(a,e){switch(e){case Boolean:a=a?Ve:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},fe=(a,e)=>!Te(a,e),me={attribute:!0,type:String,converter:Z,reflect:!1,useDefault:!1,hasChanged:fe};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=me){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&Pe(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:n}=Oe(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:s,set(r){let d=s?.call(this);n?.call(this,r),this.requestUpdate(e,d,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??me}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let e=He(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let t=this.properties,i=[...Me(t),...Ne(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(Y(s))}else e!==void 0&&t.push(Y(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:Z).toAttribute(t,i.type);this._$Em=e,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let n=i.getPropertyOptions(s),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Z;this._$Em=s;let d=r.fromAttribute(t,n.type);this[s]=d??this._$Ej?.get(s)??d,this._$Em=null}}requestUpdate(e,t,i,s=!1,n){if(e!==void 0){let r=this.constructor;if(s===!1&&(n=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??fe)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),n!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,n]of i){let{wrapped:r}=n,d=this[s];r!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,n,d)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[P("elementProperties")]=new Map,v[P("finalized")]=new Map,Ue?.({ReactiveElement:v}),(j.reactiveElementVersions??=[]).push("2.1.2");var re=globalThis,ge=a=>a,F=re.trustedTypes,ye=F?F.createPolicy("lit-html",{createHTML:a=>a}):void 0,we="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,Ae="?"+b,De=`<${Ae}>`,A=document,M=()=>A.createComment(""),N=a=>a===null||typeof a!="object"&&typeof a!="function",ae=Array.isArray,Ie=a=>ae(a)||typeof a?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ve=/-->/g,$e=/>/g,x=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),be=/'/g,_e=/"/g,Se=/^(?:script|style|textarea|title)$/i,oe=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),p=oe(1),le=oe(2),st=oe(3),S=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),xe=new WeakMap,w=A.createTreeWalker(A,129);function Ee(a,e){if(!ae(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return ye!==void 0?ye.createHTML(e):e}var Le=(a,e)=>{let t=a.length-1,i=[],s,n=e===2?"<svg>":e===3?"<math>":"",r=O;for(let d=0;d<t;d++){let o=a[d],u,f,m=-1,y=0;for(;y<o.length&&(r.lastIndex=y,f=r.exec(o),f!==null);)y=r.lastIndex,r===O?f[1]==="!--"?r=ve:f[1]!==void 0?r=$e:f[2]!==void 0?(Se.test(f[2])&&(s=RegExp("</"+f[2],"g")),r=x):f[3]!==void 0&&(r=x):r===x?f[0]===">"?(r=s??O,m=-1):f[1]===void 0?m=-2:(m=r.lastIndex-f[2].length,u=f[1],r=f[3]===void 0?x:f[3]==='"'?_e:be):r===_e||r===be?r=x:r===ve||r===$e?r=O:(r=x,s=void 0);let $=r===x&&a[d+1].startsWith("/>")?" ":"";n+=r===O?o+De:m>=0?(i.push(u),o.slice(0,m)+we+o.slice(m)+b+$):o+b+(m===-2?d:$)}return[Ee(a,n+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},H=class a{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let n=0,r=0,d=e.length-1,o=this.parts,[u,f]=Le(e,t);if(this.el=a.createElement(u,i),w.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(s=w.nextNode())!==null&&o.length<d;){if(s.nodeType===1){if(s.hasAttributes())for(let m of s.getAttributeNames())if(m.endsWith(we)){let y=f[r++],$=s.getAttribute(m).split(b),L=/([.?@])?(.*)/.exec(y);o.push({type:1,index:n,name:L[2],strings:$,ctor:L[1]==="."?te:L[1]==="?"?ie:L[1]==="@"?se:R}),s.removeAttribute(m)}else m.startsWith(b)&&(o.push({type:6,index:n}),s.removeAttribute(m));if(Se.test(s.tagName)){let m=s.textContent.split(b),y=m.length-1;if(y>0){s.textContent=F?F.emptyScript:"";for(let $=0;$<y;$++)s.append(m[$],M()),w.nextNode(),o.push({type:2,index:++n});s.append(m[y],M())}}}else if(s.nodeType===8)if(s.data===Ae)o.push({type:2,index:n});else{let m=-1;for(;(m=s.data.indexOf(b,m+1))!==-1;)o.push({type:7,index:n}),m+=b.length-1}n++}}static createElement(e,t){let i=A.createElement("template");return i.innerHTML=e,i}};function k(a,e,t=a,i){if(e===S)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,n=N(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(a),s._$AT(a,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=k(a,s._$AS(a,e.values),s,i)),e}var ee=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??A).importNode(t,!0);w.currentNode=s;let n=w.nextNode(),r=0,d=0,o=i[0];for(;o!==void 0;){if(r===o.index){let u;o.type===2?u=new V(n,n.nextSibling,this,e):o.type===1?u=new o.ctor(n,o.name,o.strings,this,e):o.type===6&&(u=new ne(n,this,e)),this._$AV.push(u),o=i[++d]}r!==o?.index&&(n=w.nextNode(),r++)}return w.currentNode=A,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},V=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),N(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==S&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ie(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=H.createElement(Ee(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let n=new ee(s,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(e){let t=xe.get(e.strings);return t===void 0&&xe.set(e.strings,t=new H(e)),t}k(e){ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let n of e)s===t.length?t.push(i=new a(this.O(M()),this.O(M()),this,this.options)):i=t[s],i._$AI(n),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=ge(e).nextSibling;ge(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=c}_$AI(e,t=this,i,s){let n=this.strings,r=!1;if(n===void 0)e=k(this,e,t,0),r=!N(e)||e!==this._$AH&&e!==S,r&&(this._$AH=e);else{let d=e,o,u;for(e=n[0],o=0;o<n.length-1;o++)u=k(this,d[i+o],t,o),u===S&&(u=this._$AH[o]),r||=!N(u)||u!==this._$AH[o],u===c?e=c:e!==c&&(e+=(u??"")+n[o+1]),this._$AH[o]=u}r&&!s&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},te=class extends R{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},ie=class extends R{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},se=class extends R{constructor(e,t,i,s,n){super(e,t,i,s,n),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??c)===S)return;let i=this._$AH,s=e===c&&i!==c||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==c&&(i===c||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ne=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var ze=re.litHtmlPolyfillSupport;ze?.(H,V),(re.litHtmlVersions??=[]).push("3.3.3");var Ce=(a,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let n=t?.renderBefore??null;i._$litPart$=s=new V(e.insertBefore(M(),n),n,void 0,t??{})}return s._$AI(a),s};var de=globalThis,g=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ce(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};g._$litElement$=!0,g.finalized=!0,de.litElementHydrateSupport?.({LitElement:g});var Be=de.litElementPolyfillSupport;Be?.({LitElement:g});(de.litElementVersions??=[]).push("4.2.2");var q="sat",U="main",je=["pid","heat-loss","open-window","room-balance","preheat-rate","residual-heat","time-on-target"],E=class a{static load(e){return e.callWS({type:"config/entity_registry/list"})}static climates(e){return e.filter(t=>t.platform===q&&t.entity_id.startsWith("climate.")).map(t=>t.entity_id)}static find(e,t){let i=e.find(r=>r.entity_id===t&&r.platform===q);if(!i?.config_entry_id)return;let s=`${i.config_entry_id}-`,n={climate:t,shared:{},rooms:{}};for(let r of e){if(r.config_entry_id!==i.config_entry_id||!r.unique_id.startsWith(s))continue;let d=r.unique_id.slice(s.length),o=je.find(f=>a.roomId(d,f)!==void 0);if(o===void 0){n.shared[d]=r.entity_id;continue}let u=a.roomId(d,o);n.rooms[u]={...n.rooms[u],[o]:r.entity_id}}return n}static roomId(e,t){if(!e.endsWith(`-${t}`))return;let i=e.slice(0,-(t.length+1));return i===U||i.includes(".")?i:void 0}};var l={cardName:"SAT Card",cardDescription:"Boiler, rooms, PID and heating curve of Smart Autotune Thermostat in one view.",selectEntity:"Select the climate entity of Smart Autotune Thermostat.",notFound:a=>`${a} is not a Smart Autotune Thermostat climate entity.`,target:"Target",outside:"Outside",blocked:"Heating paused",attention:"Needs attention",flow:"Flow temperature",setpoint:"Setpoint",requested:"Requested",curve:"Heating curve",modulation:"Modulation",pressure:"Pressure",power:"Power",dutyCycle:"Duty cycle",room:"Room",temperature:"Temperature",onTarget:"On target",balance:"Balance",valve:"Valve",valveOpen:"Open",valveClosed:"Closed",windowOpen:"Window open",heatLoss:"Heat loss",proportional:"Proportional",integral:"Integral",derivative:"Derivative",output:"Output",error:"Error",coefficient:"Coefficient",suggested:"Suggested",confidence:"Confidence",dailyCoefficients:"Coefficient per evening",editorEntity:"Climate entity",editorName:"Name",editorHeader:"Show the title and boiler status",editorSections:"Sections",sections:{boiler:"Boiler",rooms:"Rooms",pid:"PID",curve:"Heating curve"},blocks:{hvac_off:"Heating is turned off",inputs_missing:"Waiting for sensor data",window:"A window is open",hot_water:"Heating hot water",valves_closed:"All valves are closed"}};var C=["boiler","rooms","pid","curve"];var Fe={entity:l.editorEntity,name:l.editorName,header:l.editorHeader,sections:l.editorSections},qe=[{name:"entity",required:!0,selector:{entity:{filter:{domain:"climate",integration:q}}}},{name:"name",selector:{text:{}}},{name:"header",selector:{boolean:{}}},{name:"sections",selector:{select:{multiple:!0,mode:"list",options:C.map(a=>({value:a,label:l.sections[a]}))}}}],W=class extends g{setConfig(e){this.config=e}render(){if(!this.hass||!this.config)return c;let e={header:!0,sections:C,...this.config},t=i=>Fe[i.name]??i.name;return p`<ha-form .hass=${this.hass} .data=${e} .schema=${qe} .computeLabel=${t} @value-changed=${this.changed}></ha-form>`}changed(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e.detail.value},bubbles:!0,composed:!0}))}};W.properties={hass:{attribute:!1},config:{state:!0}};customElements.get("sat-card-editor")||customElements.define("sat-card-editor",W);var h=class{static of(e){if(e==null||e===""||typeof e=="boolean")return;let t=Number(e);return Number.isFinite(t)?t:void 0}static share(e,t,i){return i<=t?0:Math.min(100,Math.max(0,(e-t)/(i-t)*100))}},_=class{static humanize(e){let t=e.replace(/[_-]+/g," ").trim().toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1)}};var We=10,Ke=80,Ge=["unknown","unavailable"],Xe=["boiler-fault","boiler-health","cycle-health","boiler-trends","pressure-health","central-heating-synchro","control-setpoint-synchro","relative-modulation-synchro"],Je={balanced:"good",room_fault:"critical",oversupplied:"warning",undersupplied:"warning",sensor_mismatch:"warning"},D=class a{constructor(e,t){this.hass=e;this.entities=t}get watched(){let e=Object.values(this.entities.rooms).flatMap(i=>Object.values(i)),t=Object.keys(this.entities.rooms).filter(i=>i!==U);return[this.entities.climate,...Object.values(this.entities.shared),...e,...t]}get view(){let t=this.hass.states[this.entities.climate]?.attributes??{};return{name:t.friendly_name??this.entities.climate,entity:this.entities.climate,current:h.of(t.current_temperature),target:h.of(t.temperature),outside:h.of(t.outside_temperature),action:typeof t.hvac_action=="string"?_.humanize(t.hvac_action):void 0,boiler:this.boiler(t),rooms:this.rooms(t),pid:this.pid(),curve:this.curve(),problems:this.problems()}}boiler(e){let t=this.state("boiler-status");return{entity:this.entities.shared["boiler-status"],status:t===void 0?void 0:_.humanize(t.state),icon:t?.attributes.icon,setpoint:h.of(e.setpoint),requested:h.of(e.requested_setpoint),curve:h.of(e.heating_curve),minimum:We,maximum:h.of(this.state("boiler-maximum-setpoint")?.state)??Ke,modulation:h.of(e.relative_modulation_value),pressure:h.of(this.state("pressure-health")?.attributes.pressure),power:h.of(this.state("boiler-current-power")?.state),dutyCycle:e.pulse_width_modulation_enabled?a.dutyCycle(e.pulse_width_modulation_duty_cycle):void 0,blockedBy:typeof e.heating_blocked_by=="string"?e.heating_blocked_by:void 0}}rooms(e){let t=Object.keys(this.entities.rooms).map(s=>this.room(s,e)),i=s=>s.id===U?"":s.name.toLowerCase();return t.sort((s,n)=>i(s).localeCompare(i(n)))}room(e,t){let i=e===U,s=i?this.entities.climate:e,n=this.hass.states[s]?.attributes??{},r=h.of(t.room_errors?.[e]),d=i?h.of(t.current_temperature):h.of(t.room_temperatures?.[e]),o=d!==void 0&&r!==void 0?Math.round((d+r)*10)/10:void 0;return{id:e,name:n.friendly_name??s,entity:s,temperature:d,target:h.of(n.temperature)??o,timeOnTarget:h.of(this.state("time-on-target",e)?.state),heatLoss:h.of(this.state("heat-loss",e)?.state),balance:this.balance(e),valve:this.valve(e),windowOpen:this.state("open-window",e)?.state==="on"}}balance(e){let t=this.state("room-balance",e);if(t!==void 0)return{entity:t.entity_id,label:this.hass.formatEntityState?.(t)??_.humanize(t.state),tone:Je[t.state]??"neutral"}}valve(e){let i=(this.state("valve-control")?.attributes.valves??[]).filter(n=>n.room_id===e);if(i.length===0)return;let s=i.map(n=>h.of(n.opening)).filter(n=>n!==void 0);return{closed:i.every(n=>n.closed===!0),opening:s.length>0?Math.max(...s):void 0}}pid(){let e=this.state("pid");if(e!==void 0)return{entity:e.entity_id,output:h.of(e.state),error:h.of(e.attributes.error),proportional:h.of(e.attributes.proportional),integral:h.of(e.attributes.integral),derivative:h.of(e.attributes.derivative)}}curve(){let e=this.state("heating-curve-recommendation");if(e===void 0)return;let t=Object.entries(e.attributes.daily_coefficients??{}).map(([i,s])=>({day:i,value:h.of(s)})).filter(i=>i.value!==void 0).sort((i,s)=>i.day.localeCompare(s.day));return{entity:e.entity_id,recommendation:e.state,label:this.hass.formatEntityState?.(e)??_.humanize(e.state),confidence:typeof e.attributes.confidence=="string"?_.humanize(e.attributes.confidence):void 0,current:h.of(e.attributes.current_coefficient),suggested:h.of(e.attributes.suggested_coefficient),daily:t}}problems(){return Xe.map(e=>this.state(e)).filter(e=>e?.state==="on").map(e=>({entity:e.entity_id,name:e.attributes.friendly_name??e.entity_id}))}state(e,t){let i=t===void 0?this.entities.shared[e]:this.entities.rooms[t]?.[e],s=i===void 0?void 0:this.hass.states[i];return s===void 0||Ge.includes(s.state)?void 0:s}static dutyCycle(e){if(!Array.isArray(e)||e.length!==2)return;let t=h.of(e[0]),i=h.of(e[1]);return t===void 0||i===void 0||t+i<=0?void 0:t/(t+i)*100}};var K=class{constructor(e,t,i){this.daily=e;this.frame=t;let s=[...e.map(d=>d.value),...i===void 0?[]:[i]],n=e.map(d=>Date.parse(d.day)),r=(Math.min(...s)+Math.max(...s))/2;this.minimum=Math.min(Math.min(...s),r-.5),this.maximum=Math.max(Math.max(...s),r+.5),this.first=Math.min(...n),this.last=Math.max(...n)}get points(){return this.daily.map(e=>({...e,x:this.x(e.day),y:this.y(e.value)}))}get path(){return this.points.map((e,t)=>`${t===0?"M":"L"}${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(" ")}y(e){let t=(e-this.minimum)/(this.maximum-this.minimum);return this.frame.height-6-t*(this.frame.height-2*6)}x(e){return this.last===this.first?this.frame.width/2:6+(Date.parse(e)-this.first)/(this.last-this.first)*(this.frame.width-2*6)}};var ke=J`
  :host {
    --sat-good: var(--success-color, #43a047);
    --sat-warning: var(--warning-color, #ffa600);
    --sat-critical: var(--error-color, #db4437);
    --sat-warm: var(--state-climate-heat-color, #ff8100);
    --sat-cool: var(--state-climate-cool-color, #2b9af9);
    --sat-track: var(--divider-color, rgba(127, 127, 127, 0.25));
    --sat-muted: var(--secondary-text-color, #727272);
    --sat-surface: var(--ha-card-background, var(--card-background-color, #fff));
  }

  ha-card {
    padding: 16px;
    container-type: inline-size;
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
  }

  [role="button"] {
    cursor: pointer;
    border-radius: 8px;
    outline: none;
  }

  [role="button"]:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }

  .message {
    color: var(--sat-muted);
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .title {
    font-size: 1.25rem;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border: 1px solid var(--sat-track);
    border-radius: 999px;
    font-size: 0.85rem;
    white-space: nowrap;
  }

  ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--sat-muted);
  }

  .hero {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  .header + .hero {
    margin-top: 12px;
  }

  .now {
    font-size: 2.75rem;
    font-weight: 300;
    line-height: 1;
  }

  .now .unit {
    font-size: 1.1rem;
    color: var(--sat-muted);
    margin-left: 2px;
  }

  .facts {
    display: flex;
    gap: 20px;
    margin: 0;
  }

  .facts div,
  .tile {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  dt,
  .label,
  .head {
    font-size: 0.75rem;
    color: var(--sat-muted);
  }

  dd {
    margin: 0;
    font-size: 1rem;
  }

  .notice {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--sat-track);
    font-size: 0.9rem;
  }

  .notice.warning ha-icon {
    color: var(--sat-warning);
  }

  .notice.critical ha-icon {
    color: var(--sat-critical);
  }

  .notice .label {
    margin-right: 4px;
  }

  section {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--sat-track);
  }

  h3 {
    margin: 0 0 10px;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--sat-muted);
  }

  .scale {
    padding: 6px 0 2px;
  }

  .track {
    position: relative;
    height: 8px;
    border-radius: 4px;
    background: var(--sat-track);
  }

  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: 4px;
    background: var(--sat-warm);
  }

  .tick {
    position: absolute;
    top: -5px;
    width: 0;
    height: 18px;
    margin-left: -1px;
    border-left: 2px solid var(--primary-text-color);
    box-shadow: 0 0 0 1px var(--sat-surface);
  }

  .tick.dashed {
    border-left-style: dotted;
    box-shadow: none;
  }

  .ends {
    display: flex;
    justify-content: space-between;
    margin-top: 6px;
    font-size: 0.7rem;
    color: var(--sat-muted);
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 6px;
    font-size: 0.85rem;
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .legend .label {
    font-size: 0.85rem;
  }

  .swatch {
    display: inline-block;
    width: 12px;
    height: 8px;
    border-radius: 2px;
    background: var(--sat-warm);
  }

  .swatch.solid,
  .swatch.dashed {
    width: 0;
    height: 14px;
    border-radius: 0;
    background: none;
    border-left: 2px solid var(--primary-text-color);
  }

  .swatch.dashed {
    border-left-style: dotted;
  }

  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
    gap: 12px;
    margin-top: 14px;
  }

  .tile .value {
    font-size: 1.15rem;
  }

  .meter {
    height: 4px;
    margin-top: 4px;
    border-radius: 2px;
    background: var(--sat-track);
    overflow: hidden;
  }

  .meter div {
    height: 100%;
    border-radius: 2px;
    background: var(--sat-warm);
  }

  .rooms {
    display: grid;
    grid-template-columns: minmax(64px, 1fr) repeat(var(--columns), auto);
    column-gap: 14px;
  }

  .room {
    display: grid;
    grid-template-columns: subgrid;
    grid-column: 1 / -1;
    align-items: center;
    padding: 7px 0;
    font-size: 0.9rem;
  }

  .room + .room {
    border-top: 1px solid var(--sat-track);
  }

  .room.head {
    padding: 0 0 4px;
  }

  .room .name {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .room .name span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .room .number {
    text-align: right;
    white-space: nowrap;
  }

  .muted {
    color: var(--sat-muted);
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
  }

  .good ha-icon {
    color: var(--sat-good);
  }

  .warning ha-icon {
    color: var(--sat-warning);
  }

  .critical ha-icon {
    color: var(--sat-critical);
  }

  .terms {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px 12px;
    align-items: center;
    font-size: 0.9rem;
  }

  .bar {
    position: relative;
    height: 8px;
  }

  .bar::before {
    content: "";
    position: absolute;
    inset: -4px auto -4px 50%;
    border-left: 1px solid var(--sat-muted);
  }

  .bar div {
    position: absolute;
    top: 0;
    bottom: 0;
    min-width: 2px;
  }

  .bar .positive {
    left: calc(50% + 1px);
    border-radius: 0 4px 4px 0;
    background: var(--sat-warm);
  }

  .bar .negative {
    right: calc(50% + 1px);
    border-radius: 4px 0 0 4px;
    background: var(--sat-cool);
  }

  .terms .number {
    text-align: right;
  }

  .summary {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 20px;
    font-size: 0.9rem;
  }

  .terms + .summary,
  .summary + .spark {
    margin-top: 12px;
  }

  .summary .label {
    font-size: 0.85rem;
    margin-right: 4px;
  }

  .spark svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .spark .line {
    fill: none;
    stroke: var(--sat-warm);
    stroke-width: 2;
    stroke-linejoin: round;
    stroke-linecap: round;
  }

  .spark .reference {
    stroke: var(--sat-muted);
    stroke-width: 1;
    stroke-dasharray: 3 3;
  }

  .spark .dot {
    fill: var(--sat-warm);
    stroke: var(--sat-surface);
    stroke-width: 2;
  }

  .spark .hit {
    fill: transparent;
  }

  @container (max-width: 380px) {
    .hero {
      flex-direction: column;
      align-items: flex-start;
    }

    .rooms {
      column-gap: 10px;
    }

    .status .text,
    .room .optional {
      display: none;
    }
  }
`;var G={width:320,height:56},Ye={good:"mdi:check-circle",warning:"mdi:alert",critical:"mdi:alert-octagon",neutral:"mdi:help-circle-outline"},Ze={hold:"mdi:equal",increase:"mdi:arrow-up",decrease:"mdi:arrow-down"},I=class extends g{constructor(){super(...arguments);this.loading=!1}static getConfigElement(){return document.createElement("sat-card-editor")}static async getStubConfig(t){let i=await E.load(t);return{entity:E.climates(i)[0]??""}}setConfig(t){this.config=t,this.entities=void 0,this.failure=void 0}getCardSize(){return 3+3*(this.config?.sections??C).length}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}shouldUpdate(t){let i=t.get("hass");if(t.size>1||!t.has("hass")||!i||!this.hass||!this.entities)return!0;let s=this.hass.states;return new D(this.hass,this.entities).watched.some(n=>i.states[n]!==s[n])}willUpdate(){this.hass&&this.config?.entity&&!this.entities&&!this.failure&&!this.loading&&this.load(this.hass,this.config.entity)}async load(t,i){this.loading=!0;try{let s=E.find(await E.load(t),i);if(this.config?.entity!==i)return;this.entities=s,this.failure=s===void 0?l.notFound(i):void 0}catch(s){this.failure=s instanceof Error?s.message:String(s)}finally{this.loading=!1,this.requestUpdate()}}render(){if(!this.config?.entity)return this.message(l.selectEntity);if(this.failure)return this.message(this.failure);if(!this.hass||!this.entities)return p`<ha-card></ha-card>`;let t=new D(this.hass,this.entities).view,i=this.config.sections??C;return p`
      <ha-card>
        ${this.header(t)} ${this.notices(t)} ${C.filter(s=>i.includes(s)).map(s=>this.section(s,t))}
      </ha-card>
    `}message(t){return p`<ha-card><div class="message">${t}</div></ha-card>`}header(t){let i=t.boiler.status??t.action,s=p`<ha-icon .icon=${t.boiler.icon??"mdi:water-boiler"}></ha-icon>${i}`,n=p`
      <div class="header">
        ${this.link(t.entity,"title",p`${this.config?.name||t.name}`)}
        ${i===void 0?c:this.link(t.boiler.entity??t.entity,"chip",s)}
      </div>
    `;return p`
      ${this.config?.header===!1?c:n}
      ${this.link(t.entity,"hero",p`
          <div class="now">${this.number(t.current)}<span class="unit">${this.unit}</span></div>
          <dl class="facts">
            <div><dt>${l.target}</dt><dd>${this.temperature(t.target)}</dd></div>
            <div><dt>${l.outside}</dt><dd>${this.temperature(t.outside)}</dd></div>
          </dl>
        `)}
    `}notices(t){let i=t.boiler.blockedBy;return p`
      ${i===void 0?c:p`
            <div class="notice warning">
              <ha-icon icon="mdi:pause-circle"></ha-icon>
              <span><span class="label">${l.blocked}</span>${l.blocks[i]??i}</span>
            </div>
          `}
      ${t.problems.map(s=>this.link(s.entity,"notice critical",p`<ha-icon icon="mdi:alert-octagon"></ha-icon><span><span class="label">${l.attention}</span>${s.name}</span>`))}
    `}section(t,i){let s={boiler:()=>this.boiler(i.boiler),rooms:()=>this.rooms(i.rooms),pid:()=>this.pid(i.pid),curve:()=>this.curve(i.curve)}[t]();return s===c?c:p`<section><h3>${l.sections[t]}</h3>${s}</section>`}boiler(t){let i=d=>h.share(d,t.minimum,t.maximum),s=(d,o,u)=>d===void 0?c:p`<div class=${u} style="left: ${i(d)}%" title="${o}: ${this.temperature(d)}"></div>`,n=(d,o,u)=>o===void 0?c:p`<span><i class="swatch ${u}"></i><span class="label">${d}</span>${this.temperature(o)}</span>`,r=(d,o,u,f,m=!1)=>o===void 0?c:p`
            <div class="tile">
              <span class="label">${d}</span>
              <span class="value">${this.number(o,u)} ${f}</span>
              ${m?p`<div class="meter"><div style="width: ${h.share(o,0,100)}%"></div></div>`:c}
            </div>
          `;return p`
      <div class="label">${l.flow}</div>
      <div class="scale">
        <div class="track">
          ${t.setpoint===void 0?c:p`<div class="fill" style="width: ${i(t.setpoint)}%" title="${l.setpoint}: ${this.temperature(t.setpoint)}"></div>`}
          ${s(t.curve,l.curve,"tick dashed")} ${s(t.requested,l.requested,"tick")}
        </div>
        <div class="ends"><span>${this.temperature(t.minimum,0)}</span><span>${this.temperature(t.maximum,0)}</span></div>
      </div>
      <div class="legend">
        ${n(l.setpoint,t.setpoint,"")} ${n(l.requested,t.requested,"solid")} ${n(l.curve,t.curve,"dashed")}
      </div>
      <div class="tiles">
        ${r(l.modulation,t.modulation,0,"%",!0)} ${r(l.dutyCycle,t.dutyCycle,0,"%",!0)}
        ${r(l.pressure,t.pressure,2,"bar")} ${r(l.power,t.power,1,"kW")}
      </div>
    `}rooms(t){if(t.length===0)return c;let i={onTarget:t.some(r=>r.timeOnTarget!==void 0),balance:t.some(r=>r.balance!==void 0),valve:t.some(r=>r.valve!==void 0)},s=1+Object.values(i).filter(Boolean).length,n=(r,d)=>r?d:c;return p`
      <div class="rooms" style="--columns: ${s}">
        <div class="room head">
          <span>${l.room}</span>
          <span class="number">${l.temperature}</span>
          ${n(i.onTarget,p`<span class="number optional">${l.onTarget}</span>`)} ${n(i.balance,p`<span>${l.balance}</span>`)}
          ${n(i.valve,p`<span>${l.valve}</span>`)}
        </div>
        ${t.map(r=>this.link(r.entity,"room",p`
              <span class="name" title=${r.heatLoss===void 0?r.name:`${r.name} \xB7 ${l.heatLoss}: ${this.number(r.heatLoss,2)} ${this.unit}/h`}>
                <span>${r.name}</span>
                ${r.windowOpen?p`<ha-icon icon="mdi:window-open-variant" title=${l.windowOpen}></ha-icon>`:c}
              </span>
              <span class="number">${this.number(r.temperature)} <span class="muted">/ ${this.temperature(r.target)}</span></span>
              ${n(i.onTarget,p`<span class="number optional">${r.timeOnTarget===void 0?"\u2014":`${this.number(r.timeOnTarget,0)} %`}</span>`)}
              ${n(i.balance,this.balance(r))} ${n(i.valve,p`<span>${this.valve(r)}</span>`)}
            `))}
      </div>
    `}balance(t){return t.balance===void 0?p`<span class="muted">—</span>`:p`
      <span class="status ${t.balance.tone}" title=${t.balance.label}>
        <ha-icon .icon=${Ye[t.balance.tone]}></ha-icon><span class="text">${t.balance.label}</span>
      </span>
    `}valve(t){return t.valve===void 0?"\u2014":t.valve.closed?l.valveClosed:t.valve.opening===void 0?l.valveOpen:`${this.number(t.valve.opening,0)} %`}pid(t){if(t===void 0)return c;let i=[{label:l.proportional,value:t.proportional},{label:l.integral,value:t.integral},{label:l.derivative,value:t.derivative}],s=Math.max(1,...i.map(n=>Math.abs(n.value??0)));return this.link(t.entity,"",p`
        <div class="terms">
          ${i.map(n=>p`
              <span class="label">${n.label}</span>
              <div class="bar" title="${n.label}: ${this.signed(n.value)}">
                ${n.value===void 0||n.value===0?c:p`<div class=${n.value>0?"positive":"negative"} style="width: ${Math.abs(n.value)/s*50}%"></div>`}
              </div>
              <span class="number">${this.signed(n.value)}</span>
            `)}
        </div>
        <div class="summary">
          <span><span class="label">${l.output}</span>${this.temperature(t.output)}</span>
          <span><span class="label">${l.error}</span>${this.signed(t.error,2)} ${this.unit}</span>
        </div>
      `)}curve(t){if(t===void 0)return c;let i=Ze[t.recommendation]??"mdi:help-circle-outline";return this.link(t.entity,"",p`
        <div class="summary">
          <span class="chip"><ha-icon .icon=${i}></ha-icon>${t.label}</span>
          <span><span class="label">${l.coefficient}</span>${this.number(t.current)}</span>
          ${t.suggested===void 0||t.suggested===t.current?c:p`<span><span class="label">${l.suggested}</span>${this.number(t.suggested)}</span>`}
          ${t.confidence===void 0?c:p`<span><span class="label">${l.confidence}</span>${t.confidence}</span>`}
        </div>
        ${t.daily.length<2?c:this.spark(t)}
      `)}spark(t){let i=new K(t.daily,G,t.current),s=t.current===void 0?void 0:i.y(t.current),n=r=>new Date(r).toLocaleDateString(this.hass?.locale?.language,{day:"numeric",month:"short"});return p`
      <div class="spark">
        <div class="label">${l.dailyCoefficients}</div>
        <svg viewBox="0 0 ${G.width} ${G.height}" role="img" aria-label=${l.dailyCoefficients}>
          ${s===void 0?c:le`<line class="reference" x1="0" x2=${G.width} y1=${s} y2=${s}><title>${l.coefficient}: ${this.number(t.current)}</title></line>`}
          <path class="line" d=${i.path}></path>
          ${i.points.map(r=>le`
              <circle class="dot" cx=${r.x} cy=${r.y} r="4"></circle>
              <circle class="hit" cx=${r.x} cy=${r.y} r="10"><title>${n(r.day)}: ${this.number(r.value)}</title></circle>
            `)}
        </svg>
        <div class="ends"><span>${n(t.daily[0].day)}</span><span>${n(t.daily[t.daily.length-1].day)}</span></div>
      </div>
    `}link(t,i,s){let n=()=>this.moreInfo(t);return p`<div class=${i} role="button" tabindex="0" @click=${n} @keydown=${d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),n())}}>${s}</div>`}moreInfo(t){t!==void 0&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}get unit(){return this.hass?.config?.unit_system?.temperature??"\xB0C"}number(t,i=1){return t===void 0?"\u2014":new Intl.NumberFormat(this.hass?.locale?.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(t)}signed(t,i=1){if(t===void 0)return"\u2014";let s={minimumFractionDigits:i,maximumFractionDigits:i,signDisplay:"exceptZero"};return new Intl.NumberFormat(this.hass?.locale?.language,s).format(t)}temperature(t,i=1){return t===void 0?"\u2014":`${this.number(t,i)} ${this.unit}`}};I.styles=ke,I.properties={hass:{attribute:!1},config:{state:!0},entities:{state:!0},failure:{state:!0}};customElements.get("sat-card")||customElements.define("sat-card",I);var Re=window.customCards??=[];Re.some(a=>a.type==="sat-card")||Re.push({type:"sat-card",name:l.cardName,description:l.cardDescription,preview:!0});export{I as SatCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
