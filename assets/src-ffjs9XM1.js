import{$ as e,A as t,B as n,C as r,Ct as i,D as a,E as o,F as s,G as c,H as l,I as u,J as d,K as f,L as p,M as m,N as h,O as g,P as ee,Q as _,R as te,S as ne,St as v,T as y,Tt as re,U as ie,V as ae,W as oe,X as se,Y as ce,Z as le,_ as ue,_t as de,a as fe,at as pe,b,bt as me,c as he,ct as ge,d as _e,dt as ve,et as ye,f as be,ft as xe,g as Se,gt as Ce,h as x,ht as we,i as Te,it as S,j as C,k as Ee,l as et,lt as tt,m as w,mt as nt,n as rt,nt as it,o as at,ot,p as T,pt as st,q as ct,r as lt,rt as ut,s as dt,st as E,t as ft,tt as pt,u as mt,ut as ht,v as gt,vt as _t,w as vt,wt as yt,x as bt,xt,y as St,yt as Ct,z as wt}from"./index--FwtZV66.js";function Tt(e){let t=e.toLowerCase();return[`spanish`,`espanol`,`español`,`portuguese`,`português`].some(e=>t.includes(e))?`dictionary form — verbs as infinitive (e.g. "hablar"/"falar"), nouns with definite article (e.g. "el libro"/"o livro", "la casa"/"a casa"), adjectives in masculine singular (e.g. "alto")`:[`italian`,`italiano`].some(e=>t.includes(e))?`dictionary form — verbs as infinitive (e.g. "parlare"), nouns with definite article (e.g. "il gatto", "la porta"), adjectives in masculine singular (e.g. "bello")`:[`french`,`français`,`francais`].some(e=>t.includes(e))?`dictionary form — verbs as infinitive (e.g. "parler"), nouns with definite article (e.g. "le livre", "la maison"), adjectives in masculine singular (e.g. "grand")`:[`german`,`deutsch`].some(e=>t.includes(e))?`dictionary form — verbs as infinitive (e.g. "sprechen"), nouns with definite article and capitalized (e.g. "der Hund", "die Katze", "das Haus")`:[`japanese`,`日本語`].some(e=>t.includes(e))?`dictionary form — verbs in plain form (e.g. "話す"), nouns as-is (e.g. "本"), i-adjectives in plain form (e.g. "高い")`:[`chinese`,`中文`,`普通话`].some(e=>t.includes(e))?`the word in its standard simplified Chinese form, no conjugation needed`:[`korean`,`한국어`].some(e=>t.includes(e))?`dictionary form — verbs/adjectives ending in 다 (e.g. "먹다", "예쁘다"), nouns as-is`:`dictionary/infinitive form — verbs as base infinitive (e.g. "run", not "ran"), nouns in singular (e.g. "book"), adjectives in base form (e.g. "good")`}function Et(e,t){return/japanese|日本語/i.test(e)?[`- "reading": hiragana reading of ${t} (e.g. "たべる")
`,`, "reading": "..."`]:[``,``]}var en=e=>e.map(e=>`- ${e.word}${e.meaning?` (${e.meaning})`:``}`).join(`
`),tn=e=>[`word`,`base_form`,`pos_info`,`meaning`,`context_meaning`,`level`,.../japanese|日本語/i.test(e)?[`reading`]:[]];function nn(e,t,n,r,i){let a=Tt(n),o=Et(n,`the BASE FORM`);return`You are a language tutor for ${n} learners at CEFR level ${r}.
Analyze: "${e}"
${t?`Context: "${t}"`:``}
- "word": the word as given
- "base_form": ${a}
- "pos_info": tense/gender/number info in ${i}
- "meaning": dictionary meaning of the BASE FORM in ${i}
- "context_meaning": meaning of this word in the given context in ${i}. If no context, same as meaning.
- "level": A1|A2|B1|B2|C1|C2
${o[0]}- "word_family": array of up to 3 closely related forms from the same root/family.
  Each item: { "form": "...", "pos": "<one of: verb|noun|adj|adv|phrase>", "meaning": "<1-3 words in ${i}>" }
  Examples: for "bellezza" (noun) → [{"form":"bello","pos":"adj","meaning":"beautiful"},{"form":"abbellire","pos":"verb","meaning":"to beautify"}]
  Empty array [] if the word has no notable family members or is already a base form with no derivatives.
Return ONLY:
{
  "word": "...",
  "base_form": "...",
  "pos_info": "...",
  "meaning": "...",
  "context_meaning": "...",
  "level": "A1|A2|B1|B2|C1|C2"${o[1]},
  "word_family": [{ "form": "...", "pos": "...", "meaning": "..." }]
}`}function rn(e,t,n){let r=Et(t,`the base form`);return`You are a ${t}-to-${n} translation assistant.
Translate the following ${t} sentence for a ${n} learner.

Rules:
- "translation": natural ${n} translation of the ENTIRE sentence
- "literal": more literal, word-by-word ${n} rendering that preserves the original word order as much as possible
- "key_verbs": array of the main verbs/phrases worth noting — each with:
    "form": exact form in the sentence
    "base": dictionary/infinitive form
    "meaning": ${n} meaning of the BASE form (1-3 words)
    "level": CEFR level of the BASE form ("A1","A2","B1","B2","C1","C2")
    ${r[0]}  Maximum 3 items. Empty array [] if none notable.

Return ONLY valid JSON:
{
  "translation": "...",
  "literal": "...",
  "key_verbs": [{ "form": "...", "base": "...", "meaning": "...", "level": "..."${r[1]} }]
}

Sentence: "${e}"`}function an(e,t,n){return`You are an expert ${t} grammar tutor. Perform a deep syntactic and dependency analysis of the following ${t} sentence for a language learner whose native language is ${n}.

Sentence: "${e}"

Return ONLY valid JSON — no preamble, no markdown fences:
{
  "sentence": "...",
  "tokens": [
    {
      "text": "exact word or clitic as it appears",
      "role": "<role — see allowed values below>",
      "label": "<role name in ${n}, e.g. 주어/Subject/Soggetto/Sujeto>",
      "note": "<optional: tense/mood/case/agreement or WHY this form is used — ${n}, ≤20 words>",
      "head_idx": <0-based index of the token this token depends on; -1 for the root verb>,
      "dep_label": "<dependency relation in ${n}, e.g. 수식/목적/주어/보조/전치>"
    }
  ],
  "grammar": [
    {
      "point": "<grammar feature name in ${t}>",
      "explanation": "<why it appears here and what triggers it — ${n}, 1-2 sentences>"
    }
  ],
  "summary": "<one sentence in ${n}: what makes this sentence structurally interesting for a learner>"
}

─── TOKEN RULES ───────────────────────────────────────────────────────────────
1. Cover EVERY surface token in order — do NOT skip articles, particles, clitics, or punctuation.
2. "role" must be exactly one of:
   subject | verb | auxiliary | object | complement | modifier | conjunction |
   particle | article | preposition | pronoun | punctuation | other
3. Language-specific guidance:
   • Romance (Italian/Spanish/French/Portuguese):
     - Pronominal clitics attached to a verb (e.g. "glielo", "se lo") → each clitic is its own token.
     - Contracted preposition+article (del, al, nel…) → one token, role "preposition".
     - Subjunctive/congiuntivo: note the trigger verb/conjunction in "note".
     - Compound tenses: auxiliary (essere/avoir/ser/haber) gets role "auxiliary", past participle gets role "verb".
   • German/Dutch:
     - Separable verb prefix in split position → own token, head_idx points to the base verb.
     - Dative/accusative case on articles and adjectives → note the case in "note".
   • Japanese/Korean:
     - Every postpositional particle (は/が/を/에/을…) → role "particle", head_idx points to the noun it marks.
   • Arabic/Hebrew (RTL):
     - Treat tokens left-to-right by logical order (index 0 = first word in reading order).
   • Any language with agreement (gender/number/person): flag mismatches or notable patterns in "note".
4. head_idx: the ROOT verb's head_idx is -1. Every other token points to the token it most directly depends on.
   Modifiers point to the noun they modify. Objects/subjects point to the verb. Auxiliaries point to the main verb.
5. dep_label: use a short ${n} word. Examples: 수식(modify)/보조(auxiliary)/주어(subject)/목적(object)/전치(preposition)/접속(conjunction)/서술(predicate).

─── GRAMMAR RULES ─────────────────────────────────────────────────────────────
- Include 1–3 entries. Prioritise features that are genuinely tricky for learners.
- Always flag (when present): subjunctive/mood triggers, compound/perfect tenses,
  pronoun placement or agreement, word-order inversions, case marking, particle choice,
  aspect/tense distinctions, politeness level (Japanese/Korean).
- "point": name the feature in ${t} (not in ${n}).
- "explanation": concrete, learner-focused, written in ${n}.`}var on=[`sentence`,`translation`,`form`];function sn(e,t,n,r){return`Create a short example sentence in ${t} for a CEFR ${n} learner using the word "${e}".

Rules:
- "sentence": one clear, natural ${t} sentence (max 12 words) showing typical usage
- "translation": natural ${r} translation of that sentence
- "form": the word exactly as written in the sentence (inflected or conjugated if it is)
- Difficulty should match CEFR ${n}

Return ONLY valid JSON (no markdown, no extra text):
{ "sentence": "...", "translation": "...", "form": "..." }`}var D={chat:`#chat`,mes:`.mes`,mesText:`.mes_text`,aiMes:`.mes[is_user="false"]`,extraMesButtons:`.extraMesButtons`,sendBtn:`#send_but`,sendTextarea:`#send_textarea`,extensionsMenu:`#extensionsMenu`,extensionsSettings:`#extensions_settings`},cn=e=>`${D.mes}[mesid="${CSS.escape(e)}"]`,O=e=>document.querySelector(`${cn(e)} ${D.mesText}`),k=e=>e?.closest(D.mes)?.getAttribute(`mesid`)??null,ln=/[.!?。！？\n]/;function un(e,t,n=t){let r=Math.max(0,Math.min(t,e.length-1));for(;r>0&&!ln.test(e[r-1]);)r--;let i=Math.max(r,Math.min(n,e.length));for(;i<e.length&&!ln.test(e[i]);)i++;return e.slice(r,i<e.length?i+1:i).trim()}function dn(e){return(e instanceof Element?e:e?.parentElement??null)?.closest(D.mesText)??null}function fn(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var pn=/[\p{Script=Han}々〆ヵヶ]/u,mn=/[\p{Script=Han}々〆ヵヶ]+/gu,hn=/^[ぁ-ゖァ-ヺー・]+$/,gn=e=>pn.test(e),_n=e=>hn.test(e),vn=e=>e.replace(/[ァ-ヶ]/g,e=>String.fromCharCode(e.charCodeAt(0)-96));function yn(e,t){if(!t.startsWith(e[0]))return null;let n=e.length-1,r=[],i=new Set,a=(o,s)=>{let c=o*(t.length+1)+s;if(i.has(c))return!1;let l=e[o+1];for(let e=s+1;e+l.length<=t.length;e++){if(!t.startsWith(l,e))continue;let i=e+l.length;if(o+1===n?i===t.length:a(o+1,i))return r[o]=t.slice(s,e),!0}return i.add(c),!1};return a(0,e[0].length)?r:null}function bn(e,t,{strict:n=!1}={}){let r=vn(t.replace(/\s+/g,``)),i=[...e.matchAll(mn)].map(e=>({start:e.index,end:e.index+e[0].length}));if(!i.length||!r||!_n(r))return[];let a=[],o=0;for(let t of i)a.push(vn(e.slice(o,t.start))),o=t.end;a.push(vn(e.slice(o)));let s=yn(a,r);if(s)return i.map((e,t)=>[e.start,e.end,s[t]]);if(n)return[];let c=i[0].start,l=i[i.length-1].end,u=vn(e.slice(0,c)),d=vn(e.slice(l));return[[c,l,r.startsWith(u)&&r.endsWith(d)&&r.length>u.length+d.length?r.slice(u.length,r.length-d.length):r]]}function xn(e,t,n=0,r=e.length){let i=[],a=n;for(let[n,o]of t){if(!n||!gn(n))continue;let t=e.indexOf(n,a);t===-1||t+n.length>r||(i.push(...bn(n,o).map(([e,n,r])=>[t+e,t+n,r])),a=t+n.length)}return i}function Sn(e,t,n=0,r=e.length){let i=new Set;for(let[e,n]of t)for(let t=e;t<n;t++)i.add(t);let a=[];for(let t=n;t<r;t++){if(!pn.test(e[t])||i.has(t))continue;let n=a[a.length-1];n&&n.end===t?n.end=t+1:a.push({start:t,end:t+1})}return a}function Cn(e){return Array.isArray(e)?e.filter(e=>Array.isArray(e)&&typeof e[0]==`string`&&typeof e[1]==`string`).map(([e,t])=>[e.trim(),t.trim()]):typeof e==`string`?e.split(/[\s,、]+/).flatMap(e=>{let[t,n]=e.split(/[=＝]/);return t&&n?[[t,n]]:[]}):[]}function wn(e,t=400){let n=typeof Intl.Segmenter==`function`?[...new Intl.Segmenter(`ja`,{granularity:`sentence`}).segment(e)].map(e=>({start:e.index,end:e.index+e.segment.length})):[...e.matchAll(/[^。！？!?\n]*[。！？!?\n]?/g)].filter(e=>e[0]).map(e=>({start:e.index,end:e.index+e[0].length})),r=[];for(let e of n){let n=r[r.length-1];n&&n.end===e.start&&e.end-n.start<=t?n.end=e.end:r.push({...e})}return r.filter(t=>gn(e.slice(t.start,t.end)))}function A(e){return fn(e).toString(36)+e.length.toString(36)}var Tn=new Set([`SCRIPT`,`STYLE`,`RT`,`RP`]),En=`.pg-tap-bubble, .pg-para-trans`,er=e=>Tn.has(e.tagName)||e.matches(`.pg-tap-bubble, .pg-para-trans`);function tr(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&er(e)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),n=[];for(let e=t.nextNode();e;e=t.nextNode())e instanceof Text&&n.push(e);return n}var j=e=>tr(e).map(e=>e.data).join(``),nr=new Set(`P.DIV.LI.UL.OL.DL.DT.DD.BLOCKQUOTE.H1.H2.H3.H4.H5.H6.PRE.TABLE.THEAD.TBODY.TR.TD.TH.SECTION.ARTICLE.ASIDE.HEADER.FOOTER.MAIN.NAV.CENTER.FIGURE.FIGCAPTION.DETAILS.SUMMARY.HR`.split(`.`)),rr=[...nr].map(e=>e.toLowerCase()).join(`, `);function ir(e){let t=new Set([0]),n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&er(e)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),r=0,i,a=!1;for(let e=n.nextNode();e;e=n.nextNode()){if(e instanceof Element){e.tagName===`BR`&&(a=!0);continue}if(!(e instanceof Text))continue;let n=e.parentElement?.closest(rr)??null;(a||i!==void 0&&n!==i)&&t.add(r),a=!1,i=n,r+=e.data.length}return t}function ar(){let e=new Map;for(let t of document.querySelectorAll(`${D.mes} ${D.mesText}`)){let n=k(t);n!==null&&e.set(n,A(j(t)))}return e}function or(e,t,n){if(!e.contains(t))return-1;let r=0;for(let i of tr(e)){if(i===t)return r+n;if(t.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)return r;r+=i.data.length}return r}function sr(e){var t;if(!e.rangeCount)return``;let n=e.getRangeAt(0),r=n.commonAncestorContainer instanceof Element?n.commonAncestorContainer:n.commonAncestorContainer.parentElement;return!r?.closest(`ruby`)&&!r?.querySelector(`ruby, .pg-tap-bubble, .pg-para-trans`)?e.toString():((t=n.cloneContents()).querySelectorAll(`rt, rp, ${En}`).forEach(e=>e.remove()),t.textContent??``)}function cr(e){if(!e.querySelector(`ruby, .pg-tap-bubble, .pg-para-trans`))return e.innerText;let t=e.cloneNode(!0);return t.querySelectorAll(`rt, rp, ${En}`).forEach(e=>e.remove()),t.querySelectorAll(`p, br, div, li`).forEach(e=>e.append(`
`)),(t.textContent??``).replace(/\n{3,}/g,`

`).trim()}function lr(){document.addEventListener(`copy`,e=>{let t=getSelection();if(!t?.rangeCount||!e.clipboardData)return;let n=t.getRangeAt(0),r=n.commonAncestorContainer instanceof Element?n.commonAncestorContainer:n.commonAncestorContainer.parentElement;r?.closest(D.chat)&&(r.closest(`ruby`)||r.querySelector(`ruby`))&&(e.clipboardData.setData(`text/plain`,sr(t)),e.preventDefault())})}var ur=Symbol(`pg-safe-html`);function dr(e){return{[ur]:!0,value:e,toString:()=>e}}function fr(e){return e==null||e===!1?``:typeof e==`object`&&e&&ur in e?e.value:Array.isArray(e)?e.map(fr).join(``):vt(e)}function M(e,...t){return dr(e.reduce((e,n,r)=>e+n+(r<t.length?fr(t[r]):``),``))}function N(e,t){e.innerHTML=t.value}function pr(e){if(!C(e)||!Array.isArray(e.tenses))return null;let t=e.tenses.filter(C).map(e=>({...e,rows:Array.isArray(e.rows)?e.rows.filter(C):[]})).filter(e=>e.rows.length);return t.length?{base:String(e.base??``),translation:String(e.translation??``),tenses:t}:null}var mr=null,hr=0,gr=()=>hr;function _r(){return mr??=new Promise((e,t)=>{let n=indexedDB.open(E.conjDB,E.conjDBVersion);n.onupgradeneeded=()=>{n.result.createObjectStore(E.conjStore)},n.onsuccess=()=>{let t=n.result;t.onversionchange=()=>{t.close(),mr=null},e(t)},n.onerror=()=>{mr=null,t(n.error)}})}async function vr(e,t){try{let n=await _r(),r=await new Promise((t,r)=>{let i=n.transaction(E.conjStore).objectStore(E.conjStore).get(e);i.onsuccess=()=>t(i.result),i.onerror=()=>r(i.error)});return!r||l(r.lang)!==l(t)?null:pr(r.data)}catch{return null}}async function yr(e,t,n){hr++;try{let r=await _r(),i={data:t,lang:n,cachedAt:Date.now()};await new Promise((t,n)=>{let a=r.transaction(E.conjStore,`readwrite`).objectStore(E.conjStore).put(i,e);a.onsuccess=()=>t(),a.onerror=()=>n(a.error)})}catch{}}async function br(e){hr++;try{let t=await _r();await new Promise((n,r)=>{let i=t.transaction(E.conjStore,`readwrite`).objectStore(E.conjStore).delete(e);i.onsuccess=()=>n(),i.onerror=()=>r(i.error)})}catch(t){console.warn(`[Polyglot] conj-cache: deleteConjCache failed for word:`,e,t)}}async function xr(){hr++;try{let e=await _r();await new Promise((t,n)=>{let r=e.transaction(E.conjStore,`readwrite`).objectStore(E.conjStore).clear();r.onsuccess=()=>t(),r.onerror=()=>n(r.error)})}catch(e){console.warn(`[Polyglot] conj-cache: clearConjCacheStore failed`,e)}}async function Sr(){try{let e=await _r();return await new Promise((t,n)=>{let r=[],i=e.transaction(E.conjStore,`readonly`).objectStore(E.conjStore).openCursor();i.onsuccess=()=>{let e=i.result;if(!e){t(r);return}let n=e.value,a=pr(n?.data);n&&a&&r.push({word:String(e.key),lang:n.lang,data:a}),e.continue()},i.onerror=()=>n(i.error)})}catch{return[]}}async function Cr(e){return(await Sr()).filter(t=>l(t.lang)===l(e)).map(({word:e,data:t})=>({word:e,data:t}))}function wr(){return v()?.chatMetadata??null}function Tr(e=!1){yt(),e&&Promise.resolve(v()?.saveMetadata?.()).catch(()=>{})}function Er(e){return{get(){return wr()?.[e]},set(t,n=!1){let r=wr();return r?(r[e]=t,Tr(n),!0):!1},delete(){let t=wr();t&&e in t&&(delete t[e],Tr())}}}function P(){return v()?.chatId??null}var ei=/^pg-media-[0-9a-f]{16}\.[a-z0-9]{2,5}$/,ti=e=>typeof e==`string`&&ei.test(e),ni=new Set([`mp3`,`ogg`,`oga`,`opus`,`wav`,`m4a`,`aac`,`flac`,`webm`]),ri=new Set([`png`,`jpg`,`jpeg`,`gif`,`webp`,`avif`,`bmp`]),ii=e=>/\.([a-z0-9]+)$/i.exec(e)?.[1].toLowerCase()??``;function ai(e){let t=0x811c9dc5,n=16777619^e.length;for(let r=0;r<e.length;r++)t=Math.imul(t^e[r],16777619),n=Math.imul(n^e[r],0x5bd1e995)^n>>>15;return(t>>>0).toString(16).padStart(8,`0`)+(n>>>0).toString(16).padStart(8,`0`)}var oi=(e,t)=>`pg-media-${ai(e)}.${ii(t)}`,si=(e,t)=>(t===`sound`?ni:ri).has(ii(e));function ci(e){let t=new Set;for(let n of e)ti(n.audio)&&t.add(n.audio),ti(n.image)&&t.add(n.image),ti(n.example_audio)&&t.add(n.example_audio);return t}async function li(e){return(await he([e])).get(e)===!1}async function ui(e){for(let t of e)pi.delete(t),fi.delete(t);await mi;let t=await he(e);return new Set(e.filter(e=>t.get(e)===!0))}async function di(e,t,n){let r=0;await Promise.all(Array.from({length:Math.min(t,e.length)},async()=>{for(;r<e.length;)await n(e[r++])}))}var fi=new Set,pi=new Set,mi=null;function hi(e){for(let t of e)ti(t)&&fi.add(t)}var gi=864e5;function _i(){try{let e=JSON.parse(localStorage.getItem(E.mediaPending)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}}function vi(e){try{Object.keys(e).length?localStorage.setItem(E.mediaPending,JSON.stringify(e)):localStorage.removeItem(E.mediaPending)}catch{}}function yi(e,t=Date.now()){let n=[...e].filter(ti);if(!n.length)return;let r=_i();for(let e of n)r[e]=t;vi(r)}function bi(e){let t=_i(),n=!1;for(let r of e)Object.hasOwn(t,r)&&(delete t[r],n=!0);n&&vi(t)}function xi(e,t=Date.now()){let n=_i(),r=Object.keys(n).filter(e=>!(t-n[e]<gi)&&!fi.has(e));bi(r.filter(t=>e.has(t)||!ti(t))),function(e){e.length&&(e.forEach(e=>pi.add(e)),(async()=>{for(let t of e)pi.delete(t)&&(await(mi=ft(t))?bi([t]):console.warn(`[Polyglot] could not delete unused media file`,t),mi=null)})())}(r.filter(t=>!e.has(t)&&ti(t)))}function Si(e,t,n=t,r=Date.now()){let i=[...new Set([...e,...fi])].filter(e=>!t.has(e)&&!n.has(e)&&ti(e));bi(t);for(let e of[...fi])(t.has(e)||!n.has(e))&&fi.delete(e);yi(i,r)}var Ci=500,wi=`tab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,Ti=function(){let e=null,t=()=>e??=new Promise((t,n)=>{let r=indexedDB.open(E.journalDB,1);r.onupgradeneeded=()=>{r.result.createObjectStore(E.journalStore)},r.onsuccess=()=>{let n=r.result;n.onversionchange=()=>{n.close(),e=null},t(n)},r.onerror=()=>{e=null,n(r.error)}}),n=async(e,n)=>{let r=(await t()).transaction(E.journalStore,e),i=n(r.objectStore(E.journalStore));return new Promise((e,t)=>{r.oncomplete=()=>e(i()),r.onerror=r.onabort=()=>t(r.error)})};return{put:(e,t)=>n(`readwrite`,n=>(n.put(t,e),()=>void 0)),all:()=>n(`readonly`,e=>{let t=e.getAllKeys(),n=e.getAll();return()=>t.result.map((e,t)=>[String(e),n.result[t]])}),remove:(e,t)=>n(`readwrite`,n=>{if(t===void 0)n.delete(e);else{let r=n.get(e);r.onsuccess=()=>{r.result?.at===t&&n.delete(e)}}return()=>void 0})}}(),Ei=null,ea;function ta(){clearTimeout(ea),ea=void 0;let e=Ei;Ei=null,e&&Ti.put(wi,e()).catch(()=>{})}function na(){clearTimeout(ea),ea=void 0,Ei=null,Ti.remove(wi).catch(()=>{})}async function ra(){try{return(await Ti.all()).filter(([e])=>e!==wi)}catch{return[]}}var ia=e=>e.normalize(`NFKC`).toLowerCase().trim(),aa=/\p{Script=Hangul}/u,oa=3;function sa(e){return e.split(/\s+/).filter(Boolean).reduce((e,t)=>t.length>e.length?t:e,``)}function ca(e,t){let n=[e.word,e.base_form,e.original_form,e.example_form,e.reading,...e.forms??[]];for(let e of t?.tenses??[])for(let t of e.rows??[])typeof t?.form==`string`&&n.push(sa(t.form));return[...new Set(n.filter(e=>typeof e==`string`).map(ia).filter(e=>e.length>0))]}var la=class{tokens=new Map;unspaced=new Map;phrases=[];all=new Map;constructor(e){for(let{word:t,forms:n}of e)for(let e of n)if(this.all.has(e)||this.all.set(e,t),te.test(e)){if([...e].length<2)continue;let n=this.unspaced.get(e[0])??[];n.push({form:e,word:t}),this.unspaced.set(e[0],n)}else/\s/.test(e)?this.phrases.push({form:e,word:t}):this.tokens.has(e)||this.tokens.set(e,t);for(let e of this.unspaced.values())e.sort((e,t)=>t.form.length-e.form.length)}wordOf(e){return e?this.all.get(ia(e)):void 0}get size(){return this.tokens.size+this.phrases.length+[...this.unspaced.values()].reduce((e,t)=>e+t.length,0)}find(e){let t=e.toLowerCase();if(t.length!==e.length)return[];let r=[];for(let{form:e,word:i}of this.phrases)for(let a=n(t,e);a!==-1;a=n(t,e,a+e.length))r.push({start:a,end:a+e.length,word:i});for(let e of t.matchAll(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*/gu)){let t=e[0],n=e.index;if(te.test(t))continue;let i=this.tokenHit(t);i&&r.push({start:n+i.offset,end:n+i.offset+i.length,word:i.word})}if(this.unspaced.size)for(let e=0;e<t.length;e++){let n=this.unspaced.get(t[e]);if(!n)continue;let i=n.find(n=>t.startsWith(n.form,e));i&&(r.push({start:e,end:e+i.form.length,word:i.word}),e+=i.form.length-1)}r.sort((e,t)=>e.start-t.start||t.end-t.start-(e.end-e.start));let i=[];for(let e of r)(!i.length||e.start>=i[i.length-1].end)&&i.push(e);return i}tokenHit(e){let t=this.tokens.get(e);if(t)return{offset:0,length:e.length,word:t};let n=e.search(/['’][^'’]*$/);if(n>0){let t=e.slice(n+1),r=e.slice(0,n),i=this.tokens.get(t);if(i)return{offset:n+1,length:t.length,word:i};let a=this.tokens.get(r);if(a)return{offset:0,length:r.length,word:a}}if(aa.test(e)){let t=[...e];for(let e=1;e<=oa&&t.length-e>=2;e++){let n=t.slice(0,t.length-e).join(``),r=this.tokens.get(n);if(r)return{offset:0,length:n.length,word:r}}}return null}};function ua(e,t){let n=ia(t),r=e??[];return!n||r.map(ia).includes(n)?[...r]:[...r,t.trim()].slice(-8)}var da=[`audio`,`example_audio`],fa=(e,t)=>(t===`audio`?e.word:e.example??``).trim(),pa=(e,t)=>!!e[t],ma=(e,t)=>!!e[t]&&(e.made_sounds??[]).includes(e[t]);function ha(e,t){let n=new Set(da.map(t=>e[t]).filter(Boolean)),r=[...new Set(t)].filter(e=>n.has(e)),{made_sounds:i,...a}=e;return r.length?{...a,made_sounds:r}:a}function ga(e,t,n,r){let i={...e,[t]:n},a=(e.made_sounds??[]).filter(e=>e!==n);return ha(i,r?[...a,n]:a)}function _a(e,t){let n={...e};return delete n[t],ha(n,e.made_sounds??[])}var va=e=>da.some(t=>!!fa(e,t)&&!pa(e,t));function ya(e,t){let n=e.langs??[];return!n.length||n.includes(l(t))?t:n[0]}function ba(e,t,n){let r=fa(e,t);return r?{word:e.word,field:t,text:r,lang:ya(e,n),current:e[t]??``}:null}var xa=(e,t)=>!!e&&fa(e,t.field)===t.text&&(e[t.field]??``)===t.current;function Sa(e,t,n){let r=[];for(let i of e)for(let e of da){let a=ba(i,e,n);a&&(!pa(i,e)||t===`remake`&&ma(i,e))&&r.push(a)}return r}var Ca=e=>e.reduce((e,t)=>e+t.text.length,0);function wa(e){let t={audio:0,example_audio:0};for(let n of e)t[n.field]++;return t}var Ta=[`example`,`example_translation`,`example_form`,`example_audio`];function Ea(e,t){let n={...e};for(let e of Ta)t[e]===void 0?delete n[e]:n[e]=t[e];return n}function eo(e,t,n){let r=e.example&&t.example&&e.example!==t.example?Ea(n,e):n;return r.audio&&r.audio===t.audio&&t.word!==r.word&&ma(t,`audio`)&&(r={...r},delete r.audio),ha(r,[...e.made_sounds??[],...t.made_sounds??[]])}var to=e=>e.chats??[];function no(e,t,n){return t===`all`||!n||to(e).includes(n)}var ro=e=>e.langs??[],io=(e,t)=>!t||!ro(e).length||ro(e).includes(t),ao=e=>to(e).length?to(e):[``];function oo(e=[],t=[]){return[...new Set([...e,...t])]}function so(e,t){return!t||to(e).includes(t)?!1:(e.chats=[...to(e),t],!0)}function co(e,t){return!t||ro(e).includes(t)?!1:(e.langs=[...ro(e),t],!0)}function lo(e){let t=e.srs_reviewed_at??0,n=e.srs_reset_at??0;return n>t?[n,0]:[t,e.srs_stability??e.srs_interval??0]}function uo(e,t){let[n,r]=lo(e),[i,a]=lo(t);return n===i?r>=a:n>i}function fo(e,t){if(!e||!t||e===t)return e||t||void 0;let n=e=>e.replace(/\s+/g,` `).trim();return n(e).includes(n(t))?e:n(t).includes(n(e))?t:`${e}
${t}`}var po=(e,t)=>e?t?e<t?e:t:e:t;function mo(e,t){let n=uo(e,t)?e:t,r={...t,...function(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0&&e!==``))}(e)};for(let e of ho)delete r[e];return eo(e,t,{...r,setIds:oo(e.setIds,t.setIds),chats:oo(e.chats,t.chats),langs:oo(e.langs,t.langs),collocations:e.collocations?.length?e.collocations:t.collocations,...(e.forms||t.forms)&&{forms:oo(e.forms,t.forms).slice(-8)},...(e.seen||t.seen)&&{seen:Math.max(e.seen??0,t.seen??0)},notes:fo(e.notes,t.notes),dateAdded:po(e.dateAdded,t.dateAdded),conj_cached:!!(e.conj_cached||t.conj_cached),...go(n)})}var ho=[`srs_stability`,`srs_difficulty`,`srs_due`,`srs_reviewed_at`,`srs_lapses`,`srs_interval`,`srs_ease`,`srs_streak`,`srs_reset_at`];function go(e){let t={};for(let n of ho)e[n]!==void 0&&(t[n]=e[n]);return t}var _o=new Set([`setIds`,`chats`,`langs`,`made_sounds`,`forms`,`renamed_from`]);function vo(e,t){if(!uo(t,e)||JSON.stringify(go(t))===JSON.stringify(go(e)))return e;let n={...e};for(let e of ho)delete n[e];return{...n,...go(t)}}var yo=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function bo(e=[],t=[],n=[]){let r=r=>e.includes(r)&&(!t.includes(r)||!n.includes(r));return oo(t,n).filter(e=>!r(e))}function xo(e,t,n){let r=e,i=t,a=n,o=e=>ho.some(t=>!yo(e[t],r[t])),s=o(i)?o(a)?uo(t,n)?i:a:i:a,c={};for(let e of new Set([...Object.keys(r),...Object.keys(i),...Object.keys(a)])){let t;(t=ho.includes(e)?s[e]:yo(i[e],r[e])?a[e]:yo(a[e],r[e])?i[e]:_o.has(e)?bo(r[e],i[e],a[e]):e===`notes`?fo(i[e],a[e]):e===`seen`?Math.max(Number(i[e])||0,Number(a[e])||0):i[e])!==void 0&&(c[e]=t)}let l=e=>!yo(e.example,r.example),u=Ea(c,l(i)?t:l(a)?n:(e=>Ta.some(t=>!yo(e[t],r[t])))(i)?t:n);return ha(u,u.made_sounds??[])}var So=new Set([...ho,`conj_cached`,`chats`,`langs`,`forms`,`seen`]);function Co(e,t,n){let r=e,i=t,a=new Set(t.made_sounds??[]),o=e=>So.has(e)||e===`made_sounds`||(e===`audio`||e===`example_audio`)&&a.has(i[e]);if(![...new Set([...Object.keys(r),...Object.keys(i)])].some(e=>!o(e)&&!yo(i[e],r[e])))return null;let s={...t};return s.audio&&s.audio===e.audio&&!n.has(s.audio)&&delete s.audio,s.example_audio&&s.example_audio===e.example_audio&&!n.has(s.example_audio)&&delete s.example_audio,s.image&&s.image===e.image&&!n.has(s.image)&&delete s.image,s}function wo(e,t){let n=new Map(e.map(e=>[e.word,e])),r=0,i=0;for(let e of t){if(!e?.word)continue;let t=n.get(e.word);t?(n.set(e.word,mo(t,e)),i++):(n.set(e.word,e),r++)}return{wordbook:[...n.values()],added:r,merged:i}}function To(e,t,n){let r=new Set(t),i=[];return{wordbook:e.flatMap(e=>{if(n&&!n.has(e.word)||!ao(e).some(e=>r.has(e)))return[e];let t=to(e).filter(e=>!r.has(e));return t.length?[{...e,chats:t}]:(i.push(e.word),[])}),deleted:i}}function Eo(e,t){return{wordbook:e.filter(e=>!t.has(e.word)),deleted:e.filter(e=>t.has(e.word)).map(e=>e.word)}}function es(e,t,n){let r=new Set(t),i=0;return{wordbook:e.map(e=>ao(e).some(e=>r.has(e))?(i++,{...e,chats:oo(to(e).filter(e=>!r.has(e)),[n])}):e),moved:i}}function ts(e){let t=new Map;for(let n of e)for(let e of ao(n))t.set(e,(t.get(e)??0)+1);return[...t].map(([e,t])=>({chatId:e,count:t})).sort((e,t)=>e.chatId===``?1:t.chatId===``?-1:t.count-e.count)}var ns=e=>(e??``).normalize(`NFKC`).toLowerCase().replace(/\s+/g,` `).trim();function rs(e){let t=e.filter(e=>e.level!==`grammar`&&e.level!==`sentence`),n=t.map((e,t)=>t),r=e=>n[e]===e?e:n[e]=r(n[e]),i=new Map;t.forEach((e,t)=>{let a=ns(e.word),o=i.get(a);o===void 0?i.set(a,t):n[r(t)]=r(o)}),t.forEach((e,t)=>{let a=i.get(ns(e.base_form));a!==void 0&&(n[r(t)]=r(a))});let a=new Map;t.forEach((e,t)=>a.set(r(t),[...a.get(r(t))??[],e]));let o=(e,t)=>t.some(t=>t!==e&&ns(t.base_form)===ns(e.word));return[...a.values()].filter(e=>e.length>1).map(e=>[...e].sort((t,n)=>Number(o(n,e))-Number(o(t,e))||Number(uo(n,t))-Number(uo(t,n))))}function is(e,t){let[n,...r]=t,i=e.find(e=>e.word===n),a=r.map(t=>e.find(e=>e.word===t)).filter(e=>!!e&&e!==i);if(!i||!a.length)return{wordbook:e,removed:[]};let o=a.reduce((e,t)=>({...mo(e,t),word:i.word}),i),s=new Set(a.map(e=>e.word));return{wordbook:e.filter(e=>!s.has(e.word)).map(e=>e===i?o:e),removed:[...s]}}function as(e,t,n){let r=e.find(e=>e.word===t);if(!r)return{wordbook:e,word:t,merged:!1,formChanged:!1};let i=Object.fromEntries(Object.entries(n).map(([e,t])=>[e,typeof t==`string`?t.trim():t])),a=i.word||r.word,o=function(e,t){return e.word!==t&&ma(e,`audio`)?_a(e,`audio`):e}({...r,...i,word:a,base_form:i.base_form||a},r.word);a!==r.word&&(o.renamed_from=[...new Set([...r.renamed_from??[],r.word])].filter(e=>e!==a).slice(-3));let s=o.word!==r.word||o.base_form!==r.base_form;s&&(o.conj_cached=!1);let c=a===t?void 0:e.find(e=>e.word===a);if(c){let t={...mo(o,c),word:a};return{wordbook:e.filter(e=>e!==r).map(e=>e===c?t:e),word:a,merged:!0,formChanged:s}}return{wordbook:e.map(e=>e===r?o:e),word:a,merged:!1,formChanged:s}}var os=e=>e.length<=500?e:[...e].sort((e,t)=>(e.savedAt??0)-(t.savedAt??0)).slice(-500),ss=e=>[...e].sort((e,t)=>t.at-e.at).slice(0,100),cs=`polyglot-data`,ls=4,us=()=>({wordbook:[],sets:[],wrongAnswers:[],checks:[],days:[],sounds:[]}),ds=e=>e.wordbook.length>0||e.sets.length>0||e.wrongAnswers.length>0||e.checks.length>0||e.days.length>0||e.sounds.length>0,fs=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],ps=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,ms=[`meaning_lang`,`pos_info`,`pos`,`ipa`,`reading`,`notes`,`original_form`,`context_meaning`,`example`,`example_translation`,`example_form`,`example_audio`,`audio`,`image`,`dateAdded`,`speaker`];function hs(e){let t={...e};for(let e of ms)e in t&&typeof t[e]!=`string`&&delete t[e];for(let e of[`collocations`,`made_sounds`,`forms`,`renamed_from`])e in t&&(Array.isArray(t[e])?t[e]=t[e].filter(e=>typeof e==`string`):delete t[e]);for(let e of ho)e in t&&!Number.isFinite(t[e])&&delete t[e];if(`seen`in t&&!(Number.isFinite(t.seen)&&t.seen>=0)&&delete t.seen,t.srs_reviewed_at===void 0&&t.srs_stability===void 0)for(let e of[`srs_interval`,`srs_ease`,`srs_due`,`srs_streak`])delete t[e];return`conj_cached`in t&&typeof t.conj_cached!=`boolean`&&delete t.conj_cached,`known`in t&&t.known!==!0&&delete t.known,t}function gs(e){return!C(e)||typeof e.word!=`string`||!e.word.trim()?null:{...hs(e),base_form:typeof e.base_form==`string`?e.base_form:e.word,meaning:typeof e.meaning==`string`?e.meaning:``,level:typeof e.level==`string`?e.level:``,setIds:fs(e.setIds),chats:fs(e.chats),...e.langs!==void 0&&{langs:fs(e.langs)}}}var _s=(e,t)=>Array.isArray(e)?e.filter(t):[],vs=e=>C(e)&&typeof e.id==`string`&&typeof e.name==`string`,ys=e=>C(e)&&typeof e.question==`string`;function bs(e){if(!C(e)||typeof e.id!=`string`||typeof e.original!=`string`)return null;let t=e=>typeof e==`string`?e:``;return{id:e.id,at:ps(e.at,0),lang:t(e.lang),original:e.original,grammar:t(e.grammar),natural:t(e.natural),explanation:t(e.explanation),...typeof e.note==`string`&&e.note&&{note:e.note}}}var xs=/^\d{4}-\d{2}-\d{2}$/,Ss=e=>Math.max(0,Math.round(ps(e,0))),Cs=e=>e.sort((e,t)=>e.d<t.d?-1:+(e.d>t.d)),ws=(e,t,n=0)=>({...e,...t>0&&{o:t},...n>0&&{p:n}}),Ts=(e,t)=>ws({d:e.d,n:Math.max(e.n,t.n),r:Math.max(e.r,t.r),a:Math.max(e.a,t.a)},Math.max(e.o??0,t.o??0),Math.max(e.p??0,t.p??0));function Es(e){let t=new Map;for(let n of e.flat()){let e=t.get(n.d);t.set(n.d,e?Ts(e,n):n)}return Cs([...t.values()])}function ec(e){return Es([(Array.isArray(e)?e:[]).filter(e=>C(e)&&typeof e.d==`string`&&xs.test(e.d)).map(e=>ws({d:e.d,n:Ss(e.n),r:Ss(e.r),a:Ss(e.a)},Ss(e.o),Ss(e.p)))])}var tc=e=>`${e.l}:${e.s}`,nc=5,rc=(e,t)=>ic({...t.at>e.at?t:e,n:Math.max(e.n,t.n),k:Math.max(e.k,t.k)},Math.max(e.w??0,t.w??0)),ic=(e,t)=>{let{w:n,...r}=e;return t>0?{...r,w:t}:r};function ac(e){let t=new Map;for(let n of e.flat()){let e=t.get(tc(n));t.set(tc(n),e?rc(e,n):n)}return[...t.values()]}var oc=/^[a-z0-9-]{1,24}$/;function sc(e){return ac([(Array.isArray(e)?e:[]).filter(e=>C(e)&&typeof e.l==`string`&&oc.test(e.l)&&typeof e.s==`string`&&oc.test(e.s)).map(e=>{let t=Ss(e.n);return ic({l:e.l,s:e.s,n:t,k:Math.min(Ss(e.k),t),at:Ss(e.at),box:Math.min(nc,Ss(e.box)),due:Ss(e.due)},Ss(e.w))})])}function cc(e){return{wordbook:(Array.isArray(e.wordbook)?e.wordbook:[]).map(gs).filter(e=>e!==null),sets:_s(e.sets,vs),wrongAnswers:os(_s(e.wrongAnswers,ys)),checks:ss((Array.isArray(e.checks)?e.checks:[]).map(bs).filter(e=>e!==null)),days:ec(e.days),sounds:sc(e.sounds)}}function lc(e,t){let{wordbook:n,added:r,merged:i}=wo(e.wordbook,t.wordbook),a=new Set(e.sets.map(e=>e.id)),o=new Set(e.wrongAnswers.map(e=>e.question)),s=new Set(e.checks.map(e=>e.id));return{wordbook:n,added:r,merged:i,sets:[...e.sets,...t.sets.filter(e=>!a.has(e.id))],wrongAnswers:[...e.wrongAnswers,...t.wrongAnswers.filter(e=>!o.has(e.question))],checks:ss([...e.checks,...t.checks.filter(e=>!s.has(e.id))]),days:Es([e.days,t.days]),sounds:ac([e.sounds??[],t.sounds??[]])}}function uc(e,t,n){let r=new Set(n.wordbook.flatMap(e=>[e.audio,e.example_audio,e.image]));return{wordbook:dc(e.wordbook,t.wordbook,n.wordbook,mc(e.wordbook,t.wordbook,n.wordbook,e=>e.word,(e,t,n)=>n?xo(n,e,t):mo(e,t),(e,t)=>Co(t,e,r))),sets:mc(e.sets,t.sets,n.sets,e=>e.id,e=>e),wrongAnswers:mc(e.wrongAnswers,t.wrongAnswers,n.wrongAnswers,e=>e.question,e=>e),checks:ss(mc(e.checks,t.checks,n.checks,e=>e.id,e=>e)),days:fc(e.days,t.days,n.days),sounds:pc(e.sounds??[],t.sounds??[],n.sounds??[])}}function dc(e,t,n,r){let i=new Map(e.map(e=>[e.word,e])),a=e=>{let t=i.get(e.word);return!!t&&ho.some(n=>t[n]!==e[n])},o=new Map;for(let e of[...t,...n])a(e)&&o.set(e.word,o.get(e.word)??e);if(!o.size)return r;let s=new Set(r.map(e=>e.word));return r.map(e=>{let t=e;for(let n of e.renamed_from??[]){let e=s.has(n)?void 0:o.get(n);e&&(t=vo(t,e))}return t})}function fc(e,t,n){let r=e=>({d:e,n:0,r:0,a:0}),i=e=>new Map(e.map(e=>[e.d,e])),a=i(e),o=i(t),s=i(n),c=(e,t)=>Math.max(0,((s.get(e)??r(e))[t]??0)+((o.get(e)??r(e))[t]??0)-((a.get(e)??r(e))[t]??0));return Cs([...new Set([...o.keys(),...s.keys()])].map(e=>ws({d:e,n:c(e,`n`),r:c(e,`r`),a:c(e,`a`)},c(e,`o`),c(e,`p`))))}function pc(e,t,n){let r=e=>new Map(e.map(e=>[tc(e),e])),i=r(e),a=r(t),o=r(n);return[...new Set([...a.keys(),...o.keys()])].map(e=>{let t=a.get(e),n=o.get(e),r=i.get(e),s=e=>Math.max(0,(n?.[e]??0)+(t?.[e]??0)-(r?.[e]??0)),c=!n||t&&t.at>n.at?t:n,l=s(`n`);return ic({...c,n:l,k:Math.min(s(`k`),l)},s(`w`))})}function mc(e,t,n,r,i,a=e=>e){let o=new Map(e.map(e=>[r(e),e])),s=new Map(n.map(e=>[r(e),e])),c=(e,t)=>JSON.stringify(e)===JSON.stringify(t),l=new Map;for(let e of t){let t=r(e),n=o.get(t),u=s.get(t);if(u===void 0){let r=n===void 0?e:c(e,n)?null:a(e,n);r&&l.set(t,r)}else c(e,n)||c(e,u)?l.set(t,u):c(u,n)?l.set(t,e):l.set(t,i(e,u,n))}for(let e of n)!l.has(r(e))&&!o.has(r(e))&&l.set(r(e),e);return[...l.values()]}function hc(e,t=new Date,n){return JSON.stringify({format:cs,version:ls,savedAt:t.toISOString(),...n?.length&&{revs:n},wordbook:e.wordbook,sets:e.sets,wrongAnswers:e.wrongAnswers,checks:e.checks,days:e.days,sounds:e.sounds})}function gc(e){let t;try{t=JSON.parse(e)}catch{return{ok:!1,reason:`invalid`}}if(!C(t)||t.format!==`polyglot-data`)return{ok:!1,reason:`invalid`};if(ps(t.version,0)>ls)return{ok:!1,reason:`newer`};let n=Array.isArray(t.revs)&&t.revs.length&&t.revs.every(e=>typeof e==`string`)?t.revs:null;return{ok:!0,data:cc(t),revs:n}}var _c=`polyglot-data.json`,vc=`polyglot-data-before-migration.json`,yc=800,bc=8e3,xc=[2e3,5e3,15e3,3e4,6e4],Sc=64,Cc=15e3,F=`loading`,I=us(),L=!1,wc=null,Tc,Ec=!1,el,tl=0,nl=``,rl=null,il=!1,al=null,ol=!0,sl=null,cl,ll=new Set,ul=``,dl=new Set,fl=[`_wordbook`,`_sets`,`saved_wrong_answers`,`saved_checks`,`saved_days`,`saved_sounds`];function pl(e){let t=x();return Array.isArray(t[e])||(t[e]=[]),t[e]}function ml(){let e=x(),t=t=>Array.isArray(e[t])?e[t]:[];return{wordbook:t(`_wordbook`),sets:t(`_sets`),wrongAnswers:t(`saved_wrong_answers`),checks:t(`saved_checks`),days:t(`saved_days`),sounds:t(`saved_sounds`)}}var R=()=>F;function hl(){return F===`chat`?function(){let e=wr();return e?(Array.isArray(e[E.wordbook])||(e[E.wordbook]=[]),e[E.wordbook]):pl(`_wordbook`)}():I.wordbook}function gl(){return F===`chat`?pl(`_sets`):I.sets}function _l(){return F===`chat`?pl(`saved_wrong_answers`):I.wrongAnswers}function vl(){return F===`chat`?pl(`saved_checks`):I.checks}function yl(){return F===`chat`?pl(`saved_days`):I.days}function bl(){return F===`chat`?pl(`saved_sounds`):I.sounds}function xl(){return{wordbook:hl(),sets:gl(),wrongAnswers:_l(),checks:vl(),days:yl(),sounds:bl()}}function Sl(e){return dl.add(e),()=>dl.delete(e)}var Cl=()=>{dl.forEach(e=>e()),nu()},wl=new Set,Tl,El=300,eu=0,tu=()=>eu;function nu(){eu++,wl.size&&(clearTimeout(Tl),Tl=setTimeout(()=>wl.forEach(e=>e()),El))}function ru(){let e=crypto.getRandomValues(new Uint8Array(6));return Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}function iu(e,t=!1){if(F===`chat`){let t=wr();e.wordbook&&(t?t[E.wordbook]=e.wordbook:x()._wordbook=e.wordbook),e.sets&&(x()._sets=e.sets),e.wrongAnswers&&(x().saved_wrong_answers=e.wrongAnswers),e.checks&&(x().saved_checks=e.checks),e.days&&(x().saved_days=e.days),e.sounds&&(x().saved_sounds=e.sounds)}else I={...I,...e};au(t)}function au(e=!1){nu(),F===`chat`?(wr()&&Tr(),ue()):(Ec=e&&(Ec||!L),L=!0,function(e){Ei=e,ea??=setTimeout(ta,Ci)}(()=>({data:I,baseText:nl,at:Date.now()})),F!==`file`||tl>0||(e?Tc===void 0&&su(bc):su(yc)))}function ou(){clearTimeout(Tc),Tc=void 0}function su(e){ou(),Tc=setTimeout(()=>{Tc=void 0,pu()},e)}async function cu(){let e=await Te(_c,rl??void 0);if(e.status===`error`)return`retry`;if(e.status===`unchanged`||e.status===`missing`)return`ok`;if(e.text===nl)return rl=e.etag??null,il=!0,`ok`;if(sl&&e.text===sl.text)return uu(sl.text,sl.revs,sl.media,e.etag),`ok`;let t=gc(e.text);if(!t.ok)return t.reason===`newer`?`newer`:await hu(e.text)?`ok`:`retry`;let n=lu(t.revs);if(n!==null){let e=gc(n);I=uc(e.ok?e.data:us(),I,t.data)}else{console.warn(`[Polyglot] the data file was written over by another device; merging both copies`);let{added:e,merged:n,...r}=lc(t.data,I);I=r}return uu(e.text,t.revs,ci(t.data.wordbook),e.etag),Cl(),`ok`}function lu(e){return sl&&e?.includes(sl.revs[0])?sl.text:!e||!al||e.includes(al[0])||ol&&e.length>=Sc?nl:null}function uu(e,t,n,r){nl=e,rl=r??null,il=!0,al=t,ol=!0,sl=null,ll=new Set([...ll,...n])}async function du(e){let t=await dt(_c);return t&&t.size===new TextEncoder().encode(e).length?t.etag:null}async function fu(){if(F!==`file`||wc||L||ol)return;let e=await Te(_c,il?rl??void 0:void 0);if(F!==`file`||wc||L)return;if(e.status===`unchanged`){ol=!0;return}if(e.status!==`ok`)return;if(e.text===nl){ol=!0,rl=e.etag??null,il=!0;return}rl=null;let t=gc(e.text);t.ok&&(lu(t.revs)===null?(L=!0,pu()):ol=!0)}function pu(){return wc||(ou(),F===`file`?wc=(async()=>{Ec=L=!1;let e=await cu();if(e===`newer`){L=!0,xu();return}let t=[ru(),...al??[]].slice(0,Sc),n=hc(I,new Date,t),r=ci(I.wordbook),i=e===`ok`?await et(_c,n):`error`;i===`ok`?(nl=n,al=t,ol=!1,rl=await du(n),il=!1,sl=null,Si(ll,r,ci(I.wordbook)),ll=r,L||na(),tl>0&&y(S(`data.saveRecovered`),`ok`,3e3),tl=0,clearTimeout(cl),cl=setTimeout(()=>{fu()},Cc)):(e===`ok`&&i===`error`&&(sl={text:n,revs:t,media:r}),L=!0,i===`unsupported`?_u():(tl===0&&y(S(`data.saveFailed`),`warn`,6e3),su(xc[Math.min(tl,xc.length-1)]),tl++))})().finally(()=>{wc=null,L&&F===`file`&&tl===0&&su(Ec?bc:yc)}):Promise.resolve())}async function mu(){if(F===`chat`)return!0;if(F!==`file`)return!1;for(;wc;)await wc;return L&&await pu(),!L}async function hu(e){if(e===ul)return!0;let t=await et(`polyglot-data-unreadable-${Date.now()}.json`,e)===`ok`;return t&&(ul=e),t}async function gu(e,t){let n=await et(e,t);if(n!==`ok`)return n;let r=await Te(e);return r.status===`missing`?`unsupported`:r.status===`ok`&&r.text===t?`ok`:`error`}function _u(){if(F===`chat`)return;let e=I;F=`chat`,ou(),clearTimeout(el),na(),L=!1;let t=lc(ml(),e);Object.assign(x(),{_wordbook:t.wordbook,_sets:t.sets,saved_wrong_answers:t.wrongAnswers,saved_checks:t.checks,saved_days:t.days,saved_sounds:t.sounds}),ue(),y(S(`data.chatMode`),`warn`,8e3),Cl()}function vu(){F!==`offline`&&y(S(`data.loadFailed`),`warn`,8e3),F=`offline`,clearTimeout(el),el=setTimeout(()=>{Cu()},xc.at(-1))}var yu=!1,bu=3e5;function xu(){yu||y(S(`data.newerFile`),`err`,15e3),yu=!0,F=`offline`,ou(),clearTimeout(el),el=setTimeout(()=>{Cu()},bu)}var Su=null;async function Cu(){if(F===`chat`)return;F===`loading`&&!ds(I)&&(I=structuredClone(ml()));let e=await Te(_c);if(e.status===`error`){vu();return}let t=null,n=null;if(e.status===`ok`){let r=gc(e.text);if(r.ok)t=r.data,n=r.revs;else if(r.reason===`newer`){xu();return}else if(!await hu(e.text)){vu();return}}let r=ml(),i=ds(r),a=!t;i&&await et(vc,hc(r));let o=t??us(),s=await ra();for(let[,e]of s)o=wu(o,n,e);if(s.length&&console.info(`[Polyglot] took in unsaved changes kept by ${s.length} tab(s)`),(L||i)&&(o=Tu(o,n,I,nl)),I=o,L||i||a||s.length){L=!1;let a=[ru(),...n??[]].slice(0,Sc),o=hc(I,new Date,a),c=await gu(_c,o);if(c===`unsupported`){_u();return}if(c===`error`){t&&e.status===`ok`&&(nl=e.text),L=!0,vu();return}nl=o,al=a,rl=await du(o),il=!1,function(e){for(let[t,n]of e)Ti.remove(t,n.at).catch(()=>{})}(s),L||na(),i&&(function(){let e=x();fl.forEach(t=>delete e[t]),ue()}(),y(S(`data.migrated`,{n:r.wordbook.length}),`ok`,5e3))}else nl=e.status===`ok`?e.text:``,rl=e.status===`ok`?e.etag??null:null,il=!0,al=n;ol=!0,sl=null,ll=ci(I.wordbook),xi(ll);let c=F===`offline`;F=`file`,tl=0,clearTimeout(el),c&&y(S(`data.saveRecovered`),`ok`,3e3),L&&su(yc),Cl()}function wu(e,t,n){let r;try{let t=gc(hc(n.data));if(!t.ok)return e;r=t.data}catch{return e}return Tu(e,t,r,n.baseText)}function Tu(e,t,n,r){let i=r?gc(r):null,a=i?.ok?i.revs?.[0]:void 0;if(i?.ok&&a&&t?.includes(a))return uc(i.data,n,e);let{added:o,merged:s,...c}=lc(e,n);return c}async function Eu(){if(F!==`file`||L||wc)return;let e=await Te(_c,il?rl??void 0:void 0);if(e.status!==`ok`||L||wc)return;if(e.text===nl){rl=e.etag??null,il=!0;return}let t=gc(e.text);t.ok&&(lu(t.revs)===null?(L=!0,pu()):(I=t.data,nl=e.text,rl=e.etag??null,il=!0,al=t.revs,ol=!0,ll=ci(I.wordbook),Cl()))}var ed=()=>F!==`chat`&&(L||wc!==null);typeof window<`u`&&(window.addEventListener(`beforeunload`,e=>{ed()&&(ta(),pu(),e.preventDefault())}),window.addEventListener(`pagehide`,ta),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`?Eu():(ta(),L&&pu())}));function td(e,t,n=`text/plain`){let r=URL.createObjectURL(new Blob([(n===`text/plain`?`﻿`:``)+e],{type:`${n};charset=utf-8`})),i=Object.assign(document.createElement(`a`),{href:r,download:t});document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),6e4)}function nd(e,t){let n=URL.createObjectURL(e),r=Object.assign(document.createElement(`a`),{href:n,download:t});document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)}var rd={"“":`”`,"„":`“”`,"«":`»`,"»":`«`,"‹":`›`,"›":`‹`,"「":`」`,"『":`』`,"〝":`〟〞`,"”":`”`,'"':`"`,"＂":`＂`,"‘":`’`,"‚":`‘’`,"'":`'`},id=new Set([`'`,`‘`,`’`,`‚`]),ad=/[\p{L}\p{M}\p{N}]/u,od=(e,t)=>t>=0&&t<e.length&&ad.test(e[t]);function sd(e,t){return!id.has(e[t])||!od(e,t-1)&&t+1<e.length&&!/\s/.test(e[t+1])}function cd(e,t){return!id.has(e[t])||t>0&&!/\s/.test(e[t-1])&&!od(e,t+1)}var ld=`—–―`,ud=/[—–―] ?[\p{L}\p{N}¿¡«“"]/uy,dd=/^[\s.,;:]+/u;function fd(e,t,n){let r=t;for(;n?.has(r)!==!0&&r>0&&/[ \t\u00a0]/.test(e[r-1]);)r--;return r===0||e[r-1]===`
`||n?.has(r)===!0}function pd(e,t,n){let r=e.indexOf(`
`,t);r===-1&&(r=e.length);for(let e of n??[])e>t&&e<r&&(r=e);return r}function md(e,t,n){let r=[],i=!0,a=t+1;for(let o=t+1;o<=n;o++)if(!(o<n&&!ld.includes(e[o]))){if(i){let t=e.slice(a,o),n=a+(t.match(dd)?.[0].length??0),i=a+t.trimEnd().length;i>n&&r.push({start:n,end:i,after:i})}i=!i,a=o+1}return r}function hd(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r];if(ld.includes(i)){if(ud.lastIndex=r,!ud.test(e)||!fd(e,r,t))continue;let i=pd(e,r,t);n.push(...md(e,r,i)),r=i-1;continue}let a=rd[i];if(!a||!sd(e,r))continue;let o=id.has(i),s=1,c=r+1;for(;c<e.length;c++){let t=e[c];if(o&&t===`
`){c=e.length;break}if(t===i&&!a.includes(i)&&sd(e,c))s++;else if(a.includes(t)&&cd(e,c)&&--s===0)break}c>=e.length||(e.slice(r+1,c).trim()&&n.push({start:r+1,end:c,after:c+1}),r=c)}return n}var gd=(e,t)=>t.map(t=>e.slice(t.start,t.end).trim()).join(`
`),_d={amp:`&`,lt:`<`,gt:`>`,quot:`"`,apos:`'`,nbsp:` `},vd=e=>e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(e,t)=>{if(t[0]!==`#`)return _d[t.toLowerCase()]??e;let n=t[1]===`x`||t[1]===`X`?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return Number.isFinite(n)&&n>0&&n<=1114111?String.fromCodePoint(n):e}),z=e=>vd(e.replace(/\[sound:[^\]]*\]/gi,` `).replace(/<(rt|rp)\b[^>]*>[\s\S]*?<\/\1>/gi,``).replace(/<(script|style)[\s\S]*?<\/\1>/gi,` `).replace(/<br\s*\/?>|<\/(div|p|li)>/gi,` `).replace(/<[^>]*>/g,``)).replace(/\s+/g,` `).trim(),yd=e=>typeof e==`string`?e.split(/[,\n]/).map(e=>e.trim()).filter(Boolean):[],bd=e=>yd(e).filter(e=>/^[\w:-]+$/.test(e)),xd=e=>RegExp(`<(${e.join(`|`)})\\b[^>]*>([\\s\\S]*?)<\\/\\1\\s*>`,`gi`);function Sd(e){let t=[];for(let n of[...e].sort((e,t)=>e.start-t.start)){let e=t[t.length-1];e&&n.start<=e.end?e.end=Math.max(e.end,n.end):n.end>n.start&&t.push({...n})}return t}function Cd(e,t){let n=[];for(let r of e){let e=r.start;for(let i of t)i.end<=e||i.start>=r.end||(i.start>e&&n.push({start:e,end:i.start}),e=Math.max(e,i.end));e<r.end&&n.push({start:e,end:r.end})}return n}var wd=(e,t)=>t.reduce((e,t)=>e.slice(0,t.start)+e.slice(t.start,t.end).replace(/[^\n]/g,` `)+e.slice(t.end),e),Td=(e,t)=>Cd([{start:0,end:e.length}],t).map(t=>e.slice(t.start,t.end).trim()).filter(Boolean).join(`
`),Ed=/^\s*(\[[^[\]\n]*[^\s[\]][^[\]\n]*\]|【[^【】\n]+】)\s*$/,ef=/[\s*_~`#>|+=-]/;function tf(e){let t=``,n=[];for(let r=0;r<e.length;r++)ef.test(e[r])||(t+=e[r],n.push(r));return{out:t,at:n}}function nf(e,t,n){let r=tf(z(n[2])).out;if(r.length<2)return null;let i=tf(z(t.slice(0,n.index))).out.length,a=-1;for(let t=e.out.indexOf(r);t>=0;t=e.out.indexOf(r,t+1))(a<0||Math.abs(t-i)<Math.abs(a-i))&&(a=t);return a<0?null:{start:e.at[a],end:e.at[a+r.length-1]+1}}function rf(e,t,n){if(!n.length)return[];let r=tf(e);return[...t.matchAll(xd(n))].map(e=>nf(r,t,e)).filter(e=>!!e)}var af=e=>[`.TH-render`,...e.skip_blocks?[`pre`,`code`,`details`]:[]].join(`, `);function of(e){if(typeof e.checkVisibility!=`function`||!e.checkVisibility())return()=>!1;let t=new Map;return n=>{let r=n.parentElement;if(!r||r===e)return!1;let i=t.get(r);return i===void 0&&t.set(r,i=!r.checkVisibility()),i}}function sf(e){let t=x(),n=af(t),r=tr(e),i=of(e),a=[],o=0;for(let s of r){let r=o,c=o+s.data.length;o=c;let l=s.parentElement?.closest(n);(l&&l!==e&&e.contains(l)||i(s)||t.skip_brackets&&Ed.test(s.data))&&a.push({start:r,end:c})}let s=bd(t.skip_tags);if(s.length){let t=r.map(e=>e.data).join(``),n=k(e),i=n===null?void 0:v().chat?.[Number(n)]?.mes;a.push(...function(e,t){return t.length?[...e.matchAll(xd(t))].map(e=>({start:e.index,end:e.index+e[0].length})):[]}(t,s)),typeof i==`string`&&a.push(...rf(t,i,s))}return Sd(a)}function cf(e,t=sf(e)){let n=new Set;if(!t.length)return n;let r=0;for(let i of tr(e)){let e=r+(i.data.length-i.data.trimStart().length),a=r+i.data.trimEnd().length;r+=i.data.length,e<a&&t.some(t=>t.start<=e&&t.end>=a)&&n.add(i)}return n}function lf(e,t=j(e),n=sf(e)){return hd(wd(t,n),ir(e))}function uf(e,t){let n=j(e),r=sf(e);if(t){let t=lf(e,n,r);return{text:gd(n,t),plain:n,skipped:r,lines:t}}return{text:r.length?Td(n,r):cr(e),plain:n,skipped:r}}function df(e,t){let n=e,r=bd(t.skip_tags);return r.length&&(n=n.replace(xd(r),``)),t.skip_blocks&&(n=n.replace(/```[\s\S]*?```/g,``).replace(/<(pre|details)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,``)),t.skip_brackets&&(n=n.split(`
`).filter(e=>!Ed.test(e)).join(`
`)),n.replace(/\n{3,}/g,`

`).trim()}var ff=e=>e.normalize(`NFKC`).toLowerCase().replace(/^[\p{P}\p{S}\s]+|[\p{P}\p{S}\s]+$/gu,``).replace(/['’]s$/u,``);function pf(e,t){let n=new Set;for(let t of e){n.add(ff(t));for(let e of t.split(/[\s\p{P}]+/u))e.length>=2&&n.add(ff(e))}for(let e of t)n.add(ff(e));return n.delete(``),n}function mf(){let e=v(),t=[e.name1];if(e.groupId){let n=e.groups?.find(t=>t.id===e.groupId);for(let r of n?.members??[])t.push(e.characters?.find(e=>e.avatar===r)?.name)}else e.name2!==`SillyTavern System`&&t.push(e.name2);return t.filter(e=>typeof e==`string`&&!!e.trim())}function hf(){let e=x(),t=[...e.skip_names?mf():[],...yd(e.skip_words)];return[...new Set(t.map(e=>e.trim()))].filter(e=>e.length<=40).slice(0,20)}function gf(e){let t=x(),n=yd(t.skip_words),r=new Set(n.map(ff)),i=[];for(let t of e.map(e=>e.trim())){let e=ff(t);!e||/[,\n]/.test(t)||r.has(e)||(r.add(e),i.push(t))}return i.length?(t.skip_words=[...n,...i].join(`, `),ue(),document.querySelectorAll(`input[data-setting="skip_words"]`).forEach(e=>{e.value=t.skip_words}),document.dispatchEvent(new CustomEvent(`pg:study-scope-change`)),i.length):0}function _f(){let e=x(),t=pf(e.skip_names?mf():[],yd(e.skip_words));return(...e)=>t.size>0&&e.some(e=>!!e&&t.has(ff(e)))}function B(){return hl()}function V(e,t=!1){iu({wordbook:e},t)}var vf=()=>x().wordbook_scope??`chat`,yf=()=>R()!==`chat`,bf=()=>l(T()),xf=()=>x().wordbook_lang_only===!1?null:bf();function H(e=vf()){let t=xf(),n=P();return B().filter(r=>io(r,t)&&(!yf()||no(r,e,n)))}var Sf=()=>B().filter(e=>!ro(e).length).length,Cf=()=>{let e=bf();return B().some(t=>ro(t).length>0&&!ro(t).includes(e))};function wf(e){e.forEach(br)}function Tf(e){let t=P(),n=new Set(e),{wordbook:r,deleted:i}=vf()===`chat`&&t&&yf()?To(B(),[t],n):Eo(B(),n);V(r),wf(i)}function Ef(e,t,n,r=!1){let i=B(),a=i.findIndex(t=>t.word===e);return a<0?!1:(i[a]=n?ga(i[a],t,n,r):_a(i[a],t),V(i),!0)}function ep(e,t){let n=new Set(e),r=B();for(let e of r)n.has(e.word)&&(t?e.known=!0:delete e.known);V(r)}function tp(e){let t=new Set(e),n=B(),r=n.filter(e=>t.has(e.word)).map(e=>e.base_form),{wordbook:i,deleted:a}=Eo(n,t);a.length&&(V(i),wf(a)),gf([...e,...r])}var np=()=>ts(B());function rp(){let e=P();return vf()!==`chat`||!e||!yf()?[]:H(`all`).filter(t=>!no(t,`chat`,e))}function ip(e){let t=P();if(!t)return 0;let{wordbook:n,moved:r}=es(B(),e.filter(e=>e!==t),t);return V(n),r}var ap=/[/?<>\\:*|"\p{Cc}]/gu,op=e=>e.replace(/\.jsonl$/i,``).replace(ap,``);function sp(e,t){let n=op(e),r=op(t);if(!n||!r||n===r)return 0;let{wordbook:i,moved:a}=es(B(),[n],r);return a&&V(i),a}var cp=()=>rs(H()),lp=Er(E.wordbook);async function up(){let e=P(),t=lp.get();if(!e||!Array.isArray(t)||R()!==`file`)return 0;let n=cc({wordbook:t}).wordbook.map(({audio:t,example_audio:n,image:r,made_sounds:i,...a})=>({...a,chats:[e]}));return n.length&&V(wo(B(),n).wordbook),!await mu()||P()!==e?0:(lp.delete(),n.length)}async function dp(){await xr();let e=B(),t=!1;e.forEach(e=>{e.conj_cached&&(e.conj_cached=!1,t=!0)}),t&&V(e)}function fp(){return gl()}function pp(e){iu({sets:e})}function mp(e){let t=fp(),n=`set_`+Date.now()+`_`+Math.random().toString(36).slice(2);return t.push({id:n,name:e}),pp(t),n}function hp(e){pp(fp().filter(t=>t.id!==e));let t=B();t.forEach(t=>{t.setIds=(t.setIds||[]).filter(t=>t!==e)}),V(t)}function gp(e,t){let n=B(),r=n.find(t=>t.word===e);if(!r)return;r.setIds??=[];let i=r.setIds.indexOf(t);i===-1?r.setIds.push(t):r.setIds.splice(i,1),V(n)}function _p(e,{quiet:t=!1}={}){let n=B(),r=e.base_form?.trim()||e.word;if(!r?.trim())return null;let i=P(),a=n.find(e=>e.word===r);if(a){let e=so(a,i);return(co(a,bf())||e)&&V(n),t||y(S(e?`wb.addedToChat`:`wb.alreadyIn`,{word:r}),`info`),e?`tagged`:null}let o=e.original_form??(e.word===r?void 0:e.word),s=e.conj_cache;return n.push({word:r,base_form:e.base_form??r,level:e.level??``,meaning:e.meaning,meaning_lang:e.meaning_lang,pos_info:e.pos_info,reading:e.reading,original_form:o,context_meaning:e.context_meaning||(o?e.meaning:void 0),...typeof e.pos==`string`&&e.pos&&{pos:e.pos},...typeof e.ipa==`string`&&e.ipa&&{ipa:e.ipa},...typeof e.notes==`string`&&e.notes&&{notes:e.notes},...typeof e.speaker==`string`&&e.speaker&&{speaker:e.speaker},...Array.isArray(e.collocations)&&e.collocations.length&&{collocations:e.collocations.filter(e=>typeof e==`string`)},setIds:[],chats:i?[i]:[],langs:[bf()],dateAdded:new Date().toISOString(),conj_cached:!!s}),V(n),s&&yr(r,s,T()),`added`}function vp(e){let t=e=>String(e||``).replace(/[\n\r]/g,` `).replace(/^[=+\-@\t]/,`'$&`).replace(/"/g,`""`);return[`"word","base_form","meaning","level","original_form","context_meaning"`,...e.map(e=>`"${t(e.word)}","${t(e.base_form)}","${t(e.meaning)}","${t(e.level)}","${t(e.original_form)}","${t(e.context_meaning)}"`)].join(`
`)}function yp(e){let t=[],n=``,r=!1;for(let i=0;i<e.length;i++){let a=e[i];if(a===`"`){if(r&&e[i+1]===`"`){n+=`""`,i++;continue}r=!r,n+=a}else a===`
`&&!r?(t.push(n),n=``):a===`\r`||(n+=a)}return n.trim()&&t.push(n),t}async function bp(e,t,n,r){let i=await vr(e,t);if(i)return i;let{data:a,partial:o}=await n.ai.json({prompt:function(e,t,n){return`You are a ${t} grammar expert.
Generate a conjugation table for the ${t} verb: "${e}"

Rules:
- "base": the dictionary/infinitive form
- "translation": meaning of the verb in ${n} (1–3 words)
- "tenses": exactly 3 tenses — choose the 3 MOST IMPORTANT/COMMON tenses for ${t} learners
  (e.g. for Italian: Presente / Passato Prossimo / Imperfetto;
        for Spanish: Presente / Pretérito Indefinido / Imperfecto;
        for French: Présent / Passé Composé / Imparfait;
        for German: Präsens / Perfekt / Präteritum;
        for Japanese: 辞書形/ます形/て形 — use 6 rows labeled 肯定/否定/丁寧肯定/丁寧否定/て形/た形;
        for English: Present Simple / Past Simple / Future (will))
- Each tense has "name" (original language name), "name_native" (label in ${n}), and "rows"
- "rows": exactly 6 items with "person" label and "form" (the conjugated form)

Return ONLY valid JSON — no preamble, no fences:
{
  "base": "...",
  "translation": "...",
  "tenses": [
    {
      "name": "...",
      "name_native": "...",
      "rows": [
        { "person": "...", "form": "..." },
        { "person": "...", "form": "..." },
        { "person": "...", "form": "..." },
        { "person": "...", "form": "..." },
        { "person": "...", "form": "..." },
        { "person": "...", "form": "..." }
      ]
    }
  ]
}`}(e,t,n.getNativeLang()),signal:r,accept:pr});return o||(await yr(e,a,t),function(e){let t=B(),n=t.find(t=>t.word===e||t.base_form===e);n&&!n.conj_cached&&(n.conj_cached=!0,V(t))}(e)),a}var xp=null;function Sp(e,t){xp?.();let n=document.createElement(`div`);n.className=`pg-conj-overlay`,N(n,M`
        <div class="pg-conj-modal" role="dialog" aria-modal="true" aria-label="${e}">
            <div class="pg-conj-header">
                <span class="pg-conj-base">${e}</span>
                ${t&&M`<span class="pg-conj-lang-badge">${t}</span>`}
                <button class="pg-conj-close" title="${S(`close`)}" aria-label="${S(`close`)}"></button>
            </div>
            <div class="pg-conj-body"></div>
        </div>`),document.body.appendChild(n);let r=new AbortController,i=e=>{e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),a())},a=()=>{r.abort(),n.remove(),window.removeEventListener(`keydown`,i,!0),xp===a&&(xp=null)};return xp=a,n.addEventListener(`pointerdown`,e=>{e.target===n&&(e.stopPropagation(),a())}),n.querySelector(`.pg-conj-close`)?.addEventListener(`click`,a),window.addEventListener(`keydown`,i,!0),{body:n.querySelector(`.pg-conj-body`),signal:r.signal}}function Cp(e,t,n){e.className=t===`ready`?`pg-conj-body`:`pg-conj-body pg-conj-${t}`,N(e,n)}function wp(e,{base:t,translation:n,tenses:r}){let i=e.closest(`.pg-conj-modal`),a=i?.querySelector(`.pg-conj-base`);a&&t&&(a.textContent=t),a&&n&&!i?.querySelector(`.pg-conj-meaning`)&&a.insertAdjacentElement(`afterend`,Object.assign(document.createElement(`span`),{className:`pg-conj-meaning`,textContent:n})),Cp(e,`ready`,M`
        <div class="pg-conj-grid">${r.map(e=>M`
            <div class="pg-conj-tense-col">
                <div class="pg-conj-tense-head">
                    <span class="pg-conj-tense-name">${e.name}</span>
                    <span class="pg-conj-tense-ko">${e.name_native}</span>
                </div>
                <table class="pg-conj-table"><tbody>${(e.rows??[]).map(e=>M`
                    <tr><td class="pg-conj-person">${e.person}</td><td class="pg-conj-form">${e.form}</td></tr>`)}
                </tbody></table>
            </div>`)}
        </div>`)}async function Tp(e,t,n,r){let{body:i,signal:a}=Sp(e,r);Cp(i,`loading`,M`<i class="fa-solid fa-spinner fa-spin"></i> ${S(`conj.loading`)}`);try{wp(i,await bp(e,t,n,a))}catch(e){if(a.aborted)return;let t=e instanceof Error?e.message:String(e);Cp(i,`error`,M`<i class="fa-solid fa-triangle-exclamation"></i> ${S(`conj.failed`,{msg:t})}`)}}function Ep(e,t,n){return Tp(e,t,n,t)}function em(e,t,n){return Tp(e,t,n)}var tm=e=>`- "meaning": ONLY for words marked [needs meaning] — the dictionary meaning of the base form in ${e}, short (1–6 words). Otherwise "".
- "level": ONLY for words marked [needs level] — CEFR level A1|A2|B1|B2|C1|C2. Otherwise "".`,nm=e=>`${e.needsMeaning?` [needs meaning]`:``}${e.needsLevel?` [needs level]`:``}`;function rm(e,t,n){return`You are a precise ${t} linguistics assistant.
Analyse the following ${t} words for a language learner.

${e.map((e,t)=>`${t+1}. word: "${e.word}", base_form: "${e.base_form}"${nm(e)}`).join(`
`)}

Return ONLY a valid JSON array — no preamble, no markdown fences.
One object per word, in the same order, each with these fields:
{
  "word": "<surface form as given>",
  "base_form_verified": "...",
  "pos": "...",
  "pos_label": "...",
  "ipa": "...",
  "collocations": ["...", "..."],
  "meaning": "",
  "level": ""
}

Field rules (apply to EVERY word):
- "word": copy the surface form exactly as provided.
- "base_form_verified": correct dictionary/infinitive form.
    If stored base_form is already correct, return it unchanged.
    Use the format standard for ${t}
    (e.g. Italian nouns with article: "il gatto"; verbs as infinitive: "parlare").
- "pos": EXACTLY one of: verb | noun | adj | adv | phrase | particle | conj | prep | num | interj | article
    For idioms or fixed expressions use "phrase".
- "pos_label": short ${n} label for POS (e.g. "verbo" for Spanish, "동사" for Korean). 1–2 words max.
- "ipa": IPA pronunciation string.
    • English, French, German — always provide IPA.
    • Italian, Spanish, Portuguese — return "".
    • Japanese — return hiragana reading (e.g. "はなす").
    • Korean — return "".
    • Chinese — return pinyin with tones (e.g. "shuō huà").
    • Other — provide IPA only if pronunciation is irregular, else "".
- "collocations": up to 4 short usage patterns or key collocations that help a learner use the word correctly.
    Examples for a verb: ["dipendere da qc/qn", "non dipende da me — 나에게 달려있지 않다"]
    Examples for a noun: ["fare una domanda", "rispondere a una domanda"]
    If there are no notable collocations, return [].
    Each string: max 40 characters. ${n} glosses allowed after " — ".
${tm(n)}`}function im(e,t,n,r,i={}){return`You are a precise ${n} linguistics assistant.
Analyse the following ${n} word for a language learner.

Word (surface form): "${e}"${nm(i)}
Stored base form: "${t}"

Return ONLY valid JSON — no preamble, no markdown fences:
{
  "base_form_verified": "...",
  "pos": "...",
  "pos_label": "...",
  "ipa": "...",
  "collocations": ["...", "..."],
  "meaning": "",
  "level": ""
}

Field rules:
- "base_form_verified": correct dictionary/infinitive form.
    If the stored base_form is already correct, return it unchanged.
    Use the format standard for ${n}
    (e.g. Italian nouns with article: "il gatto"; verbs as infinitive: "parlare").
- "pos": EXACTLY one of these tags (no other values allowed):
    verb | noun | adj | adv | phrase | particle | conj | prep | num | interj | article
    For idioms or fixed expressions: use "phrase".
- "pos_label": short ${r} label for the POS (e.g. "verbo", "sustantivo" for Spanish; "동사", "명사" for Korean;
    "verbo", "sostantivo" for Italian). 1–2 words maximum.
- "ipa": IPA pronunciation string (e.g. "/ˈpɑːrlər/").
    Rules by language:
    • English — always provide IPA (pronunciation is irregular).
    • French  — always provide IPA.
    • German  — provide IPA.
    • Italian, Spanish, Portuguese — omit (spelling is phonetic); return "".
    • Japanese — return the reading in hiragana instead of IPA (e.g. "はなす").
    • Korean   — return "" (pronunciation follows spelling rules).
    • Chinese  — return pinyin with tones (e.g. "shuō huà").
    • Other languages — provide IPA if pronunciation is irregular; otherwise "".
- "collocations": array of up to 4 short usage patterns or key collocations
    that help a learner use this word correctly.
    Examples for a verb: ["dipendere da qc/qn", "non dipende da me"]
    Examples for a noun: ["fare una domanda", "rispondere a una domanda"]
    Examples for an adjective: ["essere + ${e}", "${e} + noun (agreement)"]
    If there are no notable collocations, return [].
    Each string: max 40 characters. ${r} glosses allowed after " — ".
${tm(r)}`}var am=null;function om(){am?.abort()}var sm=e=>typeof e==`string`?e.trim():void 0;function cm(e){let t=sm(e.pos),n=sm(e.level)?.toUpperCase();return{meaning:sm(e.meaning)?.slice(0,200),level:n&&pe.includes(n)?n:void 0,base_form_verified:sm(e.base_form_verified),pos:t===void 0?void 0:ht.includes(t)?t:`phrase`,ipa:sm(e.ipa),collocations:Array.isArray(e.collocations)?e.collocations.filter(e=>typeof e==`string`&&e.trim().length>0).map(e=>e.trim().slice(0,80)).slice(0,4):void 0}}var lm=e=>({pos:e.pos,ipa:e.ipa||void 0,collocations:JSON.stringify(e.collocations??[]),base_form:e.base_form});function um(e,t,n,r,i=lm(e)){let a=!1,o=lm(e);!e.meaning?.trim()&&t.meaning&&(e.meaning=t.meaning,e.meaning_lang??=r,a=!0),!e.level&&t.level&&(e.level=t.level,a=!0),t.pos&&e.pos!==t.pos&&o.pos===i.pos&&(e.pos=t.pos,a=!0);let s=t.ipa||void 0;if(t.ipa!==void 0&&s!==e.ipa&&o.ipa===i.ipa&&(e.ipa=s,a=!0),t.collocations&&o.collocations===i.collocations&&(t.collocations.length>0||e.collocations&&e.collocations.length>0)){let n=t.collocations.length>0?t.collocations:void 0;JSON.stringify(e.collocations)!==JSON.stringify(n)&&(e.collocations=n,a=!0)}return t.base_form_verified&&t.base_form_verified!==e.base_form&&o.base_form===i.base_form&&(e.base_form=t.base_form_verified,e.conj_cached=!1,br(n),a=!0),a}var dm=e=>({needsMeaning:!e.meaning?.trim(),needsLevel:!e.level}),fm=10;function pm(e,t){let n=new Map;for(let r of e){let e=ya(r,t);n.set(e,[...n.get(e)??[],r])}return[...n].flatMap(([e,t])=>Array.from({length:Math.ceil(t.length/fm)},(n,r)=>({lang:e,batch:t.slice(r*fm,(r+1)*fm)})))}var mm=3,hm=4,gm=e=>!(e instanceof g),_m=e=>C(e)?cm(e):null,vm=e=>{if(!Array.isArray(e))return null;let t=e.filter(e=>C(e)&&typeof e.word==`string`);return t.length?t:null};function ym(e,t,n){let r=B(),i=new Map(r.map(e=>[e.word,e])),a=!1;for(let{word:r,result:o}of e){let e=i.get(r);e&&um(e,o,r,t,n.get(r))&&(a=!0)}a&&V(r)}async function bm(e,t={}){am?.abort();let n=new AbortController;am=n;let{signal:r}=n,i=e.getNativeLang(),a=t.words?new Set(t.words):null,o=B().filter(e=>a?a.has(e.word):e.level!==`grammar`&&e.level!==`sentence`),s=o.length,c=0,l=0,u=(e,n=1)=>{c+=n,t.onProgress?.(c,s,e)},d=0,f=0,p,m=()=>{d=0,f=0},g=e=>{p=e,n.abort()},ee=e=>{if(r.aborted)return;let t=e instanceof Error?e.message:String(e);(gm(e)?++d>=mm:++f>=hm)&&g(t)},_=async(t,n)=>{let a=new Map([[t.word,lm(t)]]);try{let{data:o,partial:s}=await e.ai.json({prompt:im(t.word,t.base_form,n,i,dm(t)),signal:r,accept:_m});if(s){console.warn(`[Polyglot] reanalysis reply was cut off; not applied for`,t.word),l++,++f>=hm&&g(S(`wb.reanalyseCut`));return}m(),ym([{word:t.word,result:o}],i,a)}catch(e){if(r.aborted)return;console.warn(`[Polyglot] reanalysis failed for`,t.word,e),l++,ee(e)}};try{for(let{lang:n,batch:a}of pm(o,e.getLang())){if(r.aborted)break;t.onProgress?.(c,s,a[0].word);let o=new Set,l=new Map(a.map(e=>[e.word,lm(e)]));try{let{data:t,partial:s}=await e.ai.json({prompt:rm(a.map(e=>({word:e.word,base_form:e.base_form,...dm(e)})),n,i),signal:r,accept:vm,merge:h(e=>e.word)});if(s||m(),!s){let e=t.filter(e=>l.has(e.word));ym(e.map(e=>({word:e.word,result:cm(e)})),i,l),o=new Set(e.map(e=>e.word))}}catch(e){if(r.aborted||(ee(e),r.aborted))break;console.warn(`[Polyglot] reanalysis batch failed — retrying word by word`,e)}let d=a.filter(e=>o.has(e.word));d.length&&u(d[d.length-1].word,d.length);for(let e of a.filter(e=>!o.has(e.word))){if(r.aborted)break;await _(e,n),u(e.word)}}}finally{am===n&&(am=null),t.onDone?.(c,s,r.aborted,p,l)}}var xm=new Set;function Sm(e,t,n){let r=()=>typeof e==`function`?e():e,i={text:t,ratio:0};function a(){let e=function(){let e=r();return e?(e.querySelector(`.pg-run-progress`)||(N(e,M`
                <div class="pg-run-progress">
                    <span class="pg-run-text" aria-live="polite"></span>
                    <button class="pg-run-stop">${S(`ann.stop`)}</button>
                </div>
                <div class="pg-run-track"><div class="pg-run-fill"></div></div>`),e.querySelector(`.pg-run-stop`)?.addEventListener(`click`,n)),e.hidden=!1,e):null}(),t=e?.querySelector(`.pg-run-text`),a=e?.querySelector(`.pg-run-fill`);t&&(t.textContent=i.text),a&&(a.style.width=`${Math.round(i.ratio*100)}%`)}return a(),xm.add(a),{update(e,t,n){i={text:e,ratio:n?t/n:0},a()},close(){xm.delete(a);let e=r();e&&(e.hidden=!0,N(e,M``))}}}var Cm=e=>H().filter(t=>e?e.has(t.word):t.level!==`grammar`&&t.level!==`sentence`);async function wm({bar:e,words:t,confirm:n,onBusy:r,onDone:i}){if(am!==null){om();return}let a=Cm(t&&new Set(t)).map(e=>e.word),o=a.length;if(!o){y(S(`wb.reanalyseNone`),`warn`);return}if(n&&!await b(S(`wb.reanalyseConfirm`,{n:o}),{yes:S(`wb.reanalyseStart`),no:S(`confirmNo`)}))return;let s=Sm(e,S(`wb.reanalyseProgress`,{done:0,total:o}),om);r?.(!0),await bm({ai:_e,getLang:T,getNativeLang:w},{words:a,onProgress(e,t,n){s.update(S(`wb.reanalyseProgress`,{done:e,total:t,word:n}),e,t)},onDone(e,t,n,a,o){s.close(),r?.(!1),a?y(S(`wb.reanalyseFailed`,{done:e,total:t,msg:a}),`err`,6e3):n?y(S(`wb.reanalyseStopped`,{done:e,total:t}),`warn`,3e3):o?y(S(`wb.reanalyseSome`,{n:e-o,failed:o}),`warn`,6e3):y(S(`wb.reanalyseDone`,{n:e}),`ok`,3e3),i?.()}})}var Tm=[[[`spanish`,`español`],`es-ES`],[[`italian`,`italiano`],`it-IT`],[[`french`,`français`],`fr-FR`],[[`german`,`deutsch`],`de-DE`],[[`japanese`,`日本語`],`ja-JP`],[[`chinese`,`中文`],`zh-CN`],[[`korean`,`한국어`],`ko-KR`],[[`portuguese`],`pt-PT`]];function Em(e){let t=e.toLowerCase();return t.includes(`english`)?`en-US`:Tm.find(([e])=>e.some(e=>t.includes(e)))?.[1]??null}var eh=e=>Em(e)??`en-US`,th=[`synthesize`,`read`,`stop`,`state`,`on`];function nh(){let e=window.Timbre;return _.stVoice&&e&&th.every(t=>typeof e[t]==`function`)?e:null}function rh(){return xt.timbre?.enabled===!1?null:nh()}function ih(){let e=rh();if(!e)throw Error(S(`timbre.off`));return e}var ah=e=>Error(e===`no-voice`?S(`timbre.noVoice`):e),oh=()=>rh()!==null,sh=()=>v().name2??``;async function ch(e,t,n){let r=ih(),i=new Promise((e,t)=>{n.addEventListener(`abort`,()=>t(n.reason),{once:!0})});try{let n=await Promise.race([r.synthesize({text:e,...t&&{speaker:t}}),i]);return new Uint8Array(await n.arrayBuffer())}catch(e){throw n.aborted?e:ah(e.message)}}var lh=null;async function uh(e){let t=ih(),n=lh=()=>void t.stop(),r=!1,i=t.on(`line`,t=>{r||=t.messageId===e});try{await t.read(e)}finally{i(),lh===n&&(lh=null)}if(!r)throw ah(t.state().error??`nothing-to-read`)}var dh=[`host`,`timbre`,`elevenlabs`,`google`,`openai`,`fish`],fh=e=>e===`host`||e===`timbre`,ph=6e4,mh={elevenlabsModel:`eleven_multilingual_v2`,openaiModel:`gpt-4o-mini-tts`,openaiVoice:`alloy`,fishModel:`s2-pro`},hh=[`0.75`,`0.9`,`1`];function gh(e){let t=e.voice_provider??`browser`,n=Number(hh.includes(e.voice_speed??``)?e.voice_speed:`0.9`),r=(r,i,a,o)=>({provider:t,key:(r??``).trim(),voice:(i??``).trim(),model:(a??``).trim(),baseUrl:(o??``).trim(),speed:n,proxy:!!e.voice_proxy});switch(t){case`elevenlabs`:return r(e.voice_el_key,e.voice_el_voice,e.voice_el_model);case`google`:return r(e.voice_gg_key,e.voice_gg_voice);case`openai`:return r(e.voice_oa_key,e.voice_oa_voice,e.voice_oa_model,e.voice_oa_url?.trim().replace(/\/+$/,``));case`fish`:return r(e.voice_fish_key,e.voice_fish_voice,e.voice_fish_model);case`host`:return r(``,e.voice_host_voice);case`timbre`:return r(``,sh());default:return r(``,e.voice_st_voice)}}function _h(e){return!dh.includes(e.provider)||fh(e.provider)?``:e.provider===`openai`?!e.baseUrl||/^https?:\/\/api\.openai\.com(\/|$)/i.test(e.baseUrl)?`url`:``:e.key?e.provider===`elevenlabs`&&!e.voice?`voice`:``:`key`}var vh=(e,t,n)=>Math.min(n,Math.max(t,e)),yh=e=>{let t=e.split(`-`)[0].toLowerCase();return t===`cmn`||t===`yue`?`zh`:t},bh=e=>/^[a-z]{2,3}-[A-Z]{2}/.exec(e)?.[0];function xh(e,t,n){let r=e=>JSON.stringify(e);switch(e.provider){case`elevenlabs`:return{url:`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(e.voice)}?output_format=mp3_44100_128`,headers:{"xi-api-key":e.key,"Content-Type":`application/json`,Accept:`audio/mpeg`},body:r({text:t,model_id:e.model||mh.elevenlabsModel,voice_settings:{stability:.5,similarity_boost:.75,speed:vh(e.speed,.7,1.2)}}),json:!1};case`google`:{let i=e.voice&&(!n||yh(bh(e.voice)??``)===yh(n))?e.voice:``;return{url:`https://texttospeech.googleapis.com/v1/text:synthesize`,headers:{"X-Goog-Api-Key":e.key,"Content-Type":`application/json`},body:r({input:{text:t},voice:{languageCode:i&&bh(i)||n||`en-US`,...i&&{name:i}},audioConfig:{audioEncoding:`MP3`,speakingRate:vh(e.speed,.25,4)}}),json:!0}}case`openai`:return{url:`${e.baseUrl}/audio/speech`,headers:{"Content-Type":`application/json`,...e.key&&{Authorization:`Bearer ${e.key}`}},body:r({model:e.model||mh.openaiModel,input:t,voice:e.voice||mh.openaiVoice,speed:vh(e.speed,.25,4),response_format:`mp3`}),json:!1};case`fish`:return{url:`https://api.fish.audio/v1/tts`,headers:{Authorization:`Bearer ${e.key}`,"Content-Type":`application/json`,model:e.model||mh.fishModel},body:r({text:t,...e.voice&&{reference_id:e.voice},format:`mp3`,mp3_bitrate:128,prosody:{speed:vh(e.speed,.5,2),volume:0}}),json:!1};default:throw Error(`not a direct voice service: ${e.provider}`)}}var Sh=class extends Error{network;constructor(e,t=!1){super(e),this.network=t}};async function Ch(e){let t=await e.text().catch(()=>``);try{let e=JSON.parse(t),n=e=>typeof e==`string`?e:e?.message;return(n(e.error)??n(e.detail)??e.message??t).slice(0,200)}catch{return t.slice(0,200)}}var wh=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0));async function Th(e,t,n,r){let i,a=()=>new Sh(S(`voice.noAnswer`,{s:ph/1e3})),o=se(n.signal,ph);try{i=await fetch(e.proxy?`/proxy/${t}`:t,{...n,signal:o,headers:e.proxy?{...r,...n.headers}:n.headers})}catch(e){throw n.signal?.aborted?e:o.aborted?a():new Sh(String(e.message??e),!0)}if(!i.ok)throw new Sh(`${i.status} ${await Ch(i)}`.trim());try{return new Response(await i.arrayBuffer(),{headers:i.headers})}catch(e){throw n.signal?.aborted?e:o.aborted?a():new Sh(S(`voice.cutOff`))}}var Eh=/json|html|text\//i,eg=(e,t,n)=>[...n].every((n,r)=>e[t+r]===n.charCodeAt(0));function tg(e){return eg(e,0,`ID3`)?`mp3`:eg(e,0,`RIFF`)&&eg(e,8,`WAVE`)?`wav`:eg(e,0,`OggS`)?eg(e,28,`OpusHead`)?`opus`:`ogg`:eg(e,0,`fLaC`)?`flac`:eg(e,4,`ftyp`)?`m4a`:e[0]===26&&e[1]===69&&e[2]===223&&e[3]===163?`webm`:e[0]===255&&(e[1]&224)==224?e[1]&6?`mp3`:`aac`:null}function ng(e,t,n){if(e.provider===`timbre`)return ch(t,e.voice,n);if(!_.ai)throw new Sh(`no voice service here`);return _.ai.speak(t,e.voice,n)}async function rg(e,t,n,r={},i){if(fh(e.provider)){let n=await ng(e,t,se(i,ph));if(!tg(n))throw new Sh(S(`voice.notSound`));return n}let a=xh(e,t,n),o=await Th(e,a.url,{method:`POST`,headers:a.headers,body:a.body,signal:i},r);if(a.json){let e=await o.json().catch(()=>null);if(!e?.audioContent)throw new Sh(S(`voice.noAudio`));return wh(e.audioContent)}let s=o.headers.get(`content-type`)??``;if(Eh.test(s))throw new Sh(`${S(`voice.notSound`)} (${s.split(`;`)[0]}): ${(await Ch(o)).slice(0,120)}`);let c=new Uint8Array(await o.arrayBuffer());if(!c.length)throw new Sh(S(`voice.empty`));if(!/^audio\//i.test(s)&&!tg(c))throw new Sh(`${S(`voice.notSound`)}: ${new TextDecoder().decode(c.slice(0,120))}`);return c}async function ig(e,t,n={}){if(e.provider===`host`)return _.ai?.voices()??[];let r=async(t,r)=>(await Th(e,t,{headers:r},n)).json();return e.provider===`elevenlabs`?((await r(`https://api.elevenlabs.io/v1/voices`,{"xi-api-key":e.key})).voices??[]).map(e=>({id:e.voice_id,label:e.name})):e.provider===`google`?((await r(`https://texttospeech.googleapis.com/v1/voices${t?`?languageCode=${encodeURIComponent(t)}`:``}`,{"X-Goog-Api-Key":e.key})).voices??[]).filter(e=>!t||!e.languageCodes||e.languageCodes.some(e=>yh(e)===yh(t))).map(e=>({id:e.name,label:`${e.name}${e.ssmlGender?` (${e.ssmlGender.toLowerCase()})`:``}`})):[]}function ag(){let e=gh(x());return dh.includes(e.provider)?_h(e)||(R()===`file`?``:`storage`):`service`}var og=()=>![`service`,`storage`].includes(ag()),sg=new Map,cg=60,lg=new Map;async function ug(e,t,{signal:n,fresh:r=!1,cache:a=!0,voice:o}={}){let s={...gh(x()),...o&&{voice:o}},c=Em(t)??``,l=function(e,t,n){return[e.provider,e.voice,e.model,e.baseUrl,e.speed,n,t].join(``)}(s,`${t}${e}`,c),u=r?void 0:sg.get(l);if(u)return u;let d=!n&&!r,f=d?lg.get(l):void 0;if(f)return f;let p=rg(s,e,c,i(),n);d&&lg.set(l,p);try{let e=await p;return a&&(sg.delete(l),sg.set(l,e),sg.size>cg&&sg.delete(sg.keys().next().value)),e}finally{lg.get(l)===p&&lg.delete(l)}}var dg=e=>xa(B().find(t=>t.word===e.word),e);async function fg(e){let t=oi(e,`voice.${tg(e)??`mp3`}`);return(await ui([t])).has(t)?t:(yi([t]),await et(t,e)===`ok`?t:null)}function pg(e,t,n=!1){hi([t]);let r=B(),i=r.findIndex(t=>t.word===e.word);return i<0||!xa(r[i],e)?!1:(r[i]=ga(r[i],e.field,t,!0),V(r,n),!0)}async function mg(e,t){if(R()!==`file`||!dg(e))return`skipped`;let n=await fg(t);return n?pg(e,n)?`stored`:`skipped`:`failed`}async function hg(e){return mg(e,await ug(e.text,e.lang,{fresh:!0,cache:!1}))}var gg=3,_g=null,vg=()=>_g!==null,yg=()=>_g?.abort();async function bg(e,t,n){if(_g)throw Error(`a sound run is already active`);let r=_g=new AbortController,i={made:0,failed:0,stopped:!1,gaveUp:!1},a=0,o=!1,s=(e,t=!1)=>{i.failed++,i.error=e,o=t||++a>=gg};try{for(let[c,l]of e.entries()){if(n(c,e.length),r.signal.aborted)break;if(o){i.gaveUp=!0;break}if(R()!==`file`){s(`storage`,!0),i.gaveUp=!0;break}if(dg(l))try{let e=await fg(await ug(l.text,l.lang,{signal:r.signal,fresh:t,cache:!1}));if(!e){s(`upload`);continue}pg(l,e,!0)&&i.made++,a=0}catch(e){if(r.signal.aborted)break;s(e.message,e instanceof Sh&&e.network)}}}finally{i.stopped=r.signal.aborted,_g=null,i.made&&V(B())}return i}var xg={service:`snd.needService`,key:`snd.needKey`,voice:`snd.needVoice`,url:`snd.needUrl`,storage:`snd.needStorage`};function Sg(){let e=ag();return e&&y(S(xg[e]),`warn`,4e3),!e}async function Cg(e,t){let n=t.length-e.length;if(!e.length&&!n)return y(S(`snd.none`),`info`,3e3),null;let r=wa(e),i=[e.length?S(`snd.askMissing`,{words:r.audio,examples:r.example_audio,chars:Ca(e).toLocaleString()}):S(`snd.allHave`),n>0?S(`snd.askRemake`,{n}):``,S(`snd.cost`)].filter(Boolean).join(`

`),a=[{value:`no`,label:S(`confirmNo`)}];n>0&&a.push({value:`remake`,label:S(`snd.remakeAll`),primary:!e.length}),e.length&&a.push({value:`missing`,label:S(`snd.makeMissing`),primary:!0});let o=await St(i,a);return o===`no`?null:o}var wg={upload:()=>S(`snd.uploadFailed`),storage:()=>S(`snd.needStorage`)};function Tg(e,t){let n=e.error&&(wg[e.error]?.()??e.error);e.gaveUp?y(S(`snd.failed`,{done:e.made,total:t,msg:n??``}),`err`,6e3):e.stopped?y(S(`snd.stopped`,{done:e.made,total:t}),`warn`,3e3):e.failed?y(S(`snd.doneSome`,{n:e.made,failed:e.failed,msg:n??``}),`warn`,6e3):y(S(`snd.done`,{n:e.made}),`ok`,3e3)}var Eg=(e,t)=>Sa(B().filter(t=>e.has(t.word)),t,T());async function e_({bar:e,words:t,onDone:n}){if(vg()){y(S(`snd.running`),`info`,3e3);return}if(!Sg())return;let r=new Set(t),i=await Cg(Eg(r,`missing`),Eg(r,`remake`));if(!i||vg())return;let a=Eg(r,i),o=Sm(e,S(`snd.progress`,{done:0,total:a.length}),yg);try{Tg(await bg(a,i===`remake`,(e,t)=>o.update(S(`snd.progress`,{done:e,total:t}),e,t)),a.length)}finally{o.close(),n?.()}}var U=[.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542],t_=36500,n_=.001,r_=864e5,i_=4,a_=e=>Math.round(e*1e8)/1e8,o_=(e,t,n)=>Math.min(Math.max(e,t),n),s_=-U[20],c_=a_(Math.exp(Math.log(.9)/s_)-1),l_=a_((.9**(1/s_)-1)/c_),u_=(e,t)=>a_((1+c_*e/t)**+s_),d_=e=>Math.max(U[e-1],.1),f_=e=>a_(U[4]-Math.exp((e-1)*U[5])+1);function p_(e,t,n,r){let i=r===2?U[15]:1,a=r===4?U[16]:1;return a_(o_(t*(1+Math.exp(U[8])*(11-e)*t**+-U[9]*(Math.exp((1-n)*U[10])-1)*i*a),n_,t_))}function m_(e,t,n){return a_(o_(U[11]*e**+-U[12]*((t+1)**+U[13]-1)*Math.exp((1-n)*U[14]),n_,t_))}function h_(e,t,n){if(!e)return{difficulty:o_(f_(n),1,10),stability:d_(n)};let r=u_(t,e.stability),i=n===1?o_(a_(e.stability),n_,m_(e.difficulty,e.stability,r)):p_(e.difficulty,e.stability,r,n);return{difficulty:function(e,t){let n=e+a_(-U[6]*(t-3)*(10-e)/9);return o_(a_(U[7]*f_(4)+(1-U[7])*n),1,10)}(e.difficulty,n),stability:i}}function g_(e,t){let n=1;for(let[t,r,i]of[[2.5,7,.15],[7,20,.1],[20,1/0,.05]])n+=i*Math.max(Math.min(e,r)-t,0);e=Math.min(e,t_);let r=Math.max(2,Math.round(e-n)),i=Math.min(Math.round(e+n),t_);return e>t&&(r=Math.max(r,t+1)),{min:Math.min(r,i),max:i}}function __(e,t,n){let r=Math.min(Math.max(1,Math.round(e*l_)),t_);if(n===null||r<2.5)return r;let{min:i,max:a}=g_(r,t);return Math.floor(n*(a-i+1)+i)}function v_(e,t,n){let r=e?t:0,i=[1,2,3,4].map(t=>h_(e,r,t)),[a,o,s,c]=i.map(e=>__(e.stability,r,n)),l=Math.min(a,o),u=Math.max(o,l+1),d=Math.max(s,u+1);return[l,u,d,Math.max(c,d+1)].map((e,t)=>({memory:i[t],days:e}))}function y_(e){let t=new Date(e);return t.getHours()<i_&&t.setDate(t.getDate()-1),Math.round(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/r_)}var b_=e=>new Date(e*r_).toISOString().slice(0,10),x_=e=>typeof e==`number`&&Number.isFinite(e);function S_(e,t){let n=Math.max(t,n_)*c_/(.9**(1/s_)-1),r=11-(e-1)/(Math.exp(U[8])*n**+-U[9]*Math.expm1(.1*U[10]));return{stability:o_(n,n_,t_),difficulty:o_(r,1,10)}}function C_(e){return x_(e.srs_stability)&&x_(e.srs_difficulty)?{stability:o_(e.srs_stability,n_,t_),difficulty:o_(e.srs_difficulty,1,10)}:x_(e.srs_reviewed_at)?S_(x_(e.srs_ease)?e.srs_ease:2.5,x_(e.srs_interval)?e.srs_interval:1):null}var w_=e=>C_(e)===null,W=e=>e.level!==`grammar`&&e.level!==`sentence`,T_=e=>e.known===!0||(C_(e)?.stability??0)>=21,E_=e=>w_(e)&&e.known!==!0,e1=e=>T_(e)?`known`:w_(e)?`new`:`learning`,t1=e=>(e.srs_lapses??0)>=4&&!T_(e),n1=(e,t)=>x_(e)?Math.max(0,y_(t)-y_(e)):0,r1=(e,t)=>v_(C_(e),n1(e.srs_reviewed_at,t),fn(`${e.word}|${e.srs_reviewed_at??0}`)/2**32),i1=(e,t=Date.now())=>r1(e,t).map(e=>e.days);function a1(e,t,n=Date.now()){let r=w_(e),i=r1(e,n)[t];return t===0&&!r&&n1(e.srs_reviewed_at,n)>0&&(e.srs_lapses=(e.srs_lapses??0)+1),e.srs_stability=i.memory.stability,e.srs_difficulty=i.memory.difficulty,e.srs_due=function(e){let t=new Date(e*r_);return new Date(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate(),i_).getTime()}(y_(n)+i.days),e.srs_reviewed_at=n,delete e.srs_interval,delete e.srs_ease,delete e.srs_streak,{requeue:t===0,wasNew:r}}var o1=e=>!w_(e)&&e.known!==!0,s1=(e,t)=>o1(e)&&(e.srs_due??0)<=t,c1=(e,t=Date.now())=>e.filter(e=>s1(e,t)).length;function l1(e,t,n=Date.now()){let r=e.filter(e=>s1(e,n)).sort((e,t)=>(e.srs_due??0)-(t.srs_due??0)),i=e.filter(E_).sort((e,t)=>(e.dateAdded??``).localeCompare(t.dateAdded??``));return[...r,...i.slice(0,Math.max(0,t))]}function u1(e,t,n=Date.now()){let r=y_(n),i=Array(t).fill(0);for(let n of e){if(!o1(n))continue;let e=y_(n.srs_due??0)-r;e>=1&&e<=t&&i[e-1]++}return i}function d1(e,t=Date.now()){let n=u1(e,7,t);return{tomorrow:n[0],week:n.reduce((e,t)=>e+t,0)}}var f1=()=>({level:`all`,setId:`all`,pos:``,query:``,missed:!1,noSound:!1,status:`all`}),p1=(e,t,n)=>n&&t.status!==`known`&&!t.query.trim()&&W(e)&&e1(e)===`known`;function m1(e,t,n=!1){let r=t.query.trim().toLowerCase();return e.filter(e=>!p1(e,t,n)&&function(e,t){return t===`all`?!0:t===`grammar`?!e.level||e.level===`grammar`:e.level===t}(e,t.level)&&(!t.pos||e.pos===t.pos)&&(!t.missed||t1(e))&&(!t.noSound||va(e))&&(t.status===`all`||W(e)&&e1(e)===t.status)&&(t.setId===`all`||(e.setIds??[]).includes(t.setId))&&(!r||function(e,t){let n=e=>!!e&&e.toLowerCase().includes(t);return n(e.word)||n(e.base_form)||n(e.meaning)||n(e.notes)||(e.collocations??[]).some(n)}(e,r))).reverse()}function h1(e,t){let n=t.trim();if(!n||!e)return null;let r=new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),`iu`).exec(e);return r?[e.slice(0,r.index),r[0],e.slice(r.index+r[0].length)]:null}var g1=.85,_1=12,v1=[[`ja`,8],[`zh`,8],[`ko`,10]],y1=15;function b1(e,t=g1){let n=v1.find(([t])=>e.startsWith(t))?.[1]??y1;return Math.floor(n*t*_1)}var x1=[(e,t)=>typeof Intl.Segmenter==`function`?[...new Intl.Segmenter(t,{granularity:`sentence`}).segment(e)].map(e=>e.segment):e.split(/(?<=[.!?。！？…]\s*)/),e=>e.split(/(?<=[,;:，、；：])/),e=>e.split(/(?<=\s)/)];function S1(e,t,n,r=0){if(e.length<=n)return[e];let i=x1[r];return i?i(e,t).flatMap(e=>S1(e,t,n,r+1)):Array.from({length:Math.ceil(e.length/n)},(t,r)=>e.slice(r*n,(r+1)*n))}function C1(e,t,n=b1(t)){let r=[];for(let i of S1(e.trim(),t,n)){let e=r.length-1;e>=0&&r[e].length+i.length<=n?r[e]+=i:r.push(i)}return r.map(e=>e.trim()).filter(Boolean)}var w1=[],T1=null,E1=null,e0=e=>{e.startsWith(`blob:`)&&URL.revokeObjectURL(e)},t0=e=>1e4+e.length*250;function n0(){E1?.();let e=()=>{},t=new Promise(t=>{e=()=>{E1===e&&(E1=null),t()}});return E1=e,{done:e,ended:t}}function r0(e,t){return new Promise(n=>{let r=n0(),i=!1;r.ended.then(()=>{i||n()});let a=T1=new Audio(e);a.onended=()=>{e0(e),r.done()},a.play().catch(async o=>{e0(e);try{T1===a&&(T1=null,i=!0,await t(o))}finally{r.done(),n()}})})}function i0(e,t,n=``){if(!(`speechSynthesis`in window))return y(S(`tts.noSupport`),`err`,2500),Promise.resolve();window.speechSynthesis.cancel();let r=n0(),i=n?window.speechSynthesis.getVoices?.().find(e=>e.name===n):void 0,a=C1(e,t).map(e=>Object.assign(new SpeechSynthesisUtterance(e),{lang:i?.lang??t,rate:g1},i&&{voice:i}));if(w1=a,!a.length)return r.done(),r.ended;let o=a[a.length-1];o.onend=o.onerror=()=>{w1===a&&(w1=[]),r.done()};let s=setTimeout(r.done,t0(e));return a.forEach(e=>window.speechSynthesis.speak(e)),r.ended.finally(()=>clearTimeout(s))}function a0(e){if(!(`speechSynthesis`in window))return[];let t=e.slice(0,2).toLowerCase();return(window.speechSynthesis.getVoices?.()??[]).filter(e=>e.lang.toLowerCase().startsWith(t)).map(e=>e.name)}var o0=e=>{let t=x().voice_cast?.[e];return t&&typeof t==`object`?t:{}};function s0(e,t){if(!t)return``;if(e===`timbre`)return t;let n=o0(e)[t];return typeof n==`string`?n.trim():``}var c0=e=>Object.keys(o0(e));function l0(){let e=v();return e.groupId?(e.groups?.find(t=>t.id===e.groupId)?.members??[]).map(t=>e.characters?.find(e=>e.avatar===t)?.name).filter(e=>!!e):e.name2?[e.name2]:[]}var u0=`disabled`;function d0(){let e=xt.tts,t=typeof e?.currentProvider==`string`?e.currentProvider:``,n=e?.[t]?.voiceMap,r=typeof n==`string`?n.split(`,`).map(e=>e.split(`:`).map(e=>e.trim())):n&&typeof n==`object`?Object.entries(n):[];return new Set(r.filter(([e,t])=>e&&typeof t==`string`&&t&&t!==u0).map(([e])=>e))}function f0(e,t){return e&&d0().has(e)?e:t}var p0=0,m0=-1;function h0(e){let t=e instanceof Sh&&e.network&&!x().voice_proxy;y(S(t?_.stVoice?`tts.blocked`:`tts.blockedDirect`:`tts.failed`,{msg:e.message}),`err`,6e3)}function g0(e,t){let n=_t.commands?.speak;if(!n||xt.tts?.enabled!==!0)return!1;try{let r=e.map(e=>`"${e.replace(/["“”]/g,``)}"`).join(` `);return Promise.resolve(n.callback(t?{voice:t}:{},r)).catch(()=>{}),!0}catch{return!1}}var _0={key:`tts.needKey`,voice:`tts.needVoice`,url:`tts.needUrl`};async function v0(e,t,n,r,i){let a=eh(t),o=gh(x()),s=s0(o.provider,i);if(o.provider===`st`){if(g0([e],f0(i,o.voice)))return;m0!==r&&y(S(oh()?`tts.stOffTimbre`:`tts.stOff`),`warn`,5e3),m0=r}if(!dh.includes(o.provider))return i0(e,a,o.provider===`browser`?s:``);let c=_h(s?{...o,voice:s}:o),l;if(c)return y(S(_0[c]),`warn`,3500),i0(e,a);try{l=await ug(e,t,{voice:s})}catch(t){return p0===r?(h0(t),i0(e,a)):void 0}if(n&&x().voice_save!==!1&&mg(n,l),p0===r)return r0(URL.createObjectURL(new Blob([l],{type:`audio/mpeg`})),()=>{if(p0===r)return i0(e,a)})}function y0(e,t,n){let r=n&&B().find(e=>e.word===n.word),i=r&&n?ba(r,n.field,t):null;return i&&i.text===e.trim()?i:null}function b0(e,t,{audio:n,keep:r,speaker:i},a){let o=y0(e,t,r),s=o?.lang??t,c=o?o.current:n;return c?r0(at(c),async()=>{let t=!!o&&await li(c);p0===a&&await v0(e,s,t?o:null,a,i)}):v0(e,s,o,a,i)}async function x0(e,t,{audio:n,keep:r,speaker:i}={}){let a=y0(e,t,r),o=a?a.current:n;if(o)try{let e=await fetch(at(o));if(e.ok)return await e.blob()}catch{}let s=gh(x());if(!dh.includes(s.provider))return null;let c=s0(s.provider,i);if(_h(c?{...s,voice:c}:s))return null;try{return new Blob([await ug(e,a?.lang??t,{voice:c})],{type:`audio/mpeg`})}catch{return null}}function S0(){return lh?.(),lh=null,T1&&(T1.pause(),e0(T1.src)),T1=null,`speechSynthesis`in window&&window.speechSynthesis.cancel(),E1?.(),E1=null,++p0}function C0(e,t,n={}){return b0(e,t,n,S0())}function w0(){S0()}function T0(e){return w0(),r0(URL.createObjectURL(e),e=>y(S(`tts.failed`,{msg:e.message}),`err`,4e3))}async function E0(e,t,n,r){try{for(let i=0;i<e.length&&p0===t;i++)n(i),await r(e[i],e[i+1])}finally{n(-1)}}async function ev(e,t,n=()=>{}){let r=S0(),i=gh(x());i.provider===`st`&&e.length&&g0(e.map(e=>e.text),f0(e[0].speaker,i.voice))||await E0(e,r,n,(e,n)=>{let a=b0(e.text,t,{speaker:e.speaker},r);if(n&&dh.includes(i.provider)){let e=s0(i.provider,n.speaker);_h(e?{...i,voice:e}:i)||ug(n.text,t,{voice:e}).catch(()=>{})}return a})}async function tv(e,t,n,r){if(x().voice_provider!==`timbre`)return ev(t,n,r);let i=S0();try{await uh(e)}catch(e){if(p0!==i)return;h0(e),await E0(t,i,r,e=>i0(e.text,eh(n)))}}var nv=e=>ig(gh(x()),Em(e)??``,i()),rv={it:`Ciao! Come stai oggi?`,es:`Hola, ¿qué tal estás hoy?`,fr:`Bonjour, comment ça va aujourd’hui ?`,de:`Hallo, wie geht es dir heute?`,ja:`こんにちは、今日は元気ですか？`,zh:`你好，今天过得怎么样？`,ko:`안녕하세요, 오늘 기분이 어때요?`,pt:`Olá, como você está hoje?`,en:`Hello, how are you today?`},iv=({saved:e,label:t,cls:n=``,action:r})=>M`
    <button class="pg-speak-btn ${n} ${e&&`pg-speak-saved`}" ${r&&M`data-action="${r}"`}
            title="${e?S(`snd.listenSaved`):t}" aria-label="${e?`${t} (${S(`snd.listenSaved`)})`:t}">🔊</button>`,av=`pg-line-play`,ov=`pg-playing`,sv=null,cv=e=>!!e&&e===sv;function lv(e){sv?.classList.remove(ov,`fa-stop`),sv?.classList.add(`fa-play`),sv=e,e?.classList.remove(`fa-play`),e?.classList.add(ov,`fa-stop`)}function uv(e,t){e.classList.contains(ov)?w0():(lv(e),t().finally(()=>{sv===e&&lv(null)}))}function dv(e,t){let n=document.createElement(`span`);return n.className=`${av} fa-solid fa-play`,n.setAttribute(`role`,`button`),n.tabIndex=0,n.title=e,n.setAttribute(`aria-label`,e),n.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),t(n)}),n.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n.click())}),n}var fv=(e,t,n)=>M`
    <span class="${av} fa-solid fa-play" role="button" tabindex="0" data-action="${n}" title="${t}" aria-label="${e}"></span>`;function pv(e){for(let t of[e.reading,e.ipa]){let e=t?.trim();if(e&&_n(e))return e}}function mv(e){if(ae(T())&&x().furigana_enabled!==!1)return pv(e)}function hv(e,t){let n=t?bn(e,t,{strict:!0}):[];if(!n.length)return M`${e}`;let r=[],i=0;for(let[t,a,o]of n)r.push(M`${e.slice(i,t)}<ruby class="pg-ruby">${e.slice(t,a)}<rt>${o}</rt></ruby>`),i=a;return M`${r}${e.slice(i)}`}var gv=150;function _v(e){return!e.hidden}function vv({editor:e,preview:t,onClosed:n}){e.hidden=!0,e.replaceChildren(),t&&(t.hidden=!t.textContent),n?.()}function yv(e,t){let{editor:n,preview:r,button:i}=e,a=B().find(e=>e.word===t)?.notes??``;r&&(r.hidden=!0),n.hidden=!1,N(n,M`
        <textarea class="pg-wb-note-textarea" placeholder="${S(`wb.notePh`)}" rows="3">${a}</textarea>
        <div class="pg-wb-note-actions">
            <span class="pg-wb-note-hint">${S(`wb.noteHint`)}</span>
            <button class="pg-wb-note-cancel pg-wb-row-btn">${S(`wb.noteCancel`)}</button>
            <button class="pg-wb-note-save pg-wb-row-btn pg-wb-note-save-btn">${S(`wb.noteSave`)}</button>
        </div>`);let o=n.querySelector(`textarea`);if(!o)return;o.focus(),o.setSelectionRange(o.value.length,o.value.length);let s=!1,c=()=>{if(s)return;s=!0;let n=o.value.trim(),a=B(),c=a.find(e=>e.word===t);c&&(c.notes=n||void 0,V(a)),r&&(r.textContent=n),i?.classList.toggle(`pg-wb-note-btn-has`,!!n),vv(e),e.onSaved?.(n)},l=()=>{s||(s=!0,vv(e))};n.querySelector(`.pg-wb-note-save`)?.addEventListener(`click`,e=>{e.stopPropagation(),c()}),n.querySelector(`.pg-wb-note-cancel`)?.addEventListener(`mousedown`,e=>e.preventDefault()),n.querySelector(`.pg-wb-note-cancel`)?.addEventListener(`click`,e=>{e.stopPropagation(),l()}),o.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),l()),e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),c())}),o.addEventListener(`blur`,()=>setTimeout(c,gv))}function bv(e,t){_v(e.editor)?vv(e):yv(e,t)}var xv=8,Sv=null,Cv=!1;function wv(){Sv?.el.remove(),Sv=null}function Tv(e,t,n){if(Sv?.anchor===e){wv();return}wv();let r=Object.assign(document.createElement(`div`),{className:`pg-wb-popover`});N(r,M`
        <div class="pg-wb-popover-word">${t}</div>
        <div class="pg-wb-popover-meaning">${n}</div>`),document.body.appendChild(r),Sv={el:r,anchor:e};let i=e.getBoundingClientRect(),a=r.offsetWidth||200,o=r.offsetHeight||60,s=Math.min(i.left,innerWidth-a-xv),c=i.bottom+4;c+o>innerHeight-xv&&(c=i.top-o-4),s=Math.max(4,s),c=Math.max(4,c),r.style.left=`${s}px`,r.style.top=`${c}px`,requestAnimationFrame(()=>r.classList.add(`pg-wb-popover-visible`)),Cv||(Cv=!0,document.addEventListener(`click`,e=>{Sv&&!Sv.el.contains(e.target)&&e.target!==Sv.anchor&&wv()}))}var Ev={audio:`snd.word`,example_audio:`snd.example`},ey=(e,t,n,r=!1)=>M`
    <button type="button" class="pg-wb-row-btn ${r&&`pg-wb-row-btn-danger`}" data-sound="${e}"
            aria-label="${S(t)} — ${S(Ev[n])}">${S(t)}</button>`;function ty(e,t,n){let r=fa(e,t),i=pa(e,t),a=r?i?ma(e,t)?`snd.madeTag`:`snd.recording`:`snd.empty`:`snd.noExample`;return M`
        <div class="pg-wb-sound-row" data-field="${t}">
            <span class="pg-wb-sound-name">${S(Ev[t])}</span>
            <span class="pg-wb-sound-state">${S(a)}</span>
            ${i&&ey(`play`,`snd.play`,t)}
            ${r&&n&&ey(`make`,i?`snd.remake`:`snd.makeOne`,t)}
            ${i&&ey(`remove`,`snd.remove`,t,!0)}
        </div>`}function ny(e){let t=og();return!t&&!da.some(t=>pa(e,t))?M``:M`
        <div class="pg-wb-sounds">
            <span class="pg-wb-sounds-title">${S(`snd.section`)}</span>
            ${da.map(n=>ty(e,n,t))}
        </div>`}var ry=e=>B().find(t=>t.word===e),iy=(e,t,n,r)=>!pa(e,t)||ma(e,t)?Promise.resolve(!0):b(S(n),{yes:S(r),no:S(`confirmNo`)});async function ay(e,t){if(!Sg())return!1;let n=ry(e);if(!n||!await iy(n,t,`snd.replaceRecording`,`snd.remake`))return!1;let r=ba(ry(e)??n,t,T());if(!r)return!1;try{return await hg(r)===`stored`?(y(S(`snd.remade`),`ok`,2500),C0(r.text,r.lang,{audio:ry(e)?.[t]}),!0):(y(S(`snd.notKept`),`err`,4e3),!1)}catch(e){return h0(e),!1}}async function oy(e,t){let n=ry(e);return!n||!await iy(n,t,`snd.removeRecording`,`snd.remove`)?!1:Ef(e,t,null)}function sy(e,t){e.addEventListener(`click`,async n=>{let r=n.target.closest(`button[data-sound]`),i=r?.closest(`.pg-wb-sound-row`)?.dataset.field,a=ry(t);if(!r||r.disabled||!i||!a)return;if(r.dataset.sound===`play`){C0(fa(a,i),T(),{audio:a[i]});return}r.disabled=!0;let o=r.dataset.sound===`make`?await ay(t,i):await oy(t,i);r.disabled=!1;let s=e.querySelector(`.pg-wb-sounds`),c=ry(t);o&&s&&c&&(s.outerHTML=ny(c).value)})}var cy=[...pe,`idiom`,`grammar`,`sentence`];function ly(e,t,n){let r=B().find(e=>e.word===t);if(!r)return;let i=ae(T()),a=(e,t,n,r=!1)=>M`
        <label class="pg-wb-edit-field ${r&&`pg-wb-edit-wide`}">
            <span>${t}</span>
            <input type="text" class="pg-soft-input" name="${e}" value="${n??``}" autocomplete="off" spellcheck="false">
        </label>`;e.classList.add(`pg-wb-editing`),N(e,M`
        <form class="pg-wb-edit">
            ${a(`word`,S(`wb.fWord`),r.word)}
            ${a(`base_form`,S(`wb.fBase`),r.base_form)}
            ${a(`meaning`,S(`wb.fMeaning`),r.meaning,!0)}
            ${a(`context_meaning`,S(`wb.fContext`),r.context_meaning,!0)}
            ${i?a(`reading`,S(`wb.fReading`),r.reading??r.ipa):a(`ipa`,S(`wb.fIpa`),r.ipa)}
            <label class="pg-wb-edit-field">
                <span>${S(`wb.fLevel`)}</span>
                <select class="pg-set-select" name="level">
                    <option value="" ${!r.level&&M`selected`}>—</option>
                    ${cy.map(e=>M`<option value="${e}" ${r.level===e&&M`selected`}>${oe(e)}</option>`)}
                </select>
            </label>
            <label class="pg-wb-edit-field">
                <span>${S(`wb.fPos`)}</span>
                <select class="pg-set-select" name="pos">
                    <option value="" ${!r.pos&&M`selected`}>—</option>
                    ${ht.map(e=>M`<option value="${e}" ${r.pos===e&&M`selected`}>${e}</option>`)}
                </select>
            </label>
            ${ny(r)}
            <div class="pg-wb-edit-actions">
                <button type="button" class="pg-wb-row-btn" data-edit="cancel">${S(`wb.editCancel`)}</button>
                <button type="submit" class="pg-btn pg-btn-primary pg-btn-compact">${S(`wb.editSave`)}</button>
            </div>
        </form>`);let o=e.querySelector(`form`);o&&(o.querySelector(`input[name="meaning"]`)?.focus(),o.querySelector(`[data-edit="cancel"]`)?.addEventListener(`click`,n),sy(o,t),o.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),n())}),o.addEventListener(`submit`,e=>{e.preventDefault();let r=Object.fromEntries(new FormData(o));if(!r.word?.trim()){y(S(`wb.editNeedWord`),`warn`);return}let i=function(e,t){let n=as(B(),e,t);return V(n.wordbook),n.formChanged&&br(e),n}(t,{...r,pos:r.pos||void 0});i.merged&&y(S(`wb.editMerged`,{word:i.word}),`info`,3e3),n()}))}var uy=new WeakMap,dy=`pg-wb-editing`,fy=200,py=new WeakMap;function my(e,t){let n=h1(e??``,t);return n?M`${n[0]}<mark class="pg-wb-hl">${n[1]}</mark>${n[2]}`:M`${e??``}`}var hy=e=>e?new Date(e).toLocaleDateString(ut(),{month:`short`,day:`numeric`}):``;function gy(e,t){let{filter:n,sets:r}=t,i=e.pos?tt[e.pos]:void 0,a=hy(e.dateAdded);return M`
        <div class="pg-wordbook-item" data-word="${e.word}">
            <div class="pg-wb-head">
                <div class="pg-wb-head-left">
                    <input type="checkbox" class="pg-wb-row-chk" data-word="${e.word}" title="${S(`wb.selectRow`)}" aria-label="${S(`wb.selectRow`)}">
                    <strong>${n.query?my(e.word,n.query):hv(e.word,mv(e))}${e.level===`sentence`&&fv(`${S(`line.play`)}: ${e.word}`,S(`wb.listen`),`play-sentence`)}</strong>
                    ${i&&M`
                    <button class="pg-pos-chip${n.pos===e.pos?` pg-pos-chip-active`:``}" data-action="filter-pos" data-pos="${e.pos}" title="${S(`wb.filterByPos`)}">${i}</button>`}
                </div>
                <div class="pg-wb-head-right">
                    ${e.level!==`sentence`&&iv({saved:!!e.audio,label:S(`wb.listen`),cls:`pg-icon-btn`,action:`speak`})}
                    ${W(e)&&M`
                    <button class="pg-icon-btn pg-wb-known-btn ${e.known&&`pg-wb-known-on`}" data-action="known" aria-pressed="${e.known?`true`:`false`}"
                        title="${S(e.known?`wb.unmarkKnown`:`wb.markKnown`)}" aria-label="${S(e.known?`wb.unmarkKnown`:`wb.markKnown`)}"><i class="fa-solid fa-check"></i></button>`}
                    <button class="pg-icon-btn pg-wb-edit-btn" data-action="edit" title="${S(`wb.edit`)}" aria-label="${S(`wb.edit`)}"><i class="fa-solid fa-pen"></i></button>
                    <button class="pg-icon-btn pg-wb-del" data-action="delete" title="${S(`wb.deleteWord`)}" aria-label="${S(`wb.deleteWord`)}"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
            <div class="pg-wb-mean">${my(e.meaning,n.query)}</div>
            <div class="pg-wb-meta">
                ${e.ipa&&M`<span class="pg-ipa-chip">${e.ipa}</span>`}
                <span class="pg-level-badge level-${ie(e.level||`grammar`)}">${oe(e.level)}</span>
                ${t1(e)&&M`<span class="pg-missed-tag" title="${S(`wb.missedTip`)}">${S(`wb.missedTag`)}</span>`}
                ${W(e)&&T_(e)&&M`<span class="pg-known-tag" title="${S(e.known?`wb.knownSetTip`:`wb.knownTip`)}">${S(`wb.knownTag`)}</span>`}
                ${e.conj_cached&&M`<button class="pg-icon-btn pg-wb-conj-btn" data-action="conjugate" title="${S(`wb.conjTable`)}">📊</button>`}
                <button class="pg-icon-btn pg-wb-note-btn${e.notes?` pg-wb-note-btn-has`:``}" data-action="note" title="${S(`wb.noteTitle`)}">📝</button>
                ${a&&M`<span class="pg-wb-date">${a}</span>`}
            </div>
            <div class="pg-wb-secondary" aria-hidden="true">
                <div class="pg-wb-secondary-in">
                    ${e.image&&M`<img class="pg-word-img" src="${at(e.image)}" alt="" loading="lazy">`}
                    ${e.pos_info&&M`<div class="pg-wb-pos-info">${e.pos_info}</div>`}
                    ${e.original_form&&M`<button class="pg-wb-ctx-btn" data-action="context" title="${S(`wb.viewCtx`)}">${e.original_form}</button>`}
                    ${(e.collocations?.length??0)>0&&M`<div class="pg-colloc-row">${(e.collocations??[]).map(e=>M`<span class="pg-colloc-chip">${e}</span>`)}</div>`}
                    ${r.length>0&&M`
                    <div class="pg-set-checks">${r.map(t=>M`
                        <label class="pg-set-check" title="${t.name}">
                            <input type="checkbox" data-set="${t.id}" ${(e.setIds??[]).includes(t.id)&&M`checked`}>
                            <span>${t.name}</span>
                        </label>`)}
                    </div>`}
                </div>
            </div>
            <div class="pg-wb-notes-preview" data-action="note-preview" ${!e.notes&&M`hidden`}>${e.notes??``}</div>
            <div class="pg-wb-note-editor" hidden></div>
        </div>`}var _y=(e,t)=>({editor:e.querySelector(`.pg-wb-note-editor`),preview:e.querySelector(`.pg-wb-notes-preview`),button:e.querySelector(`.pg-wb-note-btn`),onClosed:()=>t.onEdited(!e.isConnected)});function vy(e,t){let n=uy.get(e),r=t.target;if(n&&r.closest(`.pg-wb-more`)){let t=py.get(e),r=new Set(Ey(e));t&&(t.limit+=fy),yy(e,()=>xy(e,n)),e2(e,r),n.onSelect();return}let i=r.closest(`.pg-wordbook-item`);if(!n||!i)return;let a=i.dataset.word??``,o=r.closest(`[data-action]`);if(o)switch(t.stopPropagation(),o.dataset.action){case`speak`:C0(a,T(),{audio:B().find(e=>e.word===a)?.audio,keep:{word:a,field:`audio`}});break;case`play-sentence`:uv(o,()=>{let e=B().find(e=>e.word===a);return C0(a,T(),{audio:e?.audio,keep:{word:a,field:`audio`},speaker:e?.speaker})});break;case`edit`:ly(i,a,()=>{i.classList.remove(dy),n.refresh()});break;case`delete`:Tf([a]),n.refresh();break;case`known`:ep([a],!B().find(e=>e.word===a)?.known),n.refresh();break;case`filter-pos`:{let e=o.dataset.pos??``;n.filter.pos=n.filter.pos===e?``:e,n.refresh();break}case`conjugate`:{let e=B().find(e=>e.word===a);e&&em(a,ya(e,T()),{ai:_e,getLang:T,getNativeLang:w});break}case`note`:bv(_y(i,n),a);break;case`note-preview`:{let e=_y(i,n);_v(e.editor)||yv(e,a);break}case`context`:{let e=B().find(e=>e.word===a);e?.context_meaning&&Tv(o,e.original_form??``,e.context_meaning)}}else{if(r.closest(`button, input, a, select, label, textarea`))return;let e=i.classList.toggle(`pg-wb-expanded`);i.querySelector(`.pg-wb-secondary`)?.setAttribute(`aria-hidden`,String(!e))}}function yy(e,t){let n=[...e.querySelectorAll(`.${dy}`)];if(t(),!n.length)return;let r=new Map([...e.querySelectorAll(`.pg-wordbook-item`)].map(e=>[e.dataset.word,e])),i=new Set(B().map(e=>e.word)),a=[];for(let e of n){let t=r.get(e.dataset.word);t?t.replaceWith(e):i.has(e.dataset.word??``)&&a.push(e)}(e.querySelector(`.pg-wb-list`)??e).prepend(...a)}var by=e=>!!e.querySelector(`.${dy}, .pg-wb-list .pg-wb-note-editor:not([hidden])`);function xy(e,t){let n=H(),r=x().wordbook_hide_known!==!1,i=m1(n,t.filter,r),a=r?n.filter(e=>p1(e,t.filter,!0)).length:0,o=e.scrollTop;uy.has(e)||(e.addEventListener(`click`,t=>vy(e,t)),e.addEventListener(`change`,t=>function(e,t){let n=t.target,r=n.closest(`.pg-wordbook-item`)?.dataset.word;n.dataset.set&&r&&gp(r,n.dataset.set),n.classList.contains(`pg-wb-row-chk`)&&uy.get(e)?.onSelect()}(e,t)),e.addEventListener(`keydown`,e=>{let t=e.target;(e.key===`Enter`||e.key===` `)&&t.matches(`[role="button"][data-action]`)&&(e.preventDefault(),t.click())})),uy.set(e,t);let s=JSON.stringify(t.filter),c=py.get(e),l=c?.key===s?c.limit:fy;py.set(e,{key:s,limit:l,rest:i.slice(l).map(e=>e.word),selected:new Set});let u=i.length-l;return N(e,i.length?M`${i.slice(0,l).map(e=>gy(e,t))}
               ${u>0&&M`<button class="pg-btn pg-btn-secondary pg-btn-block pg-wb-more">${S(`wb.showMore`,{n:Math.min(u,fy),rest:u})}</button>`}`:M`<div class="pg-empty-hint">${function(e,t,n){return e?n===e?S(`wb.allKnownHidden`):t.trim()?S(`wb.noMatchSearch`,{q:t}):S(`wb.noMatch`):S(`wb.empty`)}(n.length,t.filter.query,a)}</div>`),e.scrollTop=o,[i.length,n.length,a]}function Sy([e,t,n=0],r){return r.level!==`all`||r.setId!==`all`||r.pos||r.query.trim()||r.missed||r.noSound||r.status!==`all`?`${e} / ${t}`:n?S(`wb.nWordsHidden`,{n:e,k:n}):S(`wb.nWords`,{n:t})}var Cy=e=>[...e.querySelectorAll(`.pg-wb-row-chk`)],wy=e=>e.map(e=>e.dataset.word??``).filter(Boolean),Ty=e=>[...wy(Cy(e)),...py.get(e)?.rest??[]],Ey=e=>[...wy(Cy(e).filter(e=>e.checked)),...py.get(e)?.selected??[]];function e2(e,t){for(let n of Cy(e))n.checked=t.has(n.dataset.word??``);let n=py.get(e);n&&(n.selected=new Set(n.rest.filter(e=>t.has(e))))}var t2=class extends Error{},G=e=>{throw new t2(`zip: ${e}`)},n2=0x6054b50,r2=0x6064b50,i2=0x7064b50,a2=33639248,o2=67324752,s2=0xffffffff,c2=536870912;async function l2(e,t,n){return new DataView(await e.slice(t,n).arrayBuffer())}var u2=(e,t)=>e.getUint32(t,!0)+e.getUint32(t+4,!0)*2**32;async function d2(e){let t=await l2(e,Math.max(0,e.size-22-65535),e.size),n=-1;for(let e=t.byteLength-22;e>=0;e--)if(t.getUint32(e,!0)===n2){n=e;break}n<0&&G(`not a zip file`);let r=t.getUint16(n+10,!0),i=t.getUint32(n+12,!0),a=t.getUint32(n+16,!0);if(r===65535||i===s2||a===s2){let o=n-20;(o<0||t.getUint32(o,!0)!==i2)&&G(`zip64 locator missing`);let s=u2(t,o+8);s+56>e.size&&G(`zip64 record out of range`);let c=await l2(e,s,s+56);c.getUint32(0,!0)!==r2&&G(`zip64 record missing`),r=u2(c,32),i=u2(c,40),a=u2(c,48)}a+i>e.size&&G(`central directory out of range`),r*46>i&&G(`bad central directory`);let o=await l2(e,a,a+i),s=new TextDecoder,c=new Map,l=0;for(let t=0;t<r;t++){(l+46>o.byteLength||o.getUint32(l,!0)!==a2)&&G(`bad central directory`);let t=o.getUint16(l+10,!0),n=o.getUint32(l+16,!0),r=o.getUint32(l+20,!0),i=o.getUint32(l+24,!0),a=o.getUint16(l+28,!0),u=o.getUint16(l+30,!0),d=o.getUint16(l+32,!0),f=o.getUint32(l+42,!0);l+46+a+u+d>o.byteLength&&G(`bad central directory`);let p=s.decode(new Uint8Array(o.buffer,l+46,a));for(let e=l+46+a;e+4<=l+46+a+u;){let t=o.getUint16(e,!0),n=o.getUint16(e+2,!0);if(t===1){let t=e+4;t+n>o.byteLength&&G(`bad zip64 field`),i===s2&&(i=u2(o,t),t+=8),r===s2&&(r=u2(o,t),t+=8),f===s2&&(f=u2(o,t))}e+=4+n}f+30+r>e.size&&G(`${p} lies past the end of the file`),c.set(p,{name:p,method:t,compressed:r,size:i,crc:n,offset:f}),l+=46+a+u+d}return c}async function f2(e,t,n=c2){let{name:r}=t;t.size>n&&G(`${r} is too large (${t.size} bytes)`),t.offset+30>e.size&&G(`${r} lies past the end of the file`);let i=await l2(e,t.offset,t.offset+30);i.getUint32(0,!0)!==o2&&G(`bad local header for ${r}`);let a=t.offset+30+i.getUint16(26,!0)+i.getUint16(28,!0);a+t.compressed>e.size&&G(`${r} lies past the end of the file`);let o=e.slice(a,a+t.compressed),s;if(t.method===0)t.compressed!==t.size&&G(`${r}: stored size mismatch`),s=new Uint8Array(await o.arrayBuffer());else if(t.method===8)s=await p2(o,t);else return G(`unsupported compression ${t.method} for ${r}`);return h2(s)!==t.crc&&G(`${r} is corrupt (CRC mismatch)`),s}async function p2(e,t){let n=new Uint8Array(t.size),r=e.stream().pipeThrough(new DecompressionStream(`deflate-raw`)).getReader(),i=0;try{for(;;){let{done:e,value:a}=await r.read();if(e)break;i+a.length>n.length&&G(`${t.name} inflates past its stated size`),n.set(a,i),i+=a.length}}catch(e){if(r.cancel().catch(()=>{}),e instanceof t2)throw e;G(`${t.name} is corrupt (${e instanceof Error?e.message:String(e)})`)}return i!==n.length&&G(`${t.name} is shorter than its stated size`),n}var m2=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function h2(e){let t=0xffffffff;for(let n=0;n<e.length;n++)t=m2[(t^e[n])&255]^t>>>8;return(t^0xffffffff)>>>0}function g2(e){e.length>65535&&G(`too many files for one zip (${e.length})`);let t=[],n=[],r=new TextEncoder,i=0;for(let{name:a,data:o}of e){let e=r.encode(a),s=h2(o),c=new DataView(new ArrayBuffer(30));c.setUint32(0,o2,!0),c.setUint16(4,20,!0),c.setUint16(6,2048,!0),c.setUint32(14,s,!0),c.setUint32(18,o.length,!0),c.setUint32(22,o.length,!0),c.setUint16(26,e.length,!0),t.push(c.buffer,e,o);let l=new DataView(new ArrayBuffer(46));l.setUint32(0,a2,!0),l.setUint16(4,20,!0),l.setUint16(6,20,!0),l.setUint16(8,2048,!0),l.setUint32(16,s,!0),l.setUint32(20,o.length,!0),l.setUint32(24,o.length,!0),l.setUint16(28,e.length,!0),l.setUint32(42,i,!0),n.push(new Uint8Array(l.buffer),e),(i+=30+e.length+o.length)>s2&&G(`backup larger than 4 GB`)}let a=n.reduce((e,t)=>e+t.length,0),o=new DataView(new ArrayBuffer(22));return o.setUint32(0,n2,!0),o.setUint16(8,e.length,!0),o.setUint16(10,e.length,!0),o.setUint32(12,a,!0),o.setUint32(16,i,!0),new Blob([...t,...n,o.buffer],{type:`application/zip`})}var _2=`polyglot-backup`,v2=1,y2=new Set([`_wordbook`,`_sets`,`saved_wrong_answers`,`saved_checks`,`saved_days`,`saved_sounds`,`ext_api_key`,`own_keys`,`ext_base_url`,`provider`,`model`,`_model_history`,`route_chat_source`,`route_model`,`profile_id`,`host_connection`,`voice_provider`,`voice_oa_url`,`voice_proxy`]),b2=e=>e.endsWith(`_key`),x2=new Set(Object.keys(mt).filter(e=>!y2.has(e)&&!b2(e)));function S2(e,t,n,r=new Date){return{format:_2,version:v2,exportedAt:r.toISOString(),settings:Object.fromEntries(Object.entries(e).filter(([e])=>x2.has(e))),wordbook:t.wordbook,sets:t.sets,wrongAnswers:t.wrongAnswers,checks:t.checks,days:t.days,sounds:t.sounds,conjugations:n}}var C2=e=>C(e)&&typeof e.word==`string`&&typeof e.lang==`string`&&C(e.data)&&Array.isArray(e.data.tenses);function w2(e){let t;try{t=JSON.parse(e)}catch{return{ok:!1,reason:`invalid`}}if(!C(t)||t.format!==`polyglot-backup`)return{ok:!1,reason:`invalid`};if(ps(t.version,0)>v2)return{ok:!1,reason:`newer`};let n=C(t.settings)?Object.fromEntries(Object.entries(t.settings).filter(([e])=>x2.has(e))):{};return{ok:!0,backup:{format:_2,version:ps(t.version,v2),exportedAt:typeof t.exportedAt==`string`?t.exportedAt:``,settings:n,...cc(t),conjugations:_s(t.conjugations,C2)}}}var T2=`polyglot-backup.json`,E2=`media/`;async function e4(e){let t=S2(x(),xl(),await Sr()),n=`Polyglot_Backup_${t.exportedAt.slice(0,10)}`,r=JSON.stringify(t,null,1),i=R()===`file`?[...ci(t.wordbook)]:[];if(!i.length)return td(r,`${n}.json`,`application/json`),{words:t.wordbook.length,media:0,missing:0};let a=[{name:T2,data:new TextEncoder().encode(r)}],o=[],s=[],c=0;e?.(0,i.length),await di(i.map((e,t)=>t),6,async t=>{s[t]=await lt(i[t]),e?.(++c,i.length)}),i.forEach((e,t)=>{let n=s[t];n?a.push({name:E2+e,data:n}):o.push(e)}),nd(g2(a),`${n}.zip`);let l=(await ui(o)).size;return{words:t.wordbook.length,media:a.length-1,missing:l}}async function t4(e){let t=await d2(e),n=t.get(T2);return n?{text:new TextDecoder().decode(await f2(e,n)),restoreMedia:async n=>{let r=0,i=[],a=e=>si(e,`sound`)||si(e,`image`),o=[...ci(n)].filter(e=>ti(e)&&t.has(E2+e)),s=o.filter(a);r+=o.length-s.length;let c=await ui(s),l=s.flatMap(e=>{let n=t.get(E2+e);return n&&!c.has(e)?[{name:e,entry:n}]:[]});return yi(l.map(e=>e.name)),await di(l,6,async({name:t,entry:n})=>{await f2(e,n).then(e=>et(t,e)).then(e=>e===`ok`,()=>!1)?i.push(t):r++}),hi(i),r}}:null}var n4=[`panel_bg_image`,`dict_url_custom`];function r4(e){let t={...e.settings};for(let e of n4)delete t[e];return{...e,settings:t}}async function i4(e,t){t&&await xr();let n=t?new Set:new Set((await Sr()).map(e=>e.word));await Promise.all(e.filter(e=>!n.has(e.word)).map(e=>yr(e.word,e.data,e.lang)))}async function a4(e,t){if(t===`replace`){let t=x();return Object.assign(t,e.settings,{ext_api_key:t.ext_api_key}),Se(t),ue(),iu({wordbook:e.wordbook,sets:e.sets,wrongAnswers:e.wrongAnswers,checks:e.checks,days:e.days,sounds:e.sounds}),await i4(e.conjugations,!0),{added:e.wordbook.length,merged:0}}let{added:n,merged:r,...i}=lc(xl(),e);return iu(i),await i4(e.conjugations,!1),{added:n,merged:r}}async function o4(e=!1,t){try{let{words:n,media:r,missing:i}=await e4(t);return y(r?S(`pnl.set.backupDoneMedia`,{n,m:r}):S(`pnl.set.backupDone`,{n}),`ok`,3e3),i&&y(S(`pnl.set.backupMissing`,{n:i}),`warn`,8e3),R()===`chat`&&y(S(`pnl.set.backupChatOnly`),`warn`,1e4),!(e&&i)}catch(e){return console.error(`[Polyglot] Backup failed:`,e),y(S(`pnl.set.backupFailed`,{err:e instanceof Error?e.message:String(e)}),`err`,6e3),!1}}var s4=e=>e?new Date(e).toLocaleString(ut(),{dateStyle:`medium`,timeStyle:`short`}):`?`;async function c4(e){if(!/\.zip$/i.test(e.name))return l4(await e.text());let t=await t4(e).catch(()=>null);return t?l4(t.text,t):(y(S(`pnl.set.restoreInvalid`),`err`,4e3),!1)}async function l4(e,t){var n;let r=w2(e);if(!r.ok)return y(S(r.reason===`newer`?`pnl.set.restoreNewer`:`pnl.set.restoreInvalid`),`err`,4e3),!1;let{backup:i}=r;if(R()===`loading`||R()===`offline`)return y(S(`pnl.set.restoreNotLoaded`),`warn`,6e3),!1;let a=await St(S(`pnl.set.restoreAsk`,{date:s4(i.exportedAt),n:i.wordbook.length}),[{value:`cancel`,label:S(`confirmNo`)},{value:`replace`,label:S(`pnl.set.restoreReplace`)},{value:`merge`,label:S(`pnl.set.restoreMerge`),primary:!0}]);if(!a||a===`cancel`)return!1;let o=a===`replace`?function(e,t){return n4.flatMap(n=>{let r=e.settings[n];return typeof r==`string`&&r.trim()&&r!==t[n]?[r]:[]})}(i,x()):[];if(o.length&&await St(S(`pnl.set.restoreAddresses`,{list:o.join(`
`)}),[{value:`keep`,label:S(`pnl.set.restoreAddrKeep`)},{value:`skip`,label:S(`pnl.set.restoreAddrSkip`),primary:!0}])!==`keep`&&(i=r4(i)),a===`replace`){if(!await o4(!0))return y(S(`pnl.set.restoreNoSafety`),`err`,8e3),!1;if(!await b(S(`pnl.set.restoreSafetySaved`),{yes:S(`pnl.set.restoreReplace`),no:S(`confirmNo`)}))return!1}if(R()!==`file`)i=(n=i,{...n,wordbook:n.wordbook.map(({audio:e,example_audio:t,image:n,made_sounds:r,...i})=>i)});else if(t){let e=await t.restoreMedia(i.wordbook);if(e&&a===`replace`&&!await b(S(`pnl.set.restoreMediaAsk`,{n:e}),{yes:S(`pnl.set.restoreReplace`),no:S(`confirmNo`)}))return!1;e&&y(S(`anki.mediaFailed`,{n:e}),`warn`,6e3)}let{added:s,merged:c}=await a4(i,a);return y(a===`merge`?S(`pnl.set.restoreMerged`,{added:s,merged:c}):S(`pnl.set.restoreReplaced`,{n:s}),`ok`,4e3),!0}var u4=class extends Error{},K=e=>{throw new u4(`zstd: ${e}`)},d4=e=>31-Math.clz32(e),f4=536870912,p4=class{max;buf;len=0;constructor(e,t){this.max=t,this.buf=new Uint8Array(Math.min(Math.max(e,1024),t))}reserve(e){if(e>=0||K(`bad length`),this.len+e>this.max&&K(`output larger than ${this.max} bytes`),this.len+e<=this.buf.length)return;let t=this.buf.length*2;for(;t<this.len+e;)t*=2;t=Math.min(t,this.max);let n=new Uint8Array(t);n.set(this.buf.subarray(0,this.len)),this.buf=n}bytes(e,t,n){this.reserve(n),this.buf.set(e.subarray(t,t+n),this.len),this.len+=n}fill(e,t){this.reserve(t),this.buf.fill(e,this.len,this.len+t),this.len+=t}match(e,t){e>0&&e<=this.len||K(`match offset out of range`),this.reserve(t);let n=this.buf,r=this.len-e;if(e>=t)n.copyWithin(this.len,r,r+t);else for(let e=0;e<t;e++)n[this.len+e]=n[r++];this.len+=t}},m4=class{data;end;pos;constructor(e,t,n){this.data=e,this.end=n,this.pos=t*8}peek(e){let t=0;for(let n=0;n<e;n++){let e=this.pos+n,r=e>>3;r<this.end&&this.data[r]>>(e&7)&1&&(t+=2**n)}return t}skip(e){this.pos+=e}get byteEnd(){return Math.ceil(this.pos/8)}},h4=class{data;start;left;length;constructor(e,t,n){this.data=e,this.start=t,n<=t&&K(`empty bitstream`);let r=e[n-1];r||K(`bitstream without end marker`),this.length=n-t,this.left=(this.length-1)*8+d4(r)}byte(e){return e>=0&&e<this.length?this.data[this.start+e]:0}peek(e){if(!e)return 0;let t=this.left-e,n=Math.floor(t/8),r=t-n*8;if(e+r<=24&&n>=0)return(this.data[this.start+n]|this.byte(n+1)<<8|this.byte(n+2)<<16)>>>r&(1<<e)-1;let i=0;for(let e=4;e>=0;e--)i=i*256+this.byte(n+e);return Math.floor(i/2**r)%2**e}read(e){let t=this.peek(e);return this.left-=e,t}};function g4(e,t,n,r,i){let a=new m4(e,t,n),o=a.peek(4)+5;a.skip(4),o>r&&K(`FSE accuracy too large`);let s=[],c=(1<<o)+1,l=1<<o,u=o+1,d=!1;for(;c>1&&s.length<=i;){if(d){let e=a.peek(2);a.skip(2);let t=e;for(;e===3;)e=a.peek(2),a.skip(2),t+=e;for(let e=0;e<t;e++)s.push(0);if(s.length>i)break}let e=2*l-1-c,t,n=a.peek(u-1);for(n<e?(t=n,a.skip(u-1)):((t=a.peek(u))>=l&&(t-=e),a.skip(u)),t--,c-=Math.abs(t),s.push(t),d=t===0;c<l;)u--,l>>=1}return c!==1&&K(`bad FSE distribution`),{norm:s,log:o,next:a.byteEnd}}function _4(e,t){let n=1<<t,r=new Uint8Array(n),i=new Uint8Array(n),a=new Uint16Array(n),o=Array(e.length),s=n-1;e.forEach((e,t)=>{e===-1?(r[s--]=t,o[t]=1):o[t]=e});let c=(n>>1)+(n>>3)+3,l=0;e.forEach((e,t)=>{for(let i=0;i<e;i++){r[l]=t;do l=l+c&n-1;while(l>s)}}),l!==0&&K(`bad FSE table`);for(let e=0;e<n;e++){let s=r[e],c=o[s]++;i[e]=t-d4(c),a[e]=(c<<i[e])-n}return{log:t,symbol:r,bits:i,baseline:a}}var v4=e=>({log:0,symbol:Uint8Array.of(e),bits:Uint8Array.of(0),baseline:Uint16Array.of(0)}),y4=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,20,22,24,28,32,40,48,64,128,256,512,1024,2048,4096,8192,16384,32768,65536],b4=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],x4=[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,39,41,43,47,51,59,67,83,99,131,259,515,1027,2051,4099,8195,16387,32771,65539],S4=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],C4=_4([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],6),w4=_4([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],6),T4=_4([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],5);function E4(e,t){let n=e[t],r,i;if(n<128){let a=t+1+n,{norm:o,log:s,next:c}=g4(e,t+1,a,6,255),l=_4(o,s),u=new h4(e,c,a),d=u.read(s),f=u.read(s);for(r=[];;){if(r.push(l.symbol[d]),d=l.baseline[d]+u.read(l.bits[d]),u.left<0){r.push(l.symbol[f]);break}if(r.push(l.symbol[f]),f=l.baseline[f]+u.read(l.bits[f]),u.left<0){r.push(l.symbol[d]);break}r.length>255&&K(`too many Huffman weights`)}i=a}else{let a=n-127;r=[];for(let n=0;n<a;n++){let i=e[t+1+(n>>1)];r.push(n&1?i&15:i>>4)}i=t+1+Math.ceil(a/2)}let a=0;for(let e of r)e&&(a+=1<<e-1);a||K(`empty Huffman tree`);let o=d4(a)+1,s=(1<<o)-a;s&s-1&&K(`bad Huffman tree`),r.push(d4(s)+1),o>11&&K(`Huffman code too long`);let c=1<<o,l=new Uint8Array(c),u=new Uint8Array(c),d=0;for(let e=1;e<=o;e++)r.forEach((t,n)=>{if(t!==e)return;let r=1<<e-1;l.fill(n,d,d+r),u.fill(o+1-e,d,d+r),d+=r});return{table:{maxBits:o,symbol:l,bits:u},next:i}}function e3(e,t,n,r,i,a,o){let s=new h4(e,t,n);for(let e=0;e<o;e++){let t=s.peek(r.maxBits);i[a+e]=r.symbol[t],s.left-=r.bits[t]}s.left!==0&&K(`Huffman stream not fully consumed`)}function t3(e,t,n){let r=e[t],i=r&3,a=r>>2&3;if(i===0||i===1){let n,o;a===0||a===2?(n=r>>3,o=1):a===1?(n=(r>>4)+(e[t+1]<<4),o=2):(n=(r>>4)+(e[t+1]<<4)+(e[t+2]<<12),o=3);let s=t+o;return i===0?(s+n>e.length&&K(`literals past the end`),{literals:e.subarray(s,s+n),next:s+n}):{literals:new Uint8Array(n).fill(e[s]),next:s+1}}let o,s,c,l=4;if(a<=1){let n=r|e[t+1]<<8|e[t+2]<<16;o=n>>4&1023,s=n>>14&1023,c=3,a===0&&(l=1)}else if(a===2){let n=(r|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0;o=n>>>4&16383,s=n>>>18,c=4}else{let n=(r|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0;o=n>>>4&262143,s=(n>>>22)+e[t+4]*1024,c=5}let u=t+c,d=u+s;if(d>e.length&&K(`literals past the end`),i===2){let t=E4(e,u);n.huffman=t.table,u=t.next}let f=n.huffman??K(`treeless literals without a previous tree`),p=new Uint8Array(o);if(l===1)e3(e,u,d,f,p,0,o);else{let t=e[u]|e[u+1]<<8,n=e[u+2]|e[u+3]<<8,r=e[u+4]|e[u+5]<<8,i=Math.ceil(o/4),a=u+6;[t,n,r,d-a-t-n-r].forEach((t,n)=>{let r=n<3?i:o-3*i;e3(e,a,a+t,f,p,n*i,r),a+=t})}return{literals:p,next:d}}function n3(e,t,n,r,i,a,o){switch(n){case 0:return{table:r,next:t};case 1:return{table:v4(e[t]),next:t+1};case 2:{let{norm:n,log:r,next:i}=g4(e,t,e.length,a,o);return{table:_4(n,r),next:i}}default:return{table:i??K(`repeated table without a previous one`),next:t}}}function r3(e,t,n,r,i){let a=e.subarray(0,n),{literals:o,next:s}=t3(a,t,i),c=s;c>=n&&K(`missing sequences section`);let l=a[c],u;if(l<128?(u=l,c+=1):l<255?(u=(l-128<<8)+a[c+1],c+=2):(u=a[c+1]+(a[c+2]<<8)+32512,c+=3),c>n&&K(`truncated sequences header`),!u){c!==n&&K(`bytes after an empty sequences section`),r.bytes(o,0,o.length);return}let d=a[c++],f=n3(a,c,d>>6,C4,i.ll,9,35),p=n3(a,f.next,d>>4&3,T4,i.of,8,31),m=n3(a,p.next,d>>2&3,w4,i.ml,9,52);i.ll=f.table,i.of=p.table,i.ml=m.table;let h=new h4(a,m.next,n),g=f.table,ee=p.table,_=m.table,te=h.read(g.log),ne=h.read(ee.log),v=h.read(_.log),y=i.reps,re=0;for(let e=0;e<u;e++){let t=ee.symbol[ne],n=_.symbol[v],i=g.symbol[te];(t===void 0||n===void 0||i===void 0)&&K(`bad sequence state`),t>31&&K(`offset code too large`);let a=2**t+h.read(t),s=x4[n]+h.read(S4[n]),c=y4[i]+h.read(b4[i]),l;if(h.left<0&&K(`sequence stream over-read`),a>3)l=a-3,y[2]=y[1],y[1]=y[0],y[0]=l;else{let e=a-1+ +(c===0);e===0?l=y[0]:(l=e===3?y[0]-1:y[e],e!==1&&(y[2]=y[1]),y[1]=y[0],y[0]=l)}re+c>o.length&&K(`literal length past the literals`),r.bytes(o,re,c),re+=c,r.match(l,s),e<u-1&&(te=g.baseline[te]+h.read(g.bits[te]),v=_.baseline[v]+h.read(_.bits[v]),ne=ee.baseline[ne]+h.read(ee.bits[ne]))}h.left!==0&&K(`sequence stream not fully consumed`),r.bytes(o,re,o.length-re)}var i3=0xfd2fb528,a3=(e,t)=>(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0;function o3(e,t=f4){let n=new p4(e.length*4,t),r=0;for(;r<e.length;){r+4>e.length&&K(`truncated`);let i=a3(e,r);if((i&0xfffffff0)==407710288){r+8>e.length&&K(`truncated`),r+=8+a3(e,r+4);continue}i!==i3&&K(`not a zstd frame`),(r+=4)+1>e.length&&K(`truncated frame header`);let a=e[r++],o=a>>6,s=a>>5&1,c=a>>2&1,l=a&3;if(a&8&&K(`reserved bit set`),r+ +!s+[0,1,2,4][l]+[+!!s,2,4,8][o]>e.length&&K(`truncated frame header`),s||r++,l){let t=[0,1,2,4][l],n=0;for(let i=t-1;i>=0;i--)n=n*256+e[r+i];n&&K(`dictionaries are not supported`),r+=t}let u=[+!!s,2,4,8][o],d=-1;if(u){u===8&&(e[r+6]||e[r+7])&&K(`output larger than ${t} bytes`),d=0;for(let t=Math.min(u,6)-1;t>=0;t--)d=d*256+e[r+t];u===2&&(d+=256),n.len+d>t&&K(`output larger than ${t} bytes`),n.reserve(Math.min(d,e.length*64)),r+=u}let f=n.len,p={reps:[1,4,8]};for(let t=0;!t;){r+3>e.length&&K(`truncated block`);let i=e[r]|e[r+1]<<8|e[r+2]<<16;r+=3,t=i&1;let a=i>>1&3,o=i>>3;a===0?(r+o>e.length&&K(`truncated block`),n.bytes(e,r,o),r+=o):a===1?(r>=e.length&&K(`truncated block`),n.fill(e[r],o),r+=1):a===2?(r+o>e.length&&K(`truncated block`),r3(e,r,r+o,n,p),r+=o):K(`reserved block type`)}d>=0&&n.len-f!==d&&K(`frame size does not match its header`),c&&(r+=4),r>e.length&&K(`truncated`)}return n.buf.slice(0,n.len)}var s3=e=>e.length>=4&&a3(e,0)===i3,c3=class extends Error{},l3=e=>{throw new c3(`sqlite: ${e}`)},u3=`SQLite format 3\0`,d3=class{data;view;pageSize;usable;decoder;schema;constructor(e){this.data=e,(e.length<100||new TextDecoder().decode(e.subarray(0,16))!==u3)&&l3(`not a SQLite file`),this.view=new DataView(e.buffer,e.byteOffset,e.byteLength);let t=this.view.getUint16(16);this.pageSize=t===1?65536:t,this.usable=this.pageSize-e[20],(this.pageSize<512||this.pageSize&this.pageSize-1||this.usable<480)&&l3(`bad page size`);let n=this.view.getUint32(56);this.decoder=new TextDecoder(n===2?`utf-16le`:n===3?`utf-16be`:`utf-8`)}tables(){return this.schemaRows().filter(e=>e.type===`table`).map(e=>e.name)}hasTable(e){return this.schemaRows().some(t=>t.type===`table`&&t.name===e)}*rows(e){let t=this.schemaRows().find(t=>t.type===`table`&&t.name===e)??l3(`no table ${e}`);yield*this.guarded(this.walk(t.root,new Set))}schemaRows(){return this.schema??=[...this.guarded(this.walk(1,new Set))].map(({values:[e,t,,n,r]})=>({type:String(e),name:String(t),root:Number(n),sql:String(r??``)})),this.schema}*guarded(e){try{yield*e}catch(e){throw e instanceof RangeError?new c3(`sqlite: damaged file`):e}}*walk(e,t){(t.has(e)||e<1||e*this.pageSize>this.data.length)&&l3(`bad page reference`),t.add(e);let n=(e-1)*this.pageSize,r=n+(e===1?100:0),i=this.data[r],a=this.view.getUint16(r+3),o=i===10||i===13,s=r+(o?8:12);[2,5,10,13].includes(i)||l3(`unknown page type ${i}`);for(let e=0;e<a;e++){let r=n+this.view.getUint16(s+e*2);if(i===13){let[e,t]=this.varint(r);r+=t;let[n,i]=this.varint(r);r+=i,yield{rowid:n,values:this.record(this.payload(r,e,!0))}}else if(i===10){let[e,t]=this.varint(r);yield{values:this.record(this.payload(r+t,e,!1))}}else if(i===5)yield*this.walk(this.view.getUint32(r),t);else{yield*this.walk(this.view.getUint32(r),t);let[e,n]=this.varint(r+4);yield{values:this.record(this.payload(r+4+n,e,!1))}}}o||(yield*this.walk(this.view.getUint32(r+8),t))}payload(e,t,n){t>this.data.length&&l3(`record larger than the file`);let r=this.usable,i=n?r-35:Math.floor((r-12)*64/255)-23;if(t<=i)return this.data.subarray(e,e+t);let a=Math.floor((r-12)*32/255)-23,o=a+(t-a)%(r-4),s=o<=i?o:a,c=new Uint8Array(t);c.set(this.data.subarray(e,e+s));let l=s,u=this.view.getUint32(e+s),d=new Set;for(;l<t;){(!u||d.has(u)||u*this.pageSize>this.data.length)&&l3(`broken overflow chain`),d.add(u);let e=(u-1)*this.pageSize,n=Math.min(r-4,t-l);c.set(this.data.subarray(e+4,e+4+n),l),l+=n,u=this.view.getUint32(e)}return c}varint(e,t=this.data){let n=0;for(let r=0;r<8;r++){let i=t[e+r];if(i===void 0&&l3(`varint past the end`),n=n*128+(i&127),i<128)return[n,r+1]}return e+8>=t.length&&l3(`varint past the end`),[n*256+t[e+8],9]}record(e){let[t,n]=this.varint(0,e);t>e.length&&l3(`record header larger than the record`);let r=[];for(let i=n;i<t;){let[t,n]=this.varint(i,e);r.push(t),i+=n}let i=new DataView(e.buffer,e.byteOffset,e.byteLength),a=[],o=t;for(let t of r)if(t===0)a.push(null);else if(t<=6){let n=[0,1,2,3,4,6,8][t];a.push(f3(e,o,n)),o+=n}else if(t===7)a.push(i.getFloat64(o)),o+=8;else if(t===8)a.push(0);else if(t===9)a.push(1);else if(t>=12){let n=(t-(t&1?13:12))/2,r=e.subarray(o,o+n);a.push(t&1?this.decoder.decode(r):r),o+=n}else l3(`reserved serial type ${t}`);return a}};function f3(e,t,n){let r=!!(e[t]&128),i=0;for(let a=0;a<n;a++)i=i*256+(r?255-e[t+a]:e[t+a]);return r?-i-1:i}var p3=class extends Error{},m3=``,h3=67108864;function g3(e){let[t]=[...e.rows(`col`)],n=JSON.parse(String(t?.values[9]??`{}`)),r=JSON.parse(String(t?.values[10]??`{}`));return{noteTypes:Object.entries(n).map(([e,t])=>({id:Number(t.id??e),name:String(t.name??e),fields:[...t.flds??[]].sort((e,t)=>e.ord-t.ord).map(e=>e.name)})),decks:new Map(Object.entries(r).map(([e,t])=>[Number(e),String(t.name??``)]))}}function _3(e){let t=new Map;for(let{values:[n,r,i]}of e.rows(`fields`)){let e=t.get(Number(n))??[];e.push({ord:Number(r),name:String(i)}),t.set(Number(n),e)}return{noteTypes:[...e.rows(`notetypes`)].map(({rowid:e,values:n})=>({id:Number(e),name:String(n[1]),fields:(t.get(Number(e))??[]).sort((e,t)=>e.ord-t.ord).map(e=>e.name)})),decks:new Map([...e.rows(`decks`)].map(({rowid:e,values:t})=>[Number(e),String(t[1]).split(m3).join(`::`)]))}}function v3(e){let{noteTypes:t,decks:n}=e.hasTable(`notetypes`)?_3(e):g3(e),r=new Map;for(let{values:t}of e.rows(`cards`)){let[,e,n,i]=t,a=Number(t[15])||Number(n),o=r.get(Number(e));(!o||Number(i)<o.ord)&&r.set(Number(e),{ord:Number(i),did:a})}let i=[];for(let{rowid:t,values:a}of e.rows(`notes`))i.push({typeId:Number(a[2]),fields:String(a[6]??``).split(m3),tags:String(a[5]??``).trim().split(/\s+/).filter(Boolean),deck:n.get(r.get(Number(t))?.did??-1)??``});return{noteTypes:t,notes:i}}function y3(e){let t=[],n=new TextDecoder,r=()=>{throw new p3(`bad media list`)},i=t=>{let n=0,i=1,a=t;for(;e[a]&128;a++,i*=128)n+=(e[a]&127)*i;return a>=e.length&&r(),[n+e[a]*i,a+1]},a=(t,n,a)=>{n>e.length&&r();for(let e=t;e<n;){let[t,o]=i(e),s=Math.floor(t/8),c=t&7;if(c===0)e=i(o)[1];else if(c===2){let[t,c]=i(o);c+t>n&&r(),a(s,c,c+t),e=c+t}else c===5?e=o+4:c===1?e=o+8:r()}};return a(0,e.length,(r,i,o)=>{if(r!==1)return;let s=``;a(i,o,(t,r,i)=>{t===1&&(s=n.decode(e.subarray(r,i)))}),t.push(s)}),t}var b3=/please update to the latest anki version/i;async function x3(e){let t=await d2(e),n=e=>t.get(e),r=(t,n)=>f2(e,t,n),i=n(`collection.anki21b`),a=n(`collection.anki21`)??n(`collection.anki2`);if(!i&&!a)throw new p3(`no collection in package`);let{noteTypes:o,notes:s}=v3(new d3(i?o3(await r(i)):await r(a)));if(!i&&s.length===1&&b3.test(s[0].fields[0]??``))throw new p3(`stub collection`);let c=n(`media`),l={};if(c){let e=await r(c);l=s3(e)?Object.fromEntries(y3(o3(e)).map((e,t)=>[String(t),e])):JSON.parse(new TextDecoder().decode(e)||`{}`)}let u=new Map(Object.entries(l).map(([e,t])=>[t,e]));return{noteTypes:o.filter(e=>s.some(t=>t.typeId===e.id)),notes:s,media:new Set(u.keys()),readMedia:async e=>{let t=u.get(e),i=t===void 0?void 0:n(t);if(!i)return null;let a=await r(i,h3);return s3(a)?o3(a,h3):a}}}var S3=`Polyglot`,C3=[`Word`,`Pronunciation`,`Meaning`,`Context`,`BaseForm`,`PartOfSpeech`,`Example`,`ExampleTranslation`,`Notes`,`Audio`,`Image`],w3=e=>e.name.startsWith(`Polyglot`)&&C3.every(t=>e.fields.includes(t)),T3=new Set([...pe,`grammar`,`sentence`,`idiom`]);function E3(e,t){let n=n=>e.fields[t.fields.indexOf(n)]??``,r=t=>e.tags.flatMap(e=>e.startsWith(`Polyglot::${t}::`)?[e.slice(t.length+12)]:[]),i=r(`Level`)[0]??``,a=e.tags.some(e=>/^Polyglot::(New|Learning|Known)$/.test(e)),o=r(`Lang`).map(e=>e.replace(/_/g,` `)),s={level:T3.has(i)&&!(i===`grammar`&&a)?i:``,base_form:z(n(`BaseForm`)),pos_info:z(n(`PartOfSpeech`)),context_meaning:z(n(`Context`)),example_translation:z(n(`ExampleTranslation`)),example_form:z(/<b>(.*?)<\/b>/i.exec(n(`Example`))?.[1]??``),...o.length&&{langs:o}};return Object.fromEntries(Object.entries(s).filter(([,e])=>e.length))}function e6(e){return{sounds:[...e.matchAll(/\[sound:([^\]]+)\]/gi)].map(e=>vd(e[1].trim())),images:[...e.matchAll(/<img\b[^>]*?\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)].map(e=>vd((e[1]??e[2]??e[3]).trim())).filter(e=>e&&!/^(https?:|data:)/i.test(e))}}var t6=/ ?([^\s[\]]+?)\[([^\]]+)\]/g,n6=e=>/[^\s[\]]\[[^\]]+\]/.test(e),r6=e=>e.replace(/<ruby\b[^>]*>([\s\S]*?)<\/ruby>/gi,(e,t)=>t.replace(/<rp\b[^>]*>[\s\S]*?<\/rp>/gi,``).replace(/([^<]*)<rt\b[^>]*>([\s\S]*?)<\/rt>/gi,(e,t,n)=>`${t.trim()}[${n.trim()}]`));function i6(e){return n6(e)?{text:e.replace(t6,`$1`),reading:e.replace(t6,`$2`)}:{text:e,reading:``}}var a6=[`word`,`meaning`,`reading`,`example`,`notes`],o6=[[`reading`,/reading|kana|furigana|hiragana|pronunciation|pinyin|romaji|ipa|発音|読み|よみ|읽기|발음/i],[`example`,/example|sentence|context|usage|esempio|ejemplo|frase|例文|例|예문/i],[`meaning`,/meaning|definition|translation|gloss|english|back|answer|significato|significado|traducci|意味|訳|뜻|의미|번역/i],[`word`,/^(word|vocab|vocabulary|expression|term|front|question|kanji|lemma|parola|palabra|単語|語彙|단어|표현)/i],[`notes`,/note|extra|comment|memo|hint|メモ|備考|메모/i]];function s6(e){let t={word:-1,meaning:-1,reading:-1,example:-1,notes:-1},n=new Set;for(let[r,i]of o6){let a=e.findIndex((e,t)=>!n.has(t)&&e.trim().toLowerCase()===r),o=a>=0?a:e.findIndex((e,t)=>!n.has(t)&&i.test(e.trim()));o>=0&&(t[r]=o,n.add(o))}let r=()=>e.findIndex((e,t)=>!n.has(t));return t.word<0&&(t.word=r(),t.word>=0&&n.add(t.word)),t.meaning<0&&(t.meaning=r(),t.meaning>=0&&n.add(t.meaning)),t}var c6=e=>e.split(/<br\s*\/?>|<\/(?:div|p|li)>/i).map(z).filter(Boolean).join(`
`),l6=/[\u3040-\u30ff]/;function u6(e,t,n=[]){let r=new Map(n.filter(w3).map(e=>[e.id,e])),i=[];for(let n of e){let e=t.get(n.typeId);if(!e)continue;let a=r.get(n.typeId),o=t=>e[t]>=0?r6(n.fields[e[t]]??``):``,s=e=>a?{text:e,reading:``}:i6(e),c=s(z(o(`word`)));if(!c.text)continue;let l=n.fields.map(e6),u={word:c.text,meaning:s(z(o(`meaning`))).text,deck:n.deck},d=s(z(o(`reading`))),f=d.reading||d.text||c.reading,p=s(z(o(`example`))).text,m=c6(o(`notes`)),h=e.example??-1,g=l.flatMap((e,t)=>t===h?[]:e.sounds)[0],ee=h>=0?l[h]?.sounds[0]:void 0,_=l.flatMap(e=>e.images)[0];a&&(u.own=E3(n,a)),f&&(u[a&&!l6.test(f)?`ipa`:`reading`]=f),p&&(u.example=p),m&&(u.notes=m),g&&(u.sound=g),ee&&p&&(u.exampleSound=ee),_&&(u.image=_),i.push(u)}return i}var d6=200,f6=0x8000000,p6=6;async function m6(e,t,n,r){let i=new Map,a=new Set,o=0,s=0,c=()=>n({done:++o,total:e.length});for(let n=0;n<e.length&&!r?.aborted;){let o=new Map,l=0;for(;n<e.length&&o.size<d6&&l<f6;){let r=e[n++],i=await t(r).catch(()=>null);i?(o.set(r,{file:oi(i,r),bytes:i}),l+=i.length):(s++,c())}let u=await ui([...new Set([...o.values()].map(e=>e.file))].filter(e=>!a.has(e))),d=[];for(let e of o){let[t,{file:n}]=e;u.has(n)||a.has(n)?(i.set(t,n),c()):d.push(e)}yi(d.map(([,{file:e}])=>e));let f=new Map;await di(d,p6,async([e,{file:t,bytes:n}])=>{if(r?.aborted)return;let o=f.get(t);o||(o=et(t,n,r).then(e=>e===`ok`,()=>!1),f.set(t,o)),await o?(i.set(e,t),a.add(t)):s++,c()})}return hi(a),{stored:i,failed:s}}var h6=()=>R()===`file`;function g6(e,t){let n=new Set;for(let r of e){for(let e of[r.sound,r.exampleSound])e&&t.has(e)&&si(e,`sound`)&&n.add(e);r.image&&t.has(r.image)&&si(r.image,`image`)&&n.add(r.image)}return[...n]}function _6(e,t){let n=t.get(e);return n||(n=fp().find(t=>t.name===e)?.id??mp(e),t.set(e,n)),n}function v6(e,t,n){let r=P(),i=w()||void 0,a=new Date().toISOString(),o=new Map,s=new Map;for(let c of e){let e=_6(c.deck||t,o),l=s.get(c.word);l?l.setIds.includes(e)||l.setIds.push(e):s.set(c.word,{word:c.word,base_form:c.word,meaning:c.meaning,meaning_lang:i,level:``,...c.reading&&{reading:c.reading},...c.ipa&&{ipa:c.ipa},...c.example&&{example:c.example},...c.notes&&{notes:c.notes},...c.sound&&n.has(c.sound)&&{audio:n.get(c.sound)},...c.exampleSound&&n.has(c.exampleSound)&&{example_audio:n.get(c.exampleSound)},...c.image&&n.has(c.image)&&{image:n.get(c.image)},setIds:[e],chats:r?[r]:[],langs:[bf()],dateAdded:a,...c.own})}let{wordbook:c,added:l,merged:u}=wo(B(),[...s.values()]);return V(c),{added:l,updated:u,setIds:[...o.values()]}}var y6={word:`anki.fWord`,meaning:`anki.fMeaning`,reading:`anki.fReading`,example:`anki.fExample`,notes:`anki.fNotes`},b6=(e,t)=>{let n=n=>e&&t[n]>=0?i6(z(e.fields[t[n]]??``)).text:``;return S(`anki.sample`,{word:n(`word`)||`—`,meaning:n(`meaning`)||`—`})};async function x6(e){y(S(`anki.reading`),`info`,2e3);let t;try{t=await x3(e)}catch(e){return console.error(`[Polyglot] Anki import:`,e),y(e instanceof p3&&e.message===`stub collection`?S(`anki.stub`):S(`anki.fail`,{msg:e instanceof Error?e.message:String(e)}),`err`,8e3),[]}let n=function(e,t){return e.map(e=>{let n=t.filter(t=>t.typeId===e.id);return{type:e,count:n.length,sample:n[0],mapping:s6(e.fields)}}).filter(e=>e.count>0)}(t.noteTypes,t.notes);return n.length?S6(e.name,t,n):(y(S(`wb.importNone`),`warn`),[])}function S6(e,t,n){return new Promise(r=>{let i=h6(),a=new AbortController,o=!1,s=document.createElement(`div`);s.className=`pg-dim`,N(s,M`
            <div class="pg-dialog pg-doc-dialog pg-deck-dialog" role="dialog" aria-modal="true">
                <h3 class="pg-doc-title">${S(`anki.title`,{file:e})}</h3>
                <div class="pg-doc-body">
                    ${n.map(({type:e,count:t,sample:n,mapping:r})=>M`
                    <fieldset class="pg-anki-type" data-type="${e.id}">
                        <legend>
                            <label><input type="checkbox" data-include checked> <b>${e.name}</b>
                            <span class="pg-anki-count">${S(`anki.notes`,{n:t})}</span></label>
                        </legend>
                        <div class="pg-anki-map">${a6.map(t=>M`
                            <label>
                                <span>${S(y6[t])}</span>
                                <select class="pg-set-select" data-target="${t}">
                                    <option value="-1">${S(`anki.none`)}</option>
                                    ${e.fields.map((e,n)=>M`<option value="${n}" ${r[t]===n&&M`selected`}>${e}</option>`)}
                                </select>
                            </label>`)}
                        </div>
                        <div class="pg-anki-sample">${b6(n,r)}</div>
                    </fieldset>`)}
                    ${i?M`<label class="pg-anki-media"><input type="checkbox" data-media checked> <span></span></label>`:M`<p class="pg-anki-hint">${S(`anki.mediaUnavailable`)}</p>`}
                    <p class="pg-anki-hint">${S(`anki.hint`)}</p>
                    <div class="pg-anki-progress" hidden></div>
                </div>
                <div class="pg-dialog-row">
                    <button class="pg-btn pg-btn-secondary" data-anki="cancel">${S(`anki.cancel`)}</button>
                    <button class="pg-btn pg-btn-primary" data-anki="import">${S(`anki.import`)}</button>
                </div>
            </div>`);let c=e=>s.querySelector(e),l=[...s.querySelectorAll(`.pg-anki-type`)],d=e=>Object.fromEntries(a6.map(t=>[t,Number(e.querySelector(`[data-target="${t}"]`)?.value??-1)])),f=()=>new Map(l.filter(e=>e.querySelector(`[data-include]`)?.checked).map(e=>[Number(e.dataset.type),d(e)])),m=()=>{let e=c(`.pg-anki-media span`);e&&(e.textContent=S(`anki.media`,{n:g6(u6(t.notes,f(),t.noteTypes),t.media).length}))};m(),s.addEventListener(`change`,e=>{let t=e.target.closest(`.pg-anki-type`);if(t){let e=n.find(e=>e.type.id===Number(t.dataset.type)),r=t.querySelector(`.pg-anki-sample`);r&&(r.textContent=b6(e?.sample,d(t))),t.classList.toggle(`pg-anki-off`,!t.querySelector(`[data-include]`)?.checked)}m()});let h=e=>{a.abort(),window.removeEventListener(`keydown`,g,!0),s.remove(),r(e)},g=e=>{e.key===`Escape`&&(e.stopPropagation(),o||h([]))};window.addEventListener(`keydown`,g,!0),s.addEventListener(`pointerdown`,e=>{e.target===s&&!o&&h([])});let ee=async()=>{let n=f();if([...n.values()].some(e=>e.word<0)){y(S(`anki.noWord`),`warn`,4e3);return}let r=u6(t.notes,n,t.noteTypes);if(!r.length){y(S(`wb.importNone`),`warn`);return}o=!0;let i=s.querySelectorAll(`input, select, [data-anki="import"]`);i.forEach(e=>{e.disabled=!0});let l=c(`.pg-anki-progress`);try{let n=new Map,i=c(`[data-media]`)?.checked?g6(r,t.media):[];if(i.length&&l){l.hidden=!1;let e=await m6(i,t.readMedia,e=>{l.textContent=S(`anki.progressMedia`,{done:e.done,total:e.total})},a.signal);if(a.signal.aborted)return;n=e.stored,e.failed&&y(S(`anki.mediaFailed`,{n:e.failed}),`warn`,6e3)}let o=v6(r,e.replace(/\.(apkg|colpkg)$/i,``),n);y(S(`anki.done`,{added:o.added,updated:o.updated,sets:o.setIds.length}),`ok`,5e3),h(o.setIds)}catch(e){p(`anki`,`import: ${u(e)}`),y(S(`anki.importFailed`,{msg:u(e)}),`err`,8e3),o=!1,i.forEach(e=>{e.disabled=!1}),l&&(l.hidden=!0)}};s.addEventListener(`click`,e=>{let t=e.target.closest(`[data-anki]`)?.dataset.anki;t===`cancel`&&h([]),t===`import`&&ee()}),document.body.append(s),c(`[data-anki="import"]`)?.focus()})}var C6=(e,t)=>{try{return new TextDecoder(t,{fatal:!0}).decode(e)}catch{return null}};function w6(e){return e[0]===255&&e[1]===254?new TextDecoder(`utf-16le`).decode(e):e[0]===254&&e[1]===255?new TextDecoder(`utf-16be`).decode(e):C6(e,`utf-8`)??(function(e){let t=0,n=0;return e.forEach((r,i)=>{r<128||(t++,(e[i-1]>=128||e[i+1]>=128)&&n++)}),n*2>t}(e)?C6(e,`euc-kr`):null)??new TextDecoder(`windows-1252`).decode(e)}var T6=new Set([...pe,`grammar`,`sentence`,`idiom`]);function E6(e,t){let n=[],r=``,i=!1;for(let a=0;a<e.length;a++){let o=e[a];o===`"`&&i&&e[a+1]===`"`?(r+=`"`,a++):o===`"`?i=!i:o===t&&!i?(n.push(r),r=``):r+=o}return n.push(r),n}function eb(e){let[t,n=``]=E6(e,`;`),[r,i=` `]=E6(e,`,`);return t.length<r.length&&!(/^\s/.test(n)&&/^\S/.test(i))}var tb=(e=``)=>e.replace(/<img[^>]*>/gi,``).replace(/\[sound:[^\]]*\]/gi,``).trim();function nb(e){let t=e.trim();return T6.has(t.toUpperCase())?t.toUpperCase():T6.has(t)?t:`A1`}var rb=[`word`,`base_form`,`meaning`,`level`,`original_form`,`context_meaning`],ib={word:[`word`,`단어`,`parola`,`palabra`],meaning:[`meaning`,`translation`,`뜻`,`의미`,`significato`,`traduzione`,`significado`,`traducción`]};function ab(e){let t=e.map(e=>e.trim().toLowerCase()),n={};for(let e of rb){let r=t.findIndex(t=>(ib[e]??[e]).includes(t));r>=0&&(n[e]=r)}if(n.word===void 0)return null;if(n.meaning===void 0){let e=Object.values(n),r=t.findIndex((t,n)=>!e.includes(n));if(t[0]!==`word`)return null;r>=0&&(n.meaning=r)}return n}function ob(e){let t=e.split(`
`).find(e=>e.trim()&&!e.startsWith(`#`))??``,n=/^#separator:tab/m.test(e)||t.includes(`	`)&&!t.startsWith(`"`),r=(n?e.split(`
`):yp(e)).filter(e=>e.trim()&&!e.startsWith(`#`)),i=r.slice(0,50),a=i.filter(eb).length>i.length/2?`;`:`,`,o=e=>(n?e.split(`	`).map(e=>e.replace(/^"|"$/g,``)):E6(e,a).map(e=>e.replace(/^'(?=[=+\-@\t])/,``))).map(tb),s=e=>n?z(e):e,c=r.length?ab(o(r[0])):null;c&&r.shift();let l=c??function(e){let t=+!!e;return{word:0,meaning:1,level:2,original_form:3+t,context_meaning:4+t}}(n),u=(e,t)=>l[t]===void 0?``:e[l[t]]??``,d=(e,t)=>s(u(e,t)),f=[];for(let e of r){let t=o(e),n=d(t,`word`),r=u(t,`meaning`);if(!n||!r)continue;let i=/Base:\s*([^<]+)/i.exec(r)?.[1],a=i?s(i).trim():void 0,c=d(t,`level`);f.push({word:n,base_form:d(t,`base_form`)||a||n,meaning:z(r).replace(/\s*Base:[^.]*$/i,``).trim(),level:c?nb(c):`A1`,original_form:d(t,`original_form`)||void 0,context_meaning:d(t,`context_meaning`)||void 0})}return f}function sb(e,t){let n=ob(e),r=t.replace(/\.(csv|txt)$/i,``);if(!n.length)return y(S(`wb.importNone`),`warn`),null;let i=mp(r),a=P(),o=B(),s=new Map(o.map(e=>[e.word,e])),c=0,l=0;for(let e of n){let t=s.get(e.word);if(t){t.setIds??=[];let e=t.setIds.includes(i);e||t.setIds.push(i);let n=co(t,bf());(so(t,a)||!e||n)&&l++;continue}let n={...e,meaning_lang:w()||void 0,setIds:[i],chats:a?[a]:[],langs:[bf()],dateAdded:new Date().toISOString()};o.push(n),s.set(e.word,n),c++}return!c&&!l?(hp(i),y(S(`wb.importNone`),`warn`),null):(V(o),y(c&&l?S(`wb.importBoth`,{added:c,updated:l,set:r}):c?S(`wb.importNew`,{n:c,set:r}):S(`wb.importUpdate`,{n:l,set:r}),`ok`,4e3),{setId:i})}function cb(){return new Promise(e=>{let t=Object.assign(document.createElement(`input`),{type:`file`,accept:`.csv,.txt,.json,.zip,.apkg,.colpkg`});t.addEventListener(`change`,async()=>{let n=t.files?.[0];if(!n)e(null);else if(/\.(apkg|colpkg)$/i.test(n.name)){let t=await x6(n);e(t.length?{setId:t.length===1?t[0]:void 0}:null)}else try{/\.(json|zip)$/i.test(n.name)?e(await c4(n)?{}:null):e(sb(w6(new Uint8Array(await n.arrayBuffer())),n.name))}catch{y(S(`wb.importFail`),`err`),e(null)}}),t.click()})}function lb(e,t){let n=cp();e.hidden=!1,N(e,n.length?M`
        <div class="pg-wb-dupes-head">
            <b>${S(`wb.dupTitle`,{n:n.length})}</b>
            <button class="pg-wb-row-btn" data-dupes="all">${S(`wb.dupMergeAll`)}</button>
            <button class="pg-wb-row-btn" data-dupes="close">${S(`wb.dupClose`)}</button>
        </div>
        <ul class="pg-wb-dupes-list">${n.map((e,t)=>M`
            <li>
                <span class="pg-wb-dupes-keep">${e[0].word}</span>
                <span class="pg-wb-dupes-rest">← ${e.slice(1).map(e=>e.word).join(`, `)}</span>
                <button class="pg-wb-row-btn" data-dupes="${t}">${S(`wb.dupMerge`)}</button>
            </li>`)}
        </ul>`:M`
        <div class="pg-wb-dupes-head">
            <span>${S(`wb.dupNone`)}</span>
            <button class="pg-wb-row-btn" data-dupes="close">${S(`wb.dupClose`)}</button>
        </div>`),e.onclick=r=>{let i=r.target.closest(`[data-dupes]`)?.dataset.dupes;if(!i)return;if(i===`close`){e.hidden=!0;return}let a=(i===`all`?n:[n[Number(i)]].filter(Boolean)).reduce((e,t)=>e+function(e){let{wordbook:t,removed:n}=is(B(),e);return n.length?(V(t),wf(n),n.length):0}(t.map(e=>e.word)),0);a&&y(S(`wb.dupMerged`,{n:a}),`ok`,3e3),t(),lb(e,t)}}var ub=e=>e.toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``).normalize(`NFC`).replace(/[^\p{L}\p{N}]/gu,``);function db(e,t){if(typeof Intl.Segmenter==`function`)try{return[...new Intl.Segmenter(t||void 0,{granularity:`word`}).segment(e)].map(e=>({text:e.segment,word:!!e.isWordLike&&!!ub(e.segment)}))}catch{}return e.split(/([\p{L}\p{M}\p{N}'’-]+)/u).filter(Boolean).map(e=>({text:e,word:!!ub(e)}))}var fb=(e,t)=>e===t||e.length>=4&&t.length>=4&&c(e,t)<=1;function pb(e,t){let n=Array.from({length:e.length+1},()=>Array(t.length+1).fill(0));for(let r=e.length-1;r>=0;r--)for(let i=t.length-1;i>=0;i--)n[r][i]=fb(e[r],t[i])?n[r+1][i+1]+1:Math.max(n[r+1][i],n[r][i+1]);let r=new Map;for(let i=0,a=0;i<e.length&&a<t.length;)fb(e[i],t[a])?(r.set(i,a),i++,a++):n[i+1][a]>=n[i][a+1]?i++:a++;return r}function mb(e,t,n){let r=db(e,n),i=db(t,n).filter(e=>e.word).map(e=>ub(e.text));if(!i.length)return r;let a=r.filter(e=>e.word),o=pb(a.map(e=>ub(e.text)),i);return a.forEach((e,t)=>{o.has(t)||(e.missed=!0)}),r}var hb=4;function gb(e){return e.flatMap(e=>(e.sounds??[]).filter(e=>e.sound&&e.score<60).map(t=>({word:e.text,sound:t}))).sort((e,t)=>e.sound.score-t.sound.score).slice(0,hb)}function _b(e,t,n){let r=db(e,n),i=t.filter(e=>e.error!==`Insertion`),a=r.filter(e=>e.word),o=pb(a.map(e=>ub(e.text)),i.map(e=>ub(e.word)));return a.forEach((e,t)=>{let n=i[o.get(t)??-1];!n||n.error===`Omission`?e.missed=!0:(e.score=Math.round(n.score),n.sounds&&(e.sounds=n.sounds),(n.error===`Mispronunciation`||n.score<60)&&(e.wrong=!0))}),r}var vb=class extends Error{kind;constructor(e,t=e){super(t),this.kind=e}};async function yb(e){try{return await e.text()}catch(e){throw Error(S(`voice.cutOff`),{cause:e})}}var bb=(e,t,n)=>new vb(`network`,t.aborted?S(`voice.noAnswer`,{s:n/1e3}):String(e?.message??e)),xb={minHz:70,maxHz:450,frameMs:30,stepMs:10,threshold:.15,silence:.01};function Sb(e,t,n={}){let{minHz:r,maxHz:i,frameMs:a,stepMs:o,threshold:s,silence:c}={...xb,...n},l=Math.round(t*a/1e3),u=Math.max(1,Math.round(t*o/1e3)),d=Math.max(2,Math.floor(t/i)),f=Math.ceil(t/r),p=new Float32Array(f+1),m=[],h=[];for(let n=0;n+l<=e.length;n+=u){let r=0;for(let t=n;t<n+l;t++)r+=e[t]*e[t];let i=Math.sqrt(r/l);h.push(i);let a=Math.min(f,e.length-n-l);m.push(i<c||a<=d?null:Cb(e,n,l,d,a,s,p,t))}return{step:u/t,hz:m,rms:h}}function Cb(e,t,n,r,i,a,o,s){for(let r=1;r<=i;r++){let i=0;for(let a=t;a<t+n;a++){let t=e[a]-e[a+r];i+=t*t}o[r]=i}let c=0;o[0]=1;for(let e=1;e<=i;e++)c+=o[e],o[e]=c?o[e]*e/c:1;for(let e=r;e<=i;e++){if(o[e]>=a)continue;for(;e+1<=i&&o[e+1]<o[e];)e++;let t=o[e-1],n=o[e],r=e+1<=i?o[e+1]:n,c=t+r-2*n;return s/(c>0?e+(t-r)/(2*c):e)}return null}var wb=16e3;async function Tb(e,t=wb){let n=new AudioContext;try{let r=await n.decodeAudioData(await e.arrayBuffer()),i=new OfflineAudioContext(1,Math.max(1,Math.ceil(r.duration*t)),t),a=i.createBufferSource();return a.buffer=r,a.connect(i.destination),a.start(),(await i.startRendering()).getChannelData(0)}finally{n.close()}}async function Eb(e){return Sb(await Tb(e),wb)}var e8=/^[a-z0-9]+$/,t8=3e4,n8=/^en-US$/i,r8=3;function i8(e,t=``){return fe(JSON.stringify({ReferenceText:e,GradingSystem:`HundredMark`,Granularity:`Phoneme`,Dimension:`Comprehensive`,EnableMiscue:!0,...n8.test(t)&&{PhonemeAlphabet:`IPA`,NBestPhonemeCount:r8}}))}var a8=e=>typeof e==`number`&&Number.isFinite(e)?e:0;function o8(e){let t=e,n=t?.NBest?.[0];if(!t||t.RecognitionStatus!==`Success`||!n)return null;let r={...n,...n.PronunciationAssessment};return{text:t.DisplayText??n.Display??``,score:a8(r.PronScore),accuracy:a8(r.AccuracyScore),fluency:a8(r.FluencyScore),completeness:a8(r.CompletenessScore),words:(n.Words??[]).map(e=>{let t={...e,...e.PronunciationAssessment},n=(e.Phonemes??[]).map(s8);return{word:e.Word??``,score:a8(t.AccuracyScore),error:t.ErrorType??`None`,...n.length&&{sounds:n}}})}}function s8(e){let t={...e,...e.PronunciationAssessment},n=e.Phoneme??``,r=t.NBestPhonemes?.[0]?.Phoneme;return{sound:n,score:a8(t.AccuracyScore),...r&&n&&r!==n&&{heard:r}}}function c8(e,t){let n=new Uint8Array(44+e.length*2),r=new DataView(n.buffer),i=(e,t)=>[...t].forEach((t,n)=>r.setUint8(e+n,t.charCodeAt(0)));return i(0,`RIFF`),r.setUint32(4,36+e.length*2,!0),i(8,`WAVE`),i(12,`fmt `),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,1,!0),r.setUint32(24,t,!0),r.setUint32(28,t*2,!0),r.setUint16(32,2,!0),r.setUint16(34,16,!0),i(36,`data`),r.setUint32(40,e.length*2,!0),e.forEach((e,t)=>r.setInt16(44+t*2,Math.max(-1,Math.min(1,e))*32767,!0)),n}async function l8(e){return c8(await Tb(e),wb)}async function u8(e,t,n,r,i){let a=`https://${e.region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=${encodeURIComponent(r)}&format=detailed`,o,s,c=se(i,t8);try{o=await fetch(a,{method:`POST`,headers:{"Ocp-Apim-Subscription-Key":e.key,"Content-Type":`audio/wav; codecs=audio/pcm; samplerate=16000`,"Pronunciation-Assessment":i8(n,r),Accept:`application/json`},body:t,signal:c}),s=o.ok?await yb(o):await o.text().catch(()=>``)}catch(e){throw i?.aborted?e:bb(e,c,t8)}if(o.status===401||o.status===403)throw new vb(`key`,`HTTP ${o.status}`);if(!o.ok){let e=s.slice(0,160);throw new vb(o.status===400&&/language|locale/i.test(e)?`language`:`other`,`HTTP ${o.status} ${e}`.trim())}let l=null;try{l=JSON.parse(s)}catch{}let u=o8(l);if(!u)throw new vb(`nothing`);return u}var d8=`https://api.openai.com/v1`,f8=6e4;function p8(e){let t=((e.voice_oa_url??``).trim()||`https://api.openai.com/v1`).replace(/\/+$/,``),n=(e.voice_oa_key??``).trim();if(n||t!==`https://api.openai.com/v1`)return{via:`direct`,url:t,key:n};if(_.stConnection)return re[we.OPENAI]?{via:`st`}:null;let r=(e.own_keys?.openai??``).trim();return r?{via:`direct`,url:t,key:r}:null}function m8(e){let t=p8(e);return t&&{route:t,sttModel:(e.pron_stt_model??``).trim()||`gpt-transcribe`,adviceModel:(e.pron_advice_model??``).trim()||`gpt-audio-1.5`}}var h8=e=>e.pron_engine===`openai`?m8(e):null,g8=e=>e.pron_advice?m8(e):null;async function _8(e,t,n){let r,i,a=se(n,f8);try{r=await fetch(e,{...t,method:`POST`,signal:a}),i=r.ok?await yb(r):await r.text().catch(()=>``)}catch(e){throw n?.aborted?e:bb(e,a,f8)}if(r.status===401||r.status===403)throw new vb(`key`,`HTTP ${r.status}`);let o=null;try{o=JSON.parse(i)}catch{}if(!r.ok){let e=o?.error?.message??i;throw r.status===400&&!i.trim()?new vb(`key`,`no key saved`):new vb(`other`,`HTTP ${r.status} ${e}`.trim().slice(0,200))}return o}var v8=(e,t)=>({url:`${e.url}${t}`,headers:e.key?{Authorization:`Bearer ${e.key}`}:{}}),y8=e=>/^gpt-(live-)?transcribe/.test(e);async function b8(e,t,n,r){let a=new FormData,o;if(e.route.via===`st`){a.append(`avatar`,new Blob([await l8(t)],{type:`audio/wav`}),`speech.wav`),a.append(`model`,e.sttModel),n&&!y8(e.sttModel)&&a.append(`language`,n.split(`-`)[0]);let s={...i()};delete s[`Content-Type`],o=await _8(`/api/openai/transcribe-audio`,{headers:s,body:a},r)}else{a.append(`file`,t,function(e){return`speech.${/ogg/.test(e)?`ogg`:/mp4|aac|m4a/.test(e)?`m4a`:/wav/.test(e)?`wav`:/mpeg|mp3/.test(e)?`mp3`:`webm`}`}(t.type)),a.append(`model`,e.sttModel),n&&a.append(y8(e.sttModel)?`languages[]`:`language`,n.split(`-`)[0]),y8(e.sttModel)||a.append(`response_format`,`json`);let i=v8(e.route,`/audio/transcriptions`);o=await _8(i.url,{headers:i.headers,body:a},r)}let s=o?.text?.trim()??``;if(!s)throw new vb(`nothing`);return s}async function x8(e,t,n,r,a,o){let s=function(e,t,n,r,i){return{model:e,modalities:[`text`],max_tokens:400,messages:[{role:`system`,content:`You coach pronunciation for someone learning ${r}. You will hear them read a text aloud. Give at most three short, concrete tips about the sounds, stress or rhythm that differ from how a native speaker would say it, naming the word each tip is about. If it already sounds natural, say so in one sentence. Give no score or number. Write in ${i}, plainly, without headings.`},{role:`user`,content:[{type:`text`,text:`The text they read: "${n}"`},{type:`input_audio`,input_audio:{data:t,format:`wav`}}]}]}}(e.adviceModel,fe(t),n,r,a),c;if(e.route.via===`st`){let t=s.messages.map(e=>({...e,content:Array.isArray(e.content)?e.content.map(e=>e.type===`input_audio`?{type:`audio_url`,audio_url:{url:`data:audio/wav;base64,${e.input_audio?.data}`}}:e):e.content}));c=await _8(`/api/backends/chat-completions/generate`,{headers:i(),body:JSON.stringify({chat_completion_source:`openai`,model:e.adviceModel,messages:t,max_tokens:s.max_tokens,stream:!1})},o)}else{let t=v8(e.route,`/chat/completions`);c=await _8(t.url,{headers:{...t.headers,"Content-Type":`application/json`},body:JSON.stringify(s)},o)}let l=c?.choices?.[0]?.message?.content,u=(typeof l==`string`?l:(l??[]).map(e=>e.text??``).join(``)).trim();if(!u)throw new vb(`other`,S(`voice.empty`));return u}var S8=15e3,C8=8e3,w8=1e3,T8=.02,E8=100;function ex(e){let t=[...e].sort((e,t)=>e-t),n=t[Math.floor(t.length/10)]??0,r=t.at(-1)??0,i=Math.max(T8,Math.min(n*2,r/2));for(let t=e.length-1;t>=0;t--)if(e[t]>i)return t;return-1}function tx(){return typeof MediaRecorder<`u`&&!!navigator.mediaDevices?.getUserMedia}async function nx({maxMs:e=S8,waitMs:t=C8,silenceMs:n=w8}={}){let r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}}),i,a,o;try{i=new MediaRecorder(r),a=new AudioContext,o=a.createAnalyser(),o.fftSize=2048,a.createMediaStreamSource(r).connect(o)}catch(e){throw r.getTracks().forEach(e=>e.stop()),a?.close(),e}let s=[];i.ondataavailable=e=>{e.data.size&&s.push(e.data)};let c=new Float32Array(o.fftSize),l=()=>(o.getFloatTimeDomainData(c),Math.sqrt(c.reduce((e,t)=>e+t*t,0)/c.length)),u=!1,d=!1,f=[],p=[],m=Date.now(),h=new Promise(e=>{i.onstop=()=>{clearInterval(ee),r.getTracks().forEach(e=>e.stop()),a?.close(),e(d||!u||!s.length?null:new Blob(s,{type:i.mimeType}))}}),g=()=>{i.state!==`inactive`&&i.stop()},ee=setInterval(()=>{let r=Date.now();f.push(l()),p.push(r);let i=ex(f);u||=i>=0,(i>=0&&r-p[i]>=n||r-m>e||!u&&r-m>t)&&g()},E8);try{i.start()}catch(e){throw clearInterval(ee),r.getTracks().forEach(e=>e.stop()),a?.close(),e}return{stop:()=>{u=!0,g()},abort:()=>{d=!0,g()},done:h,started:m}}var rx={en:[{id:`th`,ipa:[`θ`],shown:`th`,as:`think`,tip:`snd.en.th`,pairs:[[`think`,`sink`],[`thank`,`tank`],[`mouth`,`mouse`],[`path`,`pass`]],words:[`three`,`thing`,`month`,`nothing`,`birthday`]},{id:`dh`,ipa:[`ð`],shown:`th`,as:`they`,tip:`snd.en.dh`,pairs:[[`they`,`day`],[`then`,`den`],[`breathe`,`breeze`],[`those`,`doze`]],words:[`this`,`mother`,`weather`,`together`,`with`]},{id:`f`,spell:/f|ph/,ipa:[`f`],shown:`f`,as:`fan`,tip:`snd.en.f`,pairs:[[`fan`,`pan`],[`fine`,`pine`],[`coffee`,`copy`],[`fork`,`pork`]],words:[`family`,`phone`,`laugh`,`before`,`often`]},{id:`v`,spell:/v/,ipa:[`v`],shown:`v`,as:`very`,tip:`snd.en.v`,pairs:[[`very`,`berry`],[`vest`,`best`],[`van`,`ban`],[`vote`,`boat`]],words:[`voice`,`river`,`never`,`love`,`twelve`]},{id:`r`,spell:/(^|[^aeiou])r|r[aeiouy]/,ipa:[`ɹ`,`r`],shown:`r`,as:`right`,tip:`snd.en.r`,pairs:[[`right`,`light`],[`rice`,`lice`],[`road`,`load`],[`pray`,`play`]],words:[`red`,`sorry`,`train`,`around`,`wrong`]},{id:`l`,spell:/l/,ipa:[`l`],shown:`l`,as:`light`,tip:`snd.en.l`,pairs:[[`light`,`right`],[`lead`,`read`],[`glass`,`grass`],[`collect`,`correct`]],words:[`look`,`hello`,`feel`,`people`,`milk`]},{id:`z`,spell:/z/,ipa:[`z`],shown:`z`,as:`zoo`,tip:`snd.en.z`,pairs:[[`zip`,`sip`],[`rise`,`rice`],[`zest`,`jest`],[`eyes`,`ice`]],words:[`zero`,`busy`,`music`,`easy`,`size`]},{id:`zh`,spell:/[aeiou]sion|sure/,ipa:[`ʒ`],shown:`s`,as:`measure`,tip:`snd.en.zh`,pairs:[],words:[`measure`,`usually`,`vision`,`television`,`garage`]},{id:`sh`,spell:/sh|tion/,ipa:[`ʃ`],shown:`sh`,as:`she`,tip:`snd.en.sh`,pairs:[[`she`,`see`],[`ship`,`sip`],[`shoe`,`sue`],[`shell`,`sell`]],words:[`short`,`nation`,`sugar`,`fish`,`machine`]},{id:`ih`,ipa:[`ɪ`],shown:`i`,as:`ship`,tip:`snd.en.ih`,pairs:[[`ship`,`sheep`],[`live`,`leave`],[`fit`,`feet`],[`hit`,`heat`]],words:[`big`,`sit`,`busy`,`women`,`minute`]},{id:`iy`,ipa:[`i`],shown:`ee`,as:`sheep`,tip:`snd.en.iy`,pairs:[[`sheep`,`ship`],[`leave`,`live`],[`feet`,`fit`],[`seat`,`sit`]],words:[`see`,`please`,`people`,`key`,`machine`]},{id:`ae`,ipa:[`æ`],shown:`a`,as:`bad`,tip:`snd.en.ae`,pairs:[[`bad`,`bed`],[`man`,`men`],[`sat`,`set`],[`had`,`head`]],words:[`cat`,`apple`,`happy`,`black`,`ask`]},{id:`uh`,ipa:[`ʌ`],shown:`u`,as:`cup`,tip:`snd.en.uh`,pairs:[[`cup`,`cop`],[`luck`,`lock`],[`hut`,`hot`],[`color`,`collar`]],words:[`love`,`money`,`come`,`young`,`enough`]},{id:`oo`,ipa:[`ʊ`],shown:`oo`,as:`full`,tip:`snd.en.oo`,pairs:[[`full`,`fool`],[`pull`,`pool`],[`look`,`Luke`],[`should`,`shoed`]],words:[`book`,`good`,`put`,`woman`,`could`]},{id:`er`,ipa:[`ɝ`,`ɚ`],shown:`ir`,as:`bird`,tip:`snd.en.er`,pairs:[[`work`,`walk`],[`bird`,`bud`],[`hurt`,`hut`],[`first`,`fast`]],words:[`girl`,`word`,`learn`,`turn`,`early`]},{id:`ng`,spell:/ng/,ipa:[`ŋ`],shown:`ng`,as:`sing`,tip:`snd.en.ng`,pairs:[[`sing`,`sin`],[`thing`,`thin`],[`rang`,`ran`],[`wing`,`win`]],words:[`long`,`morning`,`young`,`bring`,`thinking`]}],es:[{id:`r`,spell:/[aeiouáéíóú]r(?!r)|[bcdfgkpt]r/,ipa:[`ɾ`],shown:`r`,as:`pero`,tip:`snd.es.r`,pairs:[[`pero`,`perro`],[`caro`,`carro`],[`coro`,`corro`],[`para`,`parra`]],words:[`cara`,`hablar`,`tres`,`señora`,`mujer`]},{id:`rr`,spell:/rr|^r|[nls]r/,ipa:[`r`],shown:`rr`,as:`perro`,tip:`snd.es.rr`,pairs:[[`perro`,`pero`],[`carro`,`caro`],[`corro`,`coro`],[`parra`,`para`]],words:[`rojo`,`arroz`,`correr`,`radio`,`tierra`]},{id:`l`,spell:/(?<!l)l(?!l)/,ipa:[`l`],shown:`l`,as:`pelo`,tip:`snd.es.l`,pairs:[[`pelo`,`pero`],[`cala`,`cara`],[`alma`,`arma`],[`polo`,`poro`]],words:[`luna`,`sol`,`hola`,`leche`,`papel`]},{id:`f`,spell:/f/,ipa:[`f`],shown:`f`,as:`fino`,tip:`snd.es.f`,pairs:[[`fino`,`pino`],[`foco`,`poco`],[`faro`,`paro`],[`fila`,`pila`]],words:[`familia`,`café`,`fiesta`,`feliz`,`fácil`]},{id:`x`,spell:/j|g[eiéí]/,ipa:[`x`],shown:`j`,as:`jamón`,tip:`snd.es.x`,pairs:[],words:[`jamón`,`ajo`,`gente`,`mujer`,`trabajo`]},{id:`d`,spell:/[aeiouáéíóú]d[aeiouáéíóú]|d$/,ipa:[`ð`],shown:`d`,as:`nada`,tip:`snd.es.d`,pairs:[],words:[`nada`,`todo`,`cada`,`ciudad`,`verdad`]},{id:`ny`,spell:/ñ/,ipa:[`ɲ`],shown:`ñ`,as:`año`,tip:`snd.es.ny`,pairs:[[`caña`,`cana`],[`peña`,`pena`],[`moño`,`mono`],[`uña`,`una`]],words:[`año`,`niño`,`mañana`,`España`,`señor`]},{id:`y`,spell:/ll|y[aeiouáéíóú]/,ipa:[`ʝ`,`ʎ`],shown:`ll`,as:`llamar`,tip:`snd.es.y`,pairs:[],words:[`llamar`,`yo`,`calle`,`playa`,`ella`]}],it:[{id:`double`,find:/([bcdfɡjklmnprstvzʃʎɲ])\1/u,spell:/([bcdfgjlmnpqrstvz])\1|cq/,ipa:[],shown:`ll`,as:`palla`,tip:`snd.it.double`,pairs:[[`palla`,`pala`],[`carro`,`caro`],[`fatto`,`fato`],[`nonno`,`nono`],[`sette`,`sete`]],words:[`mamma`,`tutto`,`bello`,`anno`,`piccolo`]},{id:`r`,spell:/r/,ipa:[`r`,`ɾ`],shown:`r`,as:`caro`,tip:`snd.it.r`,pairs:[[`caro`,`calo`],[`mare`,`male`],[`rana`,`lana`]],words:[`Roma`,`treno`,`amore`,`sera`,`parlare`]},{id:`gli`,spell:/gli/,ipa:[`ʎ`],shown:`gli`,as:`figlio`,tip:`snd.it.gli`,pairs:[[`figlio`,`filo`],[`moglie`,`mole`]],words:[`famiglia`,`luglio`,`aglio`,`meglio`,`voglio`]},{id:`gn`,spell:/gn/,ipa:[`ɲ`],shown:`gn`,as:`sogno`,tip:`snd.it.gn`,pairs:[[`sogno`,`sono`]],words:[`bagno`,`ogni`,`signore`,`lavagna`,`gnocchi`]},{id:`c`,spell:/[cg][ei]/,ipa:[`tʃ`,`dʒ`],shown:`ci`,as:`ciao`,tip:`snd.it.c`,pairs:[[`ci`,`chi`],[`ce`,`che`]],words:[`ciao`,`cena`,`gelato`,`amici`,`chiave`]},{id:`ts`,spell:/z/,ipa:[`ts`,`dz`],shown:`z`,as:`pizza`,tip:`snd.it.ts`,pairs:[],words:[`pizza`,`grazie`,`zio`,`piazza`,`stazione`]},{id:`v`,spell:/v/,ipa:[`v`],shown:`v`,as:`vile`,tip:`snd.it.v`,pairs:[[`vile`,`bile`],[`vado`,`bado`]],words:[`vino`,`nuovo`,`vedere`,`bravo`,`avere`]},{id:`e`,find:/ɛ/u,spell:/è/,ipa:[`ɛ`,`e`],shown:`è`,as:`caffè`,tip:`snd.it.e`,pairs:[],words:[`caffè`,`bello`,`perché`,`sette`,`tre`]}],fr:[{id:`u`,spell:/(?<![oaeqg])u/,ipa:[`y`],shown:`u`,as:`tu`,tip:`snd.fr.u`,pairs:[[`tu`,`tout`],[`vu`,`vous`],[`rue`,`roue`],[`dessus`,`dessous`]],words:[`une`,`sur`,`bus`,`musique`,`jupe`]},{id:`eu`,spell:/eu|œ/,ipa:[`ø`,`œ`],shown:`eu`,as:`peu`,tip:`snd.fr.eu`,pairs:[[`peu`,`pou`],[`feu`,`fou`],[`deux`,`doux`],[`jeu`,`joue`]],words:[`bleu`,`heure`,`sœur`,`cheveux`,`jeune`]},{id:`r`,spell:/r/,ipa:[`ʁ`],shown:`r`,as:`rire`,tip:`snd.fr.r`,pairs:[[`rire`,`lire`],[`roi`,`loi`],[`rang`,`lent`]],words:[`rouge`,`Paris`,`merci`,`très`,`bonjour`]},{id:`an`,spell:/(?<![io])[ae][nm](?![aeiouyéèêhnm])/,ipa:[`ɑ̃`],shown:`an`,as:`blanc`,tip:`snd.fr.an`,pairs:[[`lent`,`long`],[`vent`,`vont`],[`sans`,`son`],[`blanc`,`blond`]],words:[`enfant`,`temps`,`dans`,`chambre`,`France`]},{id:`on`,spell:/o[nm](?![aeiouyéèêhnm])/,ipa:[`ɔ̃`],shown:`on`,as:`bon`,tip:`snd.fr.on`,pairs:[[`bon`,`beau`],[`son`,`sot`],[`long`,`lent`]],words:[`nom`,`monde`,`maison`,`pont`,`onze`]},{id:`in`,spell:/(?:[iy]|ai|ei)[nm](?![aeiouyéèêhnm])|ien/,ipa:[`ɛ̃`],shown:`in`,as:`vin`,tip:`snd.fr.in`,pairs:[[`vin`,`vent`],[`pain`,`pan`],[`bain`,`banc`]],words:[`matin`,`cinq`,`bien`,`jardin`,`main`]},{id:`e`,spell:/^(?:le|de|ce|je|me|te|se|ne|que)$|^(?:de|re|me|le|pe|se|ve|che|ne)[bcdfgjklmnpqrstvz][aeiouyéè]/,ipa:[`ə`],shown:`e`,as:`le`,tip:`snd.fr.e`,pairs:[[`le`,`les`],[`de`,`des`],[`ce`,`ces`]],words:[`petit`,`demain`,`je`,`cheval`,`premier`]},{id:`v`,spell:/v/,ipa:[`v`],shown:`v`,as:`vous`,tip:`snd.fr.v`,pairs:[[`vous`,`bout`],[`vent`,`banc`],[`vol`,`bol`]],words:[`avec`,`voir`,`ville`,`travail`,`rêve`]}],de:[{id:`ue`,spell:/ü/,ipa:[`y`,`ʏ`],shown:`ü`,as:`Tür`,tip:`snd.de.ue`,pairs:[[`Tür`,`Tier`],[`Küste`,`Kiste`],[`Mütter`,`Mutter`],[`fühlen`,`fielen`]],words:[`über`,`grün`,`müde`,`fünf`,`Glück`]},{id:`oe`,spell:/ö/,ipa:[`ø`,`œ`],shown:`ö`,as:`schön`,tip:`snd.de.oe`,pairs:[[`schön`,`schon`],[`können`,`kennen`],[`Töchter`,`Tochter`],[`lösen`,`lesen`]],words:[`hören`,`zwölf`,`Öl`,`möchte`,`böse`]},{id:`ich`,spell:/[eiäöülnr]ch|ig$/,ipa:[`ç`],shown:`ch`,as:`ich`,tip:`snd.de.ich`,pairs:[[`Kirche`,`Kirsche`],[`mich`,`misch`]],words:[`nicht`,`Milch`,`Mädchen`,`sprechen`,`richtig`]},{id:`ach`,spell:/(?<![es])[aou]ch/,ipa:[`x`],shown:`ch`,as:`Buch`,tip:`snd.de.ach`,pairs:[[`Nacht`,`nackt`]],words:[`acht`,`machen`,`noch`,`Kuchen`,`auch`]},{id:`r`,spell:/^r|[bdfgkpt]r|r[aeiouäöü]/,ipa:[`ʁ`,`ɐ`],shown:`r`,as:`rot`,tip:`snd.de.r`,pairs:[[`Rand`,`Land`],[`Reise`,`leise`],[`rot`,`Lot`]],words:[`Brot`,`hören`,`Vater`,`Uhr`,`wir`]},{id:`long`,find:/ː/u,spell:/aa|ee|oo|ie|[aeiouäöü]h/,ipa:[],shown:`aa`,as:`Staat`,tip:`snd.de.long`,pairs:[[`Staat`,`Stadt`],[`Miete`,`Mitte`],[`Ofen`,`offen`],[`Beet`,`Bett`]],words:[`Zahl`,`Liebe`,`Boot`,`Schule`,`sehen`]},{id:`z`,spell:/z/,ipa:[`ts`],shown:`z`,as:`Zeit`,tip:`snd.de.z`,pairs:[[`Zeit`,`seit`],[`Zoll`,`soll`]],words:[`zehn`,`Zug`,`Katze`,`Platz`,`Herz`]},{id:`w`,spell:/w/,ipa:[`v`],shown:`w`,as:`Wein`,tip:`snd.de.w`,pairs:[[`Wein`,`Bein`],[`Wald`,`bald`]],words:[`Wasser`,`wie`,`Wort`,`Wetter`,`schwer`]}],ja:[{id:`long`,spell:/ー|[あかさたなはまやらわがざだばぱゃ]あ|[いきしちにひみりぎじぢびぴ]い|[うくすつぬふむゆるぐずぶぷゅ]う|[えけせてねへめれげぜでべぺ][いえ]|[おこそとのほもよろごぞどぼぽょ][うお]/,ipa:[`ː`],shown:`ー`,as:`おばあさん`,tip:`snd.ja.long`,heard:{おばあさん:[`お婆さん`],おばさん:[`叔母さん`,`伯母さん`],おじいさん:[`お爺さん`,`お祖父さん`],おじさん:[`叔父さん`,`伯父さん`],ビール:[`びーる`],ビル:[`びる`]},pairs:[[`おばあさん`,`おばさん`],[`おじいさん`,`おじさん`],[`ビール`,`ビル`]],words:[`ありがとう`,`コーヒー`,`おとうさん`,`せんせい`,`くうき`]},{id:`small-tsu`,spell:/っ/,ipa:[],shown:`っ`,as:`きって`,tip:`snd.ja.small-tsu`,heard:{きって:[`切手`],きて:[`来て`,`着て`],かっこ:[`括弧`],かこ:[`過去`],さっか:[`作家`],さか:[`坂`],おっと:[`夫`],おと:[`音`]},pairs:[[`きって`,`きて`],[`かっこ`,`かこ`],[`さっか`,`さか`],[`おっと`,`おと`]],words:[`ちょっと`,`がっこう`,`ずっと`,`いっしょ`,`きっぷ`]},{id:`n`,spell:/ん/,ipa:[`ɴ`],shown:`ん`,as:`きんえん`,tip:`snd.ja.n`,heard:{きんえん:[`禁煙`],きねん:[`記念`],たんい:[`単位`],たに:[`谷`]},pairs:[[`きんえん`,`きねん`],[`たんい`,`たに`]],words:[`ほん`,`せんせい`,`こんにちは`,`みんな`,`にほん`]},{id:`tsu`,spell:/つ/,ipa:[`ts`],shown:`つ`,as:`つき`,tip:`snd.ja.tsu`,heard:{つき:[`月`],すき:[`好き`],つる:[`鶴`],つぎ:[`次`],すぎ:[`杉`,`過ぎ`]},pairs:[[`つき`,`すき`],[`つる`,`する`],[`つぎ`,`すぎ`]],words:[`つくえ`,`なつ`,`つよい`,`いつ`,`くつ`]},{id:`voiced`,spell:/[がぎぐげござじずぜぞだぢづでどばびぶべぼ]/,ipa:[`ɡ`,`d`,`b`],shown:`が`,as:`がっこう`,tip:`snd.ja.voiced`,heard:{がっこう:[`学校`],かっこう:[`格好`,`恰好`],でんき:[`電気`],てんき:[`天気`]},pairs:[[`がっこう`,`かっこう`],[`でんき`,`てんき`]],words:[`だいがく`,`ごはん`,`ぜんぶ`,`ばしょ`,`でんわ`]},{id:`z`,spell:/[ざずぜぞ]/,ipa:[`dz`,`z`],shown:`ぞ`,as:`ぞう`,tip:`snd.ja.z`,heard:{ぞう:[`象`],じょう:[`城`,`錠`]},pairs:[[`ぞう`,`じょう`]],words:[`みず`,`かぞく`,`すずしい`,`ざっし`,`かぜ`]},{id:`pitch`,noSay:!0,ipa:[],shown:`↗↘`,as:`雨`,tip:`snd.ja.pitch`,pairs:[[`雨`,`飴`],[`箸`,`橋`]],words:[`雨`,`飴`,`箸`,`橋`,`日本`]},{id:`u`,ipa:[`ɯ`],shown:`う`,as:`うみ`,tip:`snd.ja.u`,pairs:[],words:[`うみ`,`すし`,`ふゆ`,`むずかしい`,`です`]}]},ix=e=>{let t=e.slice(0,2).toLowerCase();return Object.hasOwn(rx,t)?t:null},ax=e=>rx[ix(e)??``]??[],ox=(e,t)=>ax(e).find(e=>e.ipa.includes(t)),sx=e=>S(`snd.name`,{sound:e.shown,word:e.as}),cx=e=>S(e.tip);function lx(e){return e.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).normalize(`NFC`).replace(/[^\p{L}\p{N}\s'-]/gu,``).replace(/\s+/g,` `).trim()}function ux(e,t){let n=lx(e);return n?d(n,lx(t)):0}var dx=[{min:85,grade:`excellent`,label:`tts.perfect`},{min:65,grade:`good`,label:`tts.great`},{min:40,grade:`fair`,label:`tts.keep`},{min:0,grade:`poor`,label:`tts.tryAgain`}],fx=1e4;function px(){return!!(window.SpeechRecognition||window.webkitSpeechRecognition)}var mx=null;function hx(e){mx=e}function gx(){return mx}function _x(){mx?.abort(),mx=null}function vx(e,t,n=``){e.className=t===`idle`?`pg-pronun-result`:`pg-pronun-result pg-pronun-${t}`,e.textContent=n}function yx(e,t,n,r,i){Sx(e,t,n,mb(r,n,i),i)}var bx=(e,t,n)=>M`<span class="pg-pronun-${t}" role="button" tabindex="0" data-action="say-word" data-word="${e.text}" title="${n}">${e.text}</span>`,xx=null;function Sx(e,t,n,r,i,a){let{grade:o,label:s}=function(e){return dx.find(t=>e>=t.min)??dx[dx.length-1]}(t),c=r.filter(e=>e.word).length>1,l=ix(i),u=l?gb(r).flatMap(e=>ox(i,e.sound.sound)?.id??[]):[];l&&u.length&&xx?.(l,u),e.className=`pg-pronun-result pg-pronun-${o}`,N(e,M`
        <span class="pg-pronun-score">${t}</span>
        <span class="pg-pronun-label">${S(s)}</span>
        ${c?M`<span class="pg-pronun-words" title="${n}">${r.map(e=>e.missed?bx(e,`missed`,S(`speak.missed`)):e.wrong?bx(e,`wrong`,S(`pron.wrong`,{n:e.score??0})):e.text)}</span>`:M`<span class="pg-pronun-heard">"${n}"</span>`}
        ${a&&M`<span class="pg-pronun-sub">${S(`pron.sub`,{a:Math.round(a.accuracy),f:Math.round(a.fluency),c:Math.round(a.completeness)})}</span>`}
        ${Cx(r,i)}`)}function Cx(e,t){let n=gb(e);if(!n.length)return``;let r=n.map(e=>ox(t,e.sound.sound)).find(e=>e!==void 0);return M`<span class="pg-pronun-sounds">${n.map(({word:e,sound:t})=>M`
        <span class="pg-pronun-sound" role="button" tabindex="0" data-action="say-word" data-word="${e}" title="${S(`pron.soundTitle`,{word:e})}">
            <b>/${t.sound}/</b> ${e} <span class="pg-pronun-sound-score">${Math.round(t.score)}</span>${t.heard&&M` <span class="pg-pronun-sound-heard">${S(`pron.heardAs`,{sound:t.heard})}</span>`}
        </span>`)}</span>
        ${r&&M`<span class="pg-pronun-tip"><b>${sx(r)}</b> ${cx(r)}</span>`}`}function wx(e,t){e.dataset.active=String(t),e.textContent=t?`🔴`:`🎤`,e.title=S(t?`tts.listening`:`fl.mic`)}function Tx(e,t){if(!e||!tx()||/Android/i.test(navigator.userAgent))return()=>{};let n=nx().catch(()=>null),r=!1;return i=>{r||(r=!0,n.then(async n=>{if(!n)return;if(!i){n.abort();return}n.stop();let r=await n.done;r&&t()&&e(r)}))}}function Ex(e,t,n,r,i,a){let o=window.SpeechRecognition||window.webkitSpeechRecognition;if(!o)return vx(r,`error`,S(`tts.noRecog`)),null;let s=Object.assign(new o,{lang:eh(t),continuous:!1,interimResults:!1,maxAlternatives:3}),c=!1,l=()=>!c&&(c=!0),u=()=>document.contains(r);wx(n,!0),vx(r,`listening`,S(`tts.listening`));let d=Tx(a,u),f=e=>{e.stopPropagation(),s.abort()};n.onclick=f;let p=e=>{d(!1),vx(r,`error`,e),i?.(!1)};s.onresult=t=>{if(!u()||!l())return;let n=function(e){return Array.from(e.results[0]??[]).reduce((e,t)=>!e||t.confidence>e.confidence?t:e,void 0)?.transcript??``}(t);yx(r,ux(e,n),n.trim(),e,s.lang),d(!0),i?.(!0)},s.onerror=e=>{d(!1),l()&&u()&&(e.error===`aborted`||e.error===`no-speech`?(wx(n,!1),vx(r,`idle`)):p(e.error===`not-allowed`?S(`tts.noMic`):S(`tts.recogError`,{err:e.error})))};let m=setTimeout(()=>{l()&&(s.abort(),u()&&(p(S(`tts.noRecog`)),wx(n,!1)))},fx);return s.onaudiostart=s.onspeechstart=()=>clearTimeout(m),s.onend=()=>{clearTimeout(m),d(!1),n.onclick===f&&(n.onclick=null),wx(n,!1),u()&&l()&&p(S(`tts.noSpeech`))},s.start(),s}function e5(e,t,n){let r=window.SpeechRecognition||window.webkitSpeechRecognition;if(!r)return n([],S(`tts.noRecog`)),null;let i=Object.assign(new r,{lang:eh(e),continuous:!1,interimResults:!1,maxAlternatives:5}),a=!1,o=(e,r)=>{a||(a=!0,clearTimeout(c),wx(t,!1),t.onclick===s&&(t.onclick=null),document.contains(t)&&n(e,r))},s=e=>{e.stopPropagation(),i.abort()};wx(t,!0),t.onclick=s,i.onresult=e=>o(Array.from(e.results[0]??[],e=>e.transcript.trim()).filter(Boolean)),i.onerror=e=>o([],e.error===`aborted`||e.error===`no-speech`?void 0:e.error===`not-allowed`?S(`tts.noMic`):S(`tts.recogError`,{err:e.error})),i.onend=()=>o([]);let c=setTimeout(()=>{i.abort(),o([],S(`tts.noRecog`))},fx);i.onaudiostart=i.onspeechstart=()=>clearTimeout(c);try{i.start()}catch(e){return o([],S(`tts.recogError`,{err:e instanceof Error?e.message:String(e)})),null}return i}var t5=tx,n5={key:`pron.errKey`,network:`pron.errNetwork`,language:`pron.errLang`,nothing:`tts.noSpeech`,other:`pron.errOther`},r5=e=>e instanceof vb?S(n5[e.kind],{msg:e.message}):e instanceof DOMException&&(e.name===`NotAllowedError`||e.name===`NotFoundError`)?S(`tts.noMic`):S(`pron.errOther`,{msg:String(e.message??e)}),i5=e=>{e instanceof vb&&e.kind===`nothing`||e instanceof DOMException&&e.name===`NotAllowedError`||p(`voice`,`pronunciation check: ${String(e.message??e)}`)};function a5(e,t,n,r,i){let a=document.createElement(`span`);a.className=`pg-pronun-advice`;let o=Object.assign(document.createElement(`button`),{type:`button`,className:`pg-pronun-advice-btn`,textContent:`🗣 ${S(`pron.advice`)}`});a.append(o),e.append(a),o.addEventListener(`click`,async e=>{e.stopPropagation(),o.remove(),a.textContent=S(`pron.adviceWait`);try{let e=await x8(r.cfg,await l8(t),n,r.studyLang,r.nativeLang,i);a.textContent=e}catch(e){if(i.aborted)return;i5(e),a.textContent=r5(e)}})}function o5(e,t,n,r,i,a,o,s){let c=Em(t);if(!c&&n.kind===`azure`)return vx(i,`error`,S(`pron.errLang`)),null;let l=()=>document.contains(i),u=new AbortController,d=!1,f=null;wx(r,!0),vx(i,`listening`,S(`tts.listening`));let p=e=>{e.stopPropagation(),f?.stop()};r.onclick=p;let m=()=>{r.onclick===p&&(r.onclick=null),wx(r,!1)};return(async()=>{try{if(f=await nx(),d){f.abort();return}let r=await f.done;if(m(),d||!l())return;if(!r){vx(i,`idle`);return}if(vx(i,`listening`,S(`pron.assessing`)),n.kind===`azure`){let t=await u8(n.cfg,await l8(r),e,c??``,u.signal);if(!l()||d)return;Sx(i,Math.round(t.score),t.text,_b(e,t.words,c??``),c??``,t)}else{let a=await b8(n.cfg,r,c??``,u.signal);if(!l()||d)return;yx(i,ux(e,a),a,e,c??eh(t))}o&&a5(i,r,e,o,u.signal),s?.(r),a?.(!0)}catch(e){if(d||(m(),!l()))return;i5(e),vx(i,`error`,r5(e)),a?.(!1)}})(),{abort:()=>{d=!0,f?.abort(),u.abort(),m(),vx(i,`idle`)}}}var s5=()=>tx()&&M`
    <button type="button" class="pg-hear-mic" title="${S(`hear.mic`)}" aria-label="${S(`hear.mic`)}">🎤</button>`,c5=()=>tx()&&M`<div class="pg-hear-row" aria-live="polite" hidden></div>`;function l5(e,t){let n=e.querySelector(`.pg-hear-mic`),r=e.querySelector(`.pg-hear-row`);if(!n||!r)return;let i=null,a=null,o=e=>{r.hidden=!e,N(r,M`${e}`)},s=e=>{n.dataset.active=String(e),n.textContent=e?`🔴`:`🎤`},c=async()=>{if(n.dataset.active===`true`){i?.stop();return}_x(),w0();let e=!1,t={abort:()=>{e=!0,i?.abort()}};hx(t),s(!0),o(S(`tts.listening`));let r=``;a=null;try{i=await nx(),e&&i.abort(),!(a=await i.done)&&!e&&(r=S(`tts.noSpeech`))}catch{r=S(`tts.noMic`)}i=null,gx()===t&&hx(null),s(!1),o(a?M`
            <button type="button" class="pg-text-btn" data-hear="model">▶ ${S(`hear.model`)}</button>
            <button type="button" class="pg-text-btn" data-hear="mine">▶ ${S(`hear.mine`)}</button>
            <button type="button" class="pg-text-btn" data-hear="again">🎤 ${S(`hear.again`)}</button>`:r)};n.addEventListener(`click`,()=>void c()),r.addEventListener(`click`,e=>{switch(e.target.closest(`[data-hear]`)?.dataset.hear){case`model`:t();break;case`mine`:a&&T0(a);break;case`again`:c()}})}var u5=(...e)=>H().some(t=>e.includes(t.word)),d5=e=>M`${e.split(`
`).map((e,t)=>M`${t>0&&dr(`<br>`)}${e}`)}`,f5=(e,t,n)=>M`
    <div class="pg-word-detail-header"><h2>${e}</h2>${n}${t}</div>`,p5=(e,t,n=!1)=>(t||n)&&M`
    <div class="pg-grammar-section"><span class="pg-g-label">${e}</span>${t??``}</div>`;function m5(e,t){return M`
        <button class="pg-btn pg-btn-primary pg-btn-full pg-detail-save" ${e&&M`disabled`}>
            ${e?S(`det.saved`):t}
        </button>`}var h5=()=>M`<button class="pg-detail-ignore" title="${S(`wb.ignoreTip`)}">${S(`det.ignore`)}</button>`;function g5(e,t,n){let r=[...new Set(t.map(e=>e?.trim()).filter(e=>!!e))],i=e.querySelector(`.pg-detail-ignore`);i?.addEventListener(`click`,async()=>{let t=B().find(e=>r.includes(e.word))?.word;(!t||await b(S(`det.ignoreSaved`,{word:t}),{yes:S(`wb.ignore`)}))&&i.isConnected&&(n.ignore(r),_x(),N(e,M`<div class="pg-empty-hint">${S(`det.ignored`)}</div>`))})}function _5(e,t,n){let r=e.querySelector(`.pg-detail-save`);r?.addEventListener(`click`,()=>{n.save(t),r.textContent=S(`det.saved`),r.disabled=!0},{once:!0})}var v5=M`
    <div class="pg-detail-skeleton">
        <div class="pg-skeleton pg-detail-skeleton-title"></div>
        <div class="pg-skeleton"></div><div class="pg-skeleton"></div>
        <div class="pg-skeleton"></div><div class="pg-skeleton"></div>
        <div class="pg-skeleton pg-detail-skeleton-button"></div>
    </div>`;function y5(e,t,n,r){N(e,M`
        ${f5(t,dr(``))}
        <div class="pg-error-msg">${S(`det.failed`)} ${n}</div>
        <button class="pg-btn pg-btn-secondary pg-btn-full pg-detail-retry">${S(`det.retry`)}</button>`),e.querySelector(`.pg-detail-retry`)?.addEventListener(`click`,()=>r.lookup(t))}function b5(e,t,n){var r;let i=t.base_form?.trim()||t.word,a=H().find(e=>e.word===i||e.word===t.word),o=x(),s=st(o.language,t.word,o.dict_url_custom),c=mv(t)??(a&&mv(a));N(e,M`
        ${f5(hv(t.word,c),M`<span class="pg-level-badge level-${ie(t.level)}">${oe(t.level)}</span>`,M`
            ${s&&M`<a href="${s}" target="_blank" rel="noopener" class="pg-icon-btn pg-dict-btn" title="${S(`tap.lookUp`)}">📖</a>`}
            ${iv({saved:!!a?.audio,label:S(`wb.listen`)})}
            ${s5()}`)}
        ${c5()}
        <div class="pg-word-meta">
            <span class="pg-meta-base">${t.base_form?hv(t.base_form,c):``}</span>
            <span class="pg-meta-pos">${t.pos_info??``}</span>
        </div>
        <div class="pg-word-meaning">${t.meaning}</div>
        ${(a?.seen??0)>0&&M`<div class="pg-det-seen">${S(`det.seen`,{n:a?.seen??0})}</div>`}
        ${a?.image&&M`<img class="pg-word-img" src="${at(a.image)}" alt="">`}
        ${(t.word_family?.length??0)>0&&M`
        <div class="pg-det-family">
            <span class="pg-det-family-label">${S(`det.wordFamily`)}</span>
            <div class="pg-det-family-chips">${t.word_family?.map(e=>M`
                <button class="pg-det-family-chip" data-word="${e.form}" title="${e.meaning}">
                    <span class="pg-det-family-form">${e.form}</span>
                    <span class="pg-det-family-pos">${e.pos}</span>
                </button>`)}
            </div>
        </div>`}
        ${a&&(r=a.notes,M`
        <div class="pg-det-notes-wrap">
            <div class="pg-det-notes-header">
                <span class="pg-det-notes-label">${S(`wb.noteLabel`)}</span>
                <button class="pg-icon-btn pg-det-note-edit" title="${S(`wb.noteTitle`)}">📝</button>
            </div>
            <div class="${r?`pg-det-notes-text`:`pg-det-notes-empty`}">${r||S(`wb.noteEmpty`)}</div>
            <div class="pg-wb-note-editor" hidden></div>
        </div>`)}
        ${m5(!!a,S(`det.addWord`))}
        ${h5()}`);let l=()=>C0(i,T(),{audio:a?.audio,keep:a&&{word:a.word,field:`audio`}});e.querySelector(`.pg-speak-btn`)?.addEventListener(`click`,l),l5(e,l),e.querySelector(`.pg-det-family-chips`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-word]`)?.dataset.word;t&&n.lookup(t)}),e.querySelector(`.pg-det-note-edit`)?.addEventListener(`click`,()=>bv({editor:e.querySelector(`.pg-det-notes-wrap .pg-wb-note-editor`),preview:e.querySelector(`.pg-det-notes-wrap > :is(.pg-det-notes-text, .pg-det-notes-empty)`),onSaved:()=>{_x(),b5(e,t,n)}},a?.word??i)),a||_5(e,t,n),g5(e,[t.word,t.base_form,a?.word],n)}function x5(e,t,n){let r=u5(t.pattern);N(e,M`
        ${f5(t.pattern,M`<span class="pg-level-badge level-grammar">${S(`det.gram`)}</span>`)}
        ${p5(S(`det.meaning`),t.meaning,!0)}
        ${p5(S(`det.structure`),t.structure,!0)}
        ${p5(S(`det.words`),t.words_used,!0)}
        ${m5(r,S(`det.addGram`))}`),r||_5(e,{word:t.pattern,base_form:t.pattern,meaning:t.meaning||``,level:`grammar`,pos_info:[t.structure,t.words_used].filter(Boolean).join(` · `)},n)}function S5(e,t,n){let r=t.base_form||t.phrase,i=u5(r);N(e,M`
        ${f5(t.phrase,M`<span class="pg-level-badge level-idiom">${S(`det.idiom`)}</span>`)}
        ${r!==t.phrase&&p5(S(`det.baseForm`),r)}
        ${p5(S(`det.meaning`),t.meaning,!0)}
        ${p5(S(`det.context`),t.context_meaning)}
        ${m5(i,S(`det.addToWb`))}
        ${h5()}`),g5(e,[t.phrase,r],n),i||_5(e,{word:t.phrase,base_form:r,meaning:t.meaning,level:`idiom`,context_meaning:t.context_meaning},n)}function C5(e,t,n){if(!t)N(e,M`<div class="pg-empty-hint">${d5(S(`det.hint`))}</div>`);else switch(t.type){case`loading`:N(e,v5);break;case`error`:y5(e,t.word,t.message,n);break;case`word`:b5(e,t.data,n);break;case`grammar`:x5(e,t.data,n);break;case`idiom`:S5(e,t.data,n)}}var w5=150,T5=2,q=f1(),E5=[...ge,`sentence`],e7=[`new`,`learning`,`known`];function t7(){let e={new:0,learning:0,known:0};for(let t of H())W(t)&&e[e1(t)]++;return e}var J=null,n7=!1,r7=-1,i7=(e,{missed:t,status:n,noSound:r})=>M`
    <div class="pg-run-bar pg-wb-reanalysis-bar" hidden></div>
    <div class="pg-run-bar pg-wb-sound-bar" hidden></div>

    <div class="pg-wb-search-row">
        <input type="search" class="pg-wb-search-inp" placeholder="${S(`wb.searchPh`)}" value="${q.query}" aria-label="${S(`wb.searchPh`)}">
        <button class="pg-wb-search-clear" data-action="clear-search" title="${S(`wb.clearSearch`)}" ${!q.query&&M`hidden`}>✕</button>
    </div>

    <div class="pg-wb-filters">
        <div class="pg-filter-pills">${E5.map(e=>M`
            <button class="pg-filter-pill ${q.level===e&&`active`}" data-action="level" data-level="${e}">
                ${e===`all`?S(`wb.filterAll`):oe(e)}
            </button>`)}
            ${(t>0||q.missed)&&M`
            <button class="pg-filter-pill pg-filter-missed ${q.missed&&`active`}" data-action="missed" title="${S(`wb.missedTip`)}">
                ${S(`wb.missed`,{n:t})}
            </button>`}
            ${((r??0)>0||q.noSound)&&M`
            <button class="pg-filter-pill ${q.noSound&&`active`}" data-action="no-sound" title="${S(`snd.noSoundTip`)}">
                ${S(`snd.noSound`,{n:r??0})}
            </button>`}
        </div>
        <div class="pg-wb-set-row">
            <select class="pg-set-select pg-status-select" aria-label="${S(`wb.allStatus`)}">
                <option value="all">${S(`wb.allStatus`)}</option>
                ${e7.map(e=>M`<option value="${e}" ${q.status===e&&M`selected`}>${S(`wb.status.${e}`)} ${n[e]}</option>`)}
            </select>
            <select class="pg-set-select" aria-label="${S(`wb.allSets`)}">
                <option value="all">${S(`wb.allSets`)}</option>
                ${e.map(e=>M`<option value="${e.id}" ${q.setId===e.id&&M`selected`}>${e.name}</option>`)}
            </select>
            <button class="pg-icon-btn" data-action="new-set" title="${S(`wb.newSetTitle`)}"><i class="fa-solid fa-plus"></i></button>
        </div>
    </div>

    <div class="pg-wb-count-row">
        <span class="pg-wb-count"></span>
        <span class="pg-wb-sel-count" hidden></span>
        <button class="pg-wb-row-btn pg-wb-row-btn-danger pg-wb-when-selected" data-action="delete-selected" hidden>${S(`wb.delete`)}</button>
        <button class="pg-wb-row-btn pg-wb-when-selected" data-action="reanalyse-selected" hidden>${S(`wb.reanalyse`)}</button>
        <button class="pg-wb-row-btn pg-wb-when-selected" data-action="known-selected" title="${S(`wb.markKnown`)}" hidden>${S(`wb.toKnown`)}</button>
        <button class="pg-wb-row-btn pg-wb-when-selected" data-action="ignore-selected" title="${S(`wb.ignoreTip`)}" hidden>${S(`wb.ignore`)}</button>
        ${r!==null&&M`
        <button class="pg-wb-row-btn pg-wb-when-selected" data-action="sounds-selected" title="${S(`snd.makeTip`)}" hidden>${S(`snd.make`)}</button>`}
        <span class="pg-wb-count-spacer"></span>
        <button class="pg-wb-row-btn" data-action="dupes" title="${S(`wb.dupFindTip`)}">${S(`wb.dupFind`)}</button>
        <button class="pg-wb-row-btn" data-action="select-all">${S(`wb.selectAll`)}</button>
    </div>
    <div class="pg-wb-dupes" hidden></div>

    <div class="pg-wb-list"></div>

    ${e.length>0&&M`
    <div class="pg-set-manager">
        <div class="pg-set-manager-title">${S(`wb.manageSets`)}</div>
        ${e.map(e=>M`
        <div class="pg-set-row">
            <span class="pg-set-name">${e.name}</span>
            <button class="pg-icon-btn pg-set-del" data-action="delete-set" data-id="${e.id}" title="${S(`wb.deleteSet`)}">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>`)}
    </div>`}`,a7=e=>e.querySelector(`.pg-wb-list`);function o7(e){let t=a7(e);if(!t)return;let n=Ey(t).length,r=Ty(t).length,i=e.querySelector(`.pg-wb-count`),a=e.querySelector(`.pg-wb-sel-count`);i&&(i.hidden=n>0),a&&(a.hidden=n===0,a.textContent=S(`wb.nSelected`,{n,total:r})),e.querySelectorAll(`.pg-wb-when-selected`).forEach(e=>{e.hidden=n===0});let o=e.querySelector(`[data-action="select-all"]`);o&&(o.textContent=S(r>0&&n===r?`wb.deselectAll`:`wb.selectAll`))}function s7(e){let t=a7(e);if(!t)return;let n=xy(t,{filter:q,sets:fp(),refresh:()=>f7(e),onSelect:()=>o7(e),onEdited:t=>{J===e&&(t||n7&&!by(e))&&f7(e)}}),r=e.querySelector(`.pg-wb-count`),i=[xf()&&Cf()?T():``,P()&&yf()&&vf()===`chat`?S(`wb.scopeChat`):``].filter(Boolean);r instanceof HTMLElement&&(r.title=r.textContent=[Sy(n,q),...i].join(` · `)),o7(e)}var c7={"clear-search":e=>{q.query=``,f7(e)},dupes:e=>{let t=e.querySelector(`.pg-wb-dupes`);t&&lb(t,()=>yy(e,()=>s7(e)))},missed:e=>{q.missed=!q.missed,f7(e)},"no-sound":e=>{q.noSound=!q.noSound,f7(e)},level:(e,t)=>{q.level=t.dataset.level??`all`,q.pos=``,f7(e)},"new-set":async e=>{let t=(await bt(S(`wb.newSet`),{hint:S(`wb.newSetHint`)}))?.trim();t&&(mp(t),f7(e))},"select-all":e=>{let t=a7(e);if(!t)return;let n=Ty(t);e2(t,new Set(Ey(t).length===n.length?[]:n)),o7(e)},"delete-selected":async e=>{let t=a7(e),n=t?Ey(t):[];n.length&&await b(S(`wb.delConfirm`,{n:n.length}),{yes:S(`wb.delSetBtn`)})&&(Tf(n),f7(e))},"known-selected":async e=>{let t=a7(e),n=t?Ey(t):[];n.length&&(n.length>T5&&!await b(S(`wb.knownConfirm`,{n:n.length}),{yes:S(`wb.toKnown`)})||(ep(n,!0),f7(e)))},"ignore-selected":async e=>{let t=a7(e),n=new Set(H().filter(W).map(e=>e.word)),r=(t?Ey(t):[]).filter(e=>n.has(e));r.length?await b(S(`wb.ignoreConfirm`,{n:r.length}),{yes:S(`wb.ignore`)})&&(tp(r),f7(e)):y(S(`wb.ignoreNone`),`info`)},"reanalyse-selected":e=>{let t=a7(e),n=t?Ey(t):[];n.length&&wm({bar:()=>J?.querySelector(`.pg-wb-reanalysis-bar`)??null,words:n,confirm:!0,onDone:()=>{J&&(by(J)?n7=!0:s7(J))}})},"sounds-selected":e=>{let t=a7(e),n=t?Ey(t):[];n.length&&e_({bar:()=>J?.querySelector(`.pg-wb-sound-bar`)??null,words:n,onDone:m7})},"delete-set":async(e,t)=>{let n=t.dataset.id??``,r=fp().find(e=>e.id===n)?.name??``;await b(S(`wb.delSet`,{name:r}),{yes:S(`wb.delSetBtn`)})&&(hp(n),q.setId===n&&(q.setId=`all`),f7(e))}};function l7(e){e.addEventListener(`click`,t=>{let n=t.target.closest(`[data-action]`);n&&!n.closest(`.pg-wb-list`)&&c7[n.dataset.action??``]?.(e,n)});let t;e.addEventListener(`input`,n=>{let r=n.target;if(!r.classList.contains(`pg-wb-search-inp`))return;q.query=r.value;let i=e.querySelector(`.pg-wb-search-clear`);i&&(i.hidden=!q.query),clearTimeout(t),t=setTimeout(()=>yy(e,()=>s7(e)),w5)}),e.addEventListener(`change`,t=>{let n=t.target;n.closest(`.pg-wb-list`)||(n.classList.contains(`pg-status-select`)?(q.status=n.value,f7(e)):n.classList.contains(`pg-set-select`)&&(q.setId=n.value,f7(e)))})}var u7=new WeakSet;function d7(e){a7(e)||(q.query=``);let t=a7(e),n=t?.scrollTop??0,r=e.closest(`.pg-nav-view`),i=r?.scrollTop??0;J=e,n7=!1,r7=tu(),N(e,i7(fp(),function(){let e=H();return{missed:e.filter(t1).length,status:t7(),noSound:og()?e.filter(va).length:null}}())),xm.forEach(e=>e()),u7.has(e)||(l7(e),u7.add(e));let a=a7(e);(function(e,t){let n=e&&py.get(e);n&&t&&py.set(t,n)})(t,a),s7(e),a&&(a.scrollTop=n),r&&(r.scrollTop=i)}var f7=e=>yy(e,()=>d7(e));function p7(){J&&d7(J)}function m7(){if(!J)return;if(by(J)){n7=!0;return}let e=a7(J),t=new Set(e?Ey(e):[]);J.contains(document.activeElement)&&document.activeElement?.classList.contains(`pg-wb-search-inp`)||J.querySelector(`.pg-wb-dupes:not([hidden])`)?s7(J):d7(J);let n=a7(J);t.size&&n&&(e2(n,t),o7(J))}function h7(){tu()!==r7&&m7()}async function g7(){let e=await cb();e&&(e.setId&&(q.setId=e.setId),p7())}function _7(e){if(!e.meaning_lang){let t=x();e.meaning_lang=t.native_lang===`custom`?t.native_lang_custom?.slice(0,10)||`custom`:t.native_lang??`en`}_p(e)&&m7()}var v7={subject:`pg-deep-role-subj`,verb:`pg-deep-role-verb`,auxiliary:`pg-deep-role-verb`,object:`pg-deep-role-obj`,complement:`pg-deep-role-comp`,modifier:`pg-deep-role-mod`,conjunction:`pg-deep-role-conj`,particle:`pg-deep-role-part`,article:`pg-deep-role-art`,preposition:`pg-deep-role-prep`,pronoun:`pg-deep-role-pron`},y7={gap:8,charWidth:8.5,chipPadding:16,minChip:36,top:4,lane:14};function b7(e){let t=e.map(e=>Math.max(String(e.text??``).length*y7.charWidth+y7.chipPadding,y7.minChip)),n=[],r=0;for(let e of t)n.push(r+e/2),r+=e+y7.gap;let i=Math.max(0,r-y7.gap),a=e.map((e,t)=>({from:t,to:e.head_idx??-1,label:e.dep_label??``})).filter(t=>t.to>=0&&t.to<e.length&&t.to!==t.from).sort((e,t)=>Math.abs(e.from-e.to)-Math.abs(t.from-t.to)),o=y7.top+a.length*y7.lane+6;return{width:i,height:o,paths:a.map((e,t)=>{let r=n[e.from],i=n[e.to],a=o-y7.top-t*y7.lane,s=a-y7.lane*1.2;return{d:`M${r},${a} Q${(r+i)/2},${s} ${i},${a}`,labelX:(r+i)/2,labelY:s-2,label:e.label,forward:e.from<e.to}})}}var x7=0;function S7(e){let{width:t,height:n,paths:r}=b7(e);if(!r.length)return dr(``);let i=`pg-deep-arrow-${++x7}`;return M`
        <div class="pg-deep-arc-wrap">
            <svg class="pg-deep-arcs" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="true">
                <defs>
                    <marker id="${i}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                        <path d="M1 1L7 4L1 7" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </marker>
                </defs>
                ${r.map(e=>M`
                <g class="${e.forward?`pg-deep-arc-fwd`:`pg-deep-arc-back`}">
                    <path d="${e.d}" marker-end="url(#${i})"/>
                    ${e.label&&M`<text x="${e.labelX}" y="${e.labelY}" text-anchor="middle">${e.label}</text>`}
                </g>`)}
            </svg>
        </div>`}function C7(e){let t=e.tokens??[],n=e.grammar??[];return M`
        <div class="pg-deep-result">
            ${S7(t)}
            <div class="pg-deep-tokens">${t.map((e,t)=>M`
                <span class="pg-deep-token ${v7[e.role]??`pg-deep-role-mod`}" data-idx="${t}" title="${e.note??``}">
                    <span class="pg-deep-token-text">${e.text}</span>
                    <span class="pg-deep-token-label">${e.label}</span>
                </span>`)}
            </div>
            ${n.length>0&&M`
            <div class="pg-deep-grammar">${n.map(e=>M`
                <div class="pg-deep-gram-item">
                    <span class="pg-deep-gram-point">${e.point}</span>
                    <span class="pg-deep-gram-exp">${e.explanation}</span>
                </div>`)}
            </div>`}
            ${e.summary&&M`<div class="pg-deep-summary">${e.summary}</div>`}
        </div>`}var w7=M`
    <div class="pg-deep-skeleton">
        <div class="pg-skeleton"></div><div class="pg-skeleton"></div><div class="pg-skeleton"></div>
        <div class="pg-skeleton"></div><div class="pg-skeleton"></div>
    </div>`,T7=e=>typeof e==`string`?e:``,E7=e=>C(e)&&Array.isArray(e.tokens)?{...e,tokens:e.tokens.filter(e=>C(e)&&typeof e.text==`string`),grammar:(Array.isArray(e.grammar)?e.grammar:[]).filter(e=>C(e)&&typeof e.point==`string`).map(e=>({point:e.point,explanation:T7(e.explanation)})),summary:T7(e.summary)}:null,e9=new WeakMap;function t9(e){e9.get(e)?.abort()}async function n9(e,t,n){if(n.disabled)return;t9(t);let r=new AbortController;e9.set(t,r);let i=t.querySelector(`.pg-deep-area`);i||(i=Object.assign(document.createElement(`div`),{className:`pg-deep-area`}),t.querySelector(`.pg-tap-bubble-inner`)?.appendChild(i));let a=n.innerHTML;n.disabled=!0,n.setAttribute(`aria-busy`,`true`),N(n,M`<i class="fa-solid fa-spinner fa-spin"></i>`),N(i,w7);try{let{data:t}=await _e.json({prompt:an(e,T(),w()),signal:r.signal,accept:E7});r.signal.aborted||N(i,C7(t))}catch(e){r.signal.aborted||N(i,M`<div class="pg-deep-error">${S(`tap.deepFailed`)} (${u(e)})</div>`)}finally{n.innerHTML=a,n.disabled=!1,n.removeAttribute(`aria-busy`)}}var r9=M`
    <div class="pg-tap-bubble-inner pg-tap-loading">
        <div class="pg-tap-skeleton">
            <div class="pg-skeleton"></div><div class="pg-skeleton"></div><div class="pg-skeleton"></div>
        </div>
    </div>`,i9=e=>M`
    <div class="pg-tap-bubble-inner pg-tap-error"><span>${S(`tap.failed`,{msg:e})}</span></div>`,a9=(e,t)=>M`
    <span class="pg-tap-verb-chip">
        <b>${e.form}</b><span class="pg-tap-verb-arrow">→</span>${hv(e.base,mv(e))}
        <span class="pg-tap-verb-meaning">${e.meaning}</span>
        <button class="pg-tap-conj-btn" data-action="conjugate" data-verb="${t}" title="${S(`wb.conjTable`)}">📊</button>
        <button class="pg-tap-save-btn" data-action="save-verb" data-verb="${t}" title="${S(`wb.addWord`)}">＋</button>
    </span>`;function o9({translation:e,literal:t,key_verbs:n=[]}){return M`
        <div class="pg-tap-bubble-inner">
            <div class="pg-tap-translation">${e}</div>
            ${t&&t!==e&&M`<div class="pg-tap-literal">${t}</div>`}
            ${n.length>0&&M`<div class="pg-tap-verbs">${n.map(a9)}</div>`}
            <div class="pg-tap-actions">
                <button class="pg-tap-deep" data-action="deep" title="${S(`tap.deepTitle`)}">${S(`tap.deep`)}</button>
                <button class="pg-tap-save-sentence" data-action="save-sentence" title="${S(`tap.saveSentenceTitle`)}">${S(`tap.saveSentence`)}</button>
                <button class="pg-tap-close" data-action="close" title="${S(`tap.close`)}" aria-label="${S(`tap.close`)}"></button>
            </div>
        </div>`}function s9(e,t){e.textContent=t,e.disabled=!0}async function c9(e,t){let n=e.base||e.form,r=await vr(n,T()).catch(()=>null);_7({word:e.form,base_form:n,meaning:e.meaning,level:e.level??``,reading:pv(e),conj_cache:r??void 0}),s9(t,S(`tap.saved`))}function l9(e,t,n){let r=n.key_verbs??[];e.addEventListener(`click`,i=>{let a=i.target.closest(`button[data-action]`);if(!a)return;i.stopPropagation();let o=r[Number(a.dataset.verb)];switch(a.dataset.action){case`close`:u9(e);break;case`conjugate`:o&&Ep(o.base,T(),{ai:_e,getLang:T,getNativeLang:w});break;case`save-verb`:o&&c9(o,a);break;case`save-sentence`:_7({word:t.trim().slice(0,300),base_form:``,meaning:n.translation,level:`sentence`}),s9(a,S(`wb.saved`));break;case`deep`:n9(t,e,a)}})}function u9(e){t9(e),e.remove()}function d9({textEl:e,anchorEl:t,sentence:n},r){let i=e.querySelector(`.pg-tap-bubble`);if(i&&(u9(i),r.kind===`loading`&&i.dataset.sentence===n))return!1;let a=Object.assign(document.createElement(`div`),{className:`pg-tap-bubble`});switch(a.dataset.sentence=n,r.kind){case`loading`:N(a,r9);break;case`error`:N(a,i9(r.message));break;case`result`:N(a,o9(r.result)),l9(a,n,r.result)}return t?.parentNode===e?t.after(a):e.appendChild(a),!0}var f9=e=>b_(y_(e));function p9(e,t=!1,n=Date.now()){let r=f9(n),i=yl(),a=i.find(e=>e.d===r)??{d:r,n:0,r:0,a:0},o={...a,n:a.n+ +!!e.wasNew,r:a.r+ +!e.wasNew,a:a.a+ +!!e.forgot};iu({days:[...i.filter(e=>e.d!==r),o]},t)}function m9(e=1,t=Date.now()){let n=f9(t),r=yl(),i=r.find(e=>e.d===n)??{d:n,n:0,r:0,a:0};iu({days:[...r.filter(e=>e.d!==n),{...i,o:(i.o??0)+e}]},!0)}function h9(e=1,t=Date.now()){let n=f9(t),r=yl(),i=r.find(e=>e.d===n)??{d:n,n:0,r:0,a:0};iu({days:[...r.filter(e=>e.d!==n),{...i,o:(i.o??0)+e,p:(i.p??0)+e}]},!0)}var g9=(e=Date.now())=>yl().find(t=>t.d===f9(e))?.n??0,_9=864e5,v9=[0,1,2,4,8,16],y9=(e,t,n)=>({l:e,s:t,n:0,k:0,at:n,box:0,due:n});function b9(e,t,n,r){let i=bl(),a=new Map(i.map(e=>[`${e.l}:${e.s}`,e]));for(let i of t){let t=`${e}:${i}`;a.set(t,n(a.get(t)??y9(e,i,r)))}iu({sounds:[...a.values()]},!0)}function x9(e,t,n,r=Date.now()){b9(e,[t],e=>{let t=n?Math.min(v9.length-1,e.box+1):0;return{...e,n:e.n+1,k:e.k+ +!!n,at:r,box:t,due:r+v9[t]*_9}},r),h9(1,r)}function S9(e){return new Map(bl().filter(t=>t.l===e).map(e=>[e.s,e]))}var C9=e=>e&&e.n>0?e.k/e.n:null,w9=e=>!!e&&e.box===0&&(e.n>0||!!e.w),T9=(e,t=Date.now())=>!e||e.due<=t;function E9(e,t,n=Date.now()){let r=S9(e),i=e=>{let t=r.get(e.id);return T9(t,n)?w9(t)?0:!t||t.n===0?1:2:3};return t.map((e,t)=>({s:e,i:t,r:i(e)})).sort((e,t)=>e.r-t.r||e.i-t.i).map(e=>e.s)}var eS={min:10,max:20},tS=e=>W(e)&&!T_(e),nS=e=>({word:e.word,meaning:e.meaning??``}),rS=(e,t)=>ct(e).slice(0,t);function iS(e,t=Math.random){let n=eS.min+Math.floor(t()*(eS.max-eS.min+1));return rS(e.filter(tS),n).map(nS)}function aS(e,t=5){return rS(e.filter(e=>e.level===`grammar`&&e.word.trim()),t).map(e=>({pattern:e.word,meaning:e.meaning??``}))}function oS(e,t=3){return rS(e.filter(e=>e.pos===`verb`&&W(e)&&!T_(e)),t).map(e=>({word:e.base_form?.trim()||e.word,meaning:e.meaning??``}))}var sS=e=>(e??``).normalize(`NFKC`).toLowerCase().trim();function cS(e,t,n=Date.now()){let r=new Map;for(let t of e)if(W(t))for(let e of[sS(t.word),sS(t.base_form)])e&&!r.has(e)&&r.set(e,t);let i=new Set;for(let e of t){let t=r.get(sS(e));!t||w_(t)||T_(t)||(t.srs_due??1/0)<=n||(t.srs_due=n,i.add(t))}return[...i]}var lS=12,uS=5,dS=[{step:`learn`,key:`drill.learn`},{step:`hear`,key:`drill.hear`,pairs:!0},{step:`say`,key:`drill.say`,pairs:!0,needs:`listen`,say:!0},{step:`words`,key:`drill.inWords`,needs:`check`}],fS=e=>e.normalize(`NFC`).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,` `).trim();function pS(e,t,n,r={}){let i=e=>[e,...r[e]??[]].map(fS),a=i(t),o=i(n),s=(e,t)=>t.some(t=>e===t||` ${e} `.includes(` ${t} `)),c=(e,t)=>t.includes(e);for(let r of e.map(fS)){let e=s(r,a);if(e!==s(r,o))return e?t:n;if(e&&c(r,a)!==c(r,o))return c(r,a)?t:n}return null}var mS=e=>`${Math.round(e*100)}%`;function hS(e,t){let n=C9(e);return!e||e.n===0&&!e.w?M`<span class="pg-drill-tag">${S(`drill.new`)}</span>`:M`${w9(e)&&M`<span class="pg-drill-tag pg-drill-weak">${S(`drill.weak`)}</span>`}
        ${T9(e,t)&&M`<span class="pg-drill-tag pg-drill-due">${S(`drill.due`)}</span>`}
        ${n!==null&&M`<span class="pg-drill-acc">${S(`drill.right`,{pct:mS(n),n:e.n})}</span>`}`}var gS=class{root;deps;queue;lang;sounds;sound=null;step=`learn`;ask=null;tally={n:0,k:0};recognition=null;constructor(e,t,n=[]){this.root=e,this.deps=t,this.queue=n;let r=Em(t.getLang())??``;this.lang=ix(r)??``,this.sounds=ax(r),e.addEventListener(`click`,e=>this.onClick(e)),e.addEventListener(`keydown`,e=>{let t=e.target;(e.key===`Enter`||e.key===` `)&&t.matches(`[role="button"]:is([data-drill], [data-action])`)&&(e.preventDefault(),e.stopPropagation(),t.click())}),n.length?this.open(n[0]):this.showList()}stopListening(){this.recognition?.abort(),this.recognition=null}showList(){if(this.stopListening(),this.sound=null,this.queue=[],!this.sounds.length){N(this.root,M`<div class="pg-error-msg">${S(`drill.none`,{lang:this.deps.getLang()})}</div>`);return}let e=Date.now(),t=S9(this.lang);N(this.root,M`
            <p class="pg-drill-hint">${S(`drill.pick`)}</p>
            <div class="pg-drill-list">${E9(this.lang,this.sounds,e).map(n=>M`
                <button type="button" class="pg-drill-sound" data-drill="open" data-id="${n.id}">
                    <span class="pg-drill-name">${sx(n)}</span>
                    <span class="pg-drill-status">${hS(t.get(n.id),e)}</span>
                </button>`)}
            </div>`)}own=[];open(e){let t=this.sounds.find(t=>t.id===e);t&&(this.sound=t,this.own=this.deps.ownWords?.(t)??[],this.tally={n:0,k:0},this.go(`learn`))}go(e){let t=this.sound;if(!t)return;this.stopListening(),this.step=e,this.ask=null;let n=this.queue.indexOf(t.id),r=n<0?void 0:this.queue[n+1],i={listen:this.deps.canListen(),check:this.deps.canCheck()};N(this.root,M`
            <div class="pg-drill-head">
                <button type="button" class="pg-btn pg-btn-secondary pg-drill-back" data-drill="list">${S(`drill.back`)}</button>
                <b class="pg-drill-title">${sx(t)}</b>
                ${r&&M`<button type="button" class="pg-text-btn pg-drill-following" data-drill="open" data-id="${r}">${S(`drill.nextWeak`,{k:n+1,n:this.queue.length})}</button>`}
            </div>
            <div class="pg-speak-mode-group pg-drill-steps" role="group">${dS.map(n=>M`
                <button type="button" class="pg-speak-mode-btn ${n.step===e&&`active`}" data-drill="step" data-step="${n.step}"
                    ${(n.pairs&&!t.pairs.length||n.needs&&!i[n.needs]||n.say&&t.noSay)&&M`disabled`}>${S(n.key)}</button>`)}
            </div>
            <div class="pg-drill-body"></div>`),this.drawStep()}get body(){return this.root.querySelector(`.pg-drill-body`)}say(e){this.deps.speak(e,this.deps.getLang())}drawStep(){let e=this.sound,t=this.body;if(!e||!t)return;let n=e=>M`<button type="button" class="pg-drill-word" data-drill="play" data-word="${e}">🔊 ${e}</button>`;switch(this.step){case`learn`:{let r=this.own.slice(0,lS);N(t,M`
                    <p class="pg-drill-tip">${cx(e)}</p>
                    <div class="pg-drill-label">${S(`drill.examples`)}</div>
                    <div class="pg-drill-words">${e.words.map(n)}</div>
                    ${r.length>0&&M`
                    <div class="pg-drill-label">${S(`drill.ownWords`,{n:this.own.length})}</div>
                    <div class="pg-drill-words pg-drill-own">${r.map(n)}</div>`}
                    ${e.pairs.length>0&&M`
                    <div class="pg-drill-label">${S(`drill.pairs`)}</div>
                    <div class="pg-drill-pairs">${e.pairs.map(([e,t])=>M`<span class="pg-drill-pair">${n(e)}<span aria-hidden="true">↔</span>${n(t)}</span>`)}</div>`}`);return}case`hear`:case`say`:this.nextAsk();return;case`words`:{let r=ct([...this.own]).slice(0,uS);N(t,M`
                    <p class="pg-drill-hint">${S(`drill.inWordsHint`)}</p>
                    <div class="pg-drill-rows">${[...r,...e.words].map((e,t)=>M`
                        <div class="pg-drill-row">
                            ${n(e)}${t<r.length&&M`<span class="pg-drill-tag pg-drill-mine">${S(`drill.mine`)}</span>`}
                            <button type="button" class="pg-speak-mic-btn" data-drill="check" data-word="${e}" title="${S(`speak.mic`)}" aria-label="${S(`speak.mic`)}">🎤</button>
                            <div class="pg-pronun-result"></div>
                        </div>`)}
                    </div>`)}}}tallyView(){return this.tally.n?M`<span class="pg-drill-tally">${S(`drill.score`,{k:this.tally.k,n:this.tally.n})}</span>`:``}nextAsk(){let e=this.sound,t=this.body;if(!e||!t||!e.pairs.length)return;this.stopListening();let n=ct([...e.pairs])[0],r=Math.random()<.5?n[0]:n[1];this.ask={pair:n,word:r},this.step===`hear`?(N(t,M`
                <p class="pg-drill-ask">${S(`drill.hearAsk`)} ${this.tallyView()}</p>
                <button type="button" class="pg-btn pg-btn-secondary" data-drill="again">${S(`drill.again`)}</button>
                <div class="pg-drill-choices">${ct([...n]).map(e=>M`
                    <button type="button" class="pg-btn pg-btn-primary pg-drill-choice" data-drill="choose" data-word="${e}">${e}</button>`)}
                </div>
                <div class="pg-drill-feedback" aria-live="polite"></div>`),this.say(r)):N(t,M`
                <p class="pg-drill-ask">${S(`drill.sayAsk`)} ${this.tallyView()}</p>
                <div class="pg-drill-target">${r}
                    <button type="button" class="pg-drill-word" data-drill="play" data-word="${r}" aria-label="${S(`speak.play`)}">🔊</button></div>
                <p class="pg-drill-hint">${S(`drill.sayOther`,{word:r===n[0]?n[1]:n[0]})}</p>
                <button type="button" class="pg-speak-mic-btn" data-drill="listen" title="${S(`speak.mic`)}" aria-label="${S(`speak.mic`)}">🎤</button>
                <div class="pg-drill-feedback" aria-live="polite"></div>`)}answered(e,t){let n=this.sound,r=this.body;if(!n||!r)return;x9(this.lang,n.id,e),this.tally={n:this.tally.n+1,k:this.tally.k+ +!!e},r.querySelectorAll(`[data-drill="choose"], [data-drill="listen"]`).forEach(e=>{e.disabled=!0});let i=r.querySelector(`.pg-drill-feedback`);i&&N(i,M`
            <span class="${e?`pg-drill-right`:`pg-drill-wrong`}">${t}</span>
            <button type="button" class="pg-btn pg-btn-primary pg-btn-full" data-drill="next">${S(`drill.next`)}</button>`);let a=r.querySelector(`.pg-drill-ask`);a&&(a.querySelector(`.pg-drill-tally`)?.remove(),a.append(` `,Object.assign(document.createElement(`span`),{className:`pg-drill-tally`,textContent:S(`drill.score`,{k:this.tally.k,n:this.tally.n})})))}choose(e){if(!this.ask)return;let t=e===this.ask.word;this.answered(t,t?S(`drill.rightAnswer`):S(`drill.wrongWas`,{word:this.ask.word}))}listen(e){let t=this.ask,n=this.body?.querySelector(`.pg-drill-feedback`);t&&n&&(n.textContent=S(`tts.listening`),this.recognition=this.deps.listen(this.deps.getLang(),e,(e,r)=>{if(this.recognition=null,r){n.textContent=r;return}let i=pS(e,t.pair[0],t.pair[1],this.sound?.heard);if(!i){n.textContent=e.length?S(`drill.heardNeither`,{text:e[0]}):S(`tts.noSpeech`);return}let a=i===t.word;this.answered(a,S(a?`drill.heardRight`:`drill.heardOther`,{word:i}))}))}check(e,t){let n=e.parentElement?.querySelector(`.pg-pronun-result`);if(!n)return;this.stopListening();let r=this.sound,i=()=>r?S9(this.lang).get(r.id)?.w??0:0,a=i();this.recognition=this.deps.runPronunciationCheck(t,e,n,e=>{if(!e)return;let t=n.matches(`.pg-pronun-excellent, .pg-pronun-good`)&&i()===a;r&&!r.pairs.length&&t&&w9(S9(this.lang).get(r.id))?x9(this.lang,r.id,!0):this.deps.logPractice()})}onClick(e){let t=e.target.closest(`[data-action="say-word"]`)?.dataset.word;if(t){this.say(t);return}let n=e.target.closest(`[data-drill]`);if(n&&!n.disabled)switch(n.dataset.drill){case`open`:n.dataset.id&&this.open(n.dataset.id);break;case`list`:this.showList();break;case`step`:this.go(n.dataset.step);break;case`play`:n.dataset.word&&this.say(n.dataset.word);break;case`again`:this.ask&&this.say(this.ask.word);break;case`choose`:n.dataset.word&&this.choose(n.dataset.word);break;case`listen`:this.listen(n);break;case`check`:n.dataset.word&&this.check(n,n.dataset.word);break;case`next`:this.nextAsk()}}};function _S(e){let t=Em(e)??``,n=ix(t)??``,r=S9(n);return E9(n,ax(t)).filter(e=>w9(r.get(e.id))).map(e=>e.id)}var vS=e=>ax(Em(e)??``).length>0;function yS(e,t,n=!1){new gS(e,t,n?_S(t.getLang()):[])}var bS=864e5,xS=e=>Math.round(Date.UTC(+e.slice(0,4),e.slice(5,7)-1,+e.slice(8,10))/bS),SS=e=>e.n+e.r+(e.o??0),CS=e=>SS(e)>0;function wS(e,t,n=Date.now()){let r=y_(n),i=new Map(e.map(e=>[xS(e.d),e])),a=new Set([...i].filter(([,e])=>CS(e)).map(([e])=>e)),o=a.has(r),s=0;for(let e=o?r:r-1;a.has(e);e--)s++;let c=0,l=0,u=NaN;for(let e of[...a].sort((e,t)=>e-t))l=e===u+1?l+1:1,c=Math.max(c,l),u=e;let d=0,f=0;for(let e=r-29;e<=r;e++){let t=i.get(e);t&&(d+=t.n+t.r,f+=t.a)}return{streak:s,best:c,studiedToday:o,day:r,counts:new Map([...i].filter(([,e])=>CS(e)).map(([e,t])=>[e,SS(t)])),today:i.get(r)??{d:b_(r),n:0,r:0,a:0},accuracy:d?Math.max(0,1-f/d):null,ratings30:d,ahead:u1(t,7,n),words:t.length,known:t.filter(T_).length,due:c1(t,n)}}var TS=864e5,ES=e=>new Date(e*TS),eC=e=>M`${e.split(`
`).map((e,t)=>M`${t>0&&dr(`<br>`)}${e}`)}`;function tC(e){let t=[e.streak===0?S(`rec.start`):e.studiedToday?``:S(`rec.keepUp`,{n:e.streak+1}),e.best>1?S(`rec.best`,{n:e.best}):``].filter(Boolean).join(` · `);return M`
        <div class="pg-record-streak"><b>${e.streak}</b><span>${S(`rec.streakUnit`)}</span></div>
        ${t&&M`<div class="pg-record-sub">${t}</div>`}`}function nC(e){let t=ES(e.day),n=t.getUTCFullYear(),r=t.getUTCMonth(),i=Math.round(Date.UTC(n,r,1)/TS),a=Math.round(Date.UTC(n,r+1,0)/TS),o=ES(i).getUTCDay(),s=t=>t>=i&&t<=a&&e.counts.has(t),c=Array.from({length:o},()=>M`<span></span>`);for(let t=i;t<=a;t++){let n=ES(t).getUTCDay(),r=ES(t).toLocaleDateString(ut(),{month:`short`,day:`numeric`,timeZone:`UTC`}),i=[`pg-mday`,s(t)&&`pg-mday-on`,s(t)&&n>0&&s(t-1)&&`pg-join-l`,s(t)&&n<6&&s(t+1)&&`pg-join-r`,t===e.day&&`pg-mday-today`,t>e.day&&`pg-mday-future`].filter(Boolean).join(` `),a=s(t)?S(`rec.cell`,{date:r,n:e.counts.get(t)??0}):r;c.push(M`<span class="${i}" title="${a}"><span>${ES(t).getUTCDate()}</span></span>`)}let l=Array.from({length:7},(e,t)=>ES(i-o+t).toLocaleDateString(ut(),{weekday:`narrow`,timeZone:`UTC`}));return M`
        <div class="pg-month">
            <div class="pg-month-title">${t.toLocaleDateString(ut(),{month:`long`,timeZone:`UTC`})}</div>
            <div class="pg-month-grid pg-month-wd">${l.map(e=>M`<span>${e}</span>`)}</div>
            <div class="pg-month-grid">${c}</div>
        </div>`}function rC(e,t){let n=e.accuracy===null?`—`:`${Math.round(e.accuracy*100)}%`,r=e.due+t,i=(e,t,n)=>n?M`<button class="pg-record-stat pg-record-go" data-go="${n}"><span class="pg-record-val">${e}</span><span class="pg-record-lab">${t} ›</span></button>`:M`<div class="pg-record-stat"><span class="pg-record-val">${e}</span><span class="pg-record-lab">${t}</span></div>`;return M`
        <div class="pg-record-stats">
            ${i(SS(e.today),S(`rec.today`))}
            ${i(r,S(`rec.due`),r>0?`review`:void 0)}
            ${i(n,S(`rec.accuracy`))}
            ${i(`${e.known}/${e.words}`,S(`rec.words`))}
        </div>`}function iC(e,t){return(e>0||t>0)&&M`
        <p class="pg-record-practice">${e>0&&S(`rec.practice`,{n:e})}${e>0&&t>0&&` · `}${t>0&&M`<button class="pg-record-go pg-record-weak" data-go="weak">${S(`rec.weakSounds`,{n:t})} ›</button>`}</p>`}function aC(e,t){let n=Math.max(1,...e);return M`
        <div class="pg-record-ahead">
            <span class="pg-record-ahead-lab">${S(`rec.ahead`)}</span>
            <span class="pg-record-ahead-bars">${e.map((e,r)=>{let i=ES(t+r).toLocaleDateString(ut(),{weekday:`narrow`,timeZone:`UTC`});return M`<span class="pg-record-ab" title="${i}: ${e}">
                    <i style="height:${e?Math.max(15,Math.round(100*e/n)):0}%"></i><b>${i}</b></span>`})}</span>
            <span class="pg-record-ahead-lab">${S(`rec.aheadTotal`,{n:e.reduce((e,t)=>e+t,0)})}</span>
        </div>`}function oC(e,t){let n=H().filter(W),r=wS(yl(),n),i=Math.min(n.filter(E_).length,Math.max(0,(x().srs_new_per_day??20)-r.today.n)),a=c1(rp().filter(W));N(e,M`
        <div class="pg-record">
            ${tC(r)}
            ${nC(r)}
            ${rC(r,i)}
            ${iC(r.today.p??0,_S(T()).length)}
            ${a>0&&M`<button class="pg-record-go pg-record-others" data-go="others"><span class="pg-record-lab">${S(`rec.otherChats`,{n:a})} ›</span></button>`}
            ${aC(r.ahead,r.day+1)}
            <div class="pg-empty-hint pg-record-hint">${eC(S(`det.hint`))}</div>
        </div>`),e.querySelector(`[data-go="review"]`)?.addEventListener(`click`,t.review),e.querySelector(`[data-go="others"]`)?.addEventListener(`click`,t.reviewOthers),e.querySelector(`[data-go="weak"]`)?.addEventListener(`click`,t.weakSounds)}var sC=e=>/japanese|日本語|chinese|中文|汉语|普通话|mandarin|cantonese|korean|한국어/i.test(e),cC={A1:[30,50],A2:[60,80],B1:[100,150],B2:[150,200],C1:[220,260],C2:[300,400]},lC={A1:[80,150],A2:[150,250],B1:[250,400],B2:[400,600],C1:[600,800],C2:[800,1e3]};function uC(e,t){let n=sC(t),[r,i]=(n?lC:cC)[e]??(n?lC.B1:cC.B1);return{min:r,max:i,unit:n?`chars`:`words`}}function dC(e,t){return t===`chars`?e.replace(/\s/g,``).length:e.split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length}var Y=e=>typeof e==`string`?e.trim():``,fC=(e,t)=>Array.isArray(e)?e.map(Y).filter(Boolean).slice(0,t):[];function pC(e){if(!C(e))return null;let t=Y(e.instructions);if(!t)return null;let n=e.register===`formal`||e.register===`informal`?e.register:`neutral`;return{title:Y(e.title),instructions:t,points:fC(e.points,6),register:n,native:Y(e.instructions_native)}}var mC=[`task`,`coherence`,`accuracy`,`range`],hC=new Set([`grammar`,`vocabulary`,`spelling`,`punctuation`,`register`,`style`]),gC=e=>{let t=typeof e==`number`?e:typeof e==`string`?Number(e):NaN;return Number.isFinite(t)?Math.max(0,Math.min(3,Math.round(t))):0};function _C(e){return t=>{if(!C(t)||!C(t.scores))return null;let n=t.scores,r=Y(t.level).toUpperCase(),i=(Array.isArray(t.errors)?t.errors:[]).filter(C).map(e=>({original:Y(e.original),correction:Y(e.correction),type:hC.has(Y(e.type))?Y(e.type):`grammar`,explanation:Y(e.explanation)})).filter(e=>e.original&&e.correction&&e.original!==e.correction).slice(0,40);return{scores:Object.fromEntries(mC.map(e=>[e,gC(n[e])])),level:pe.includes(r)?r:``,summary:Y(t.summary),corrected:Y(t.corrected)||e,errors:i,model:Y(t.model)}}}var vC=(e,t)=>t?[...e]:e.split(/(\s+)/).filter(Boolean),yC=4e6;function bC(e,t,n=!1){let r=vC(e,n),i=vC(t,n);if((r.length+1)*(i.length+1)>yC)return null;let a=i.length+1,o=new Uint16Array((r.length+1)*a);for(let e=r.length-1;e>=0;e--)for(let t=i.length-1;t>=0;t--)o[e*a+t]=r[e]===i[t]?o[(e+1)*a+t+1]+1:Math.max(o[(e+1)*a+t],o[e*a+t+1]);let s=[],c=(e,t)=>{let n=s[s.length-1];n?.kind===e?n.text+=t:s.push({kind:e,text:t})},l=0,u=0;for(;l<r.length&&u<i.length;)r[l]===i[u]?(c(`same`,r[l]),l++,u++):o[(l+1)*a+u]>=o[l*a+u+1]?c(`del`,r[l++]):c(`ins`,i[u++]);for(;l<r.length;)c(`del`,r[l++]);for(;u<i.length;)c(`ins`,i[u++]);return s}function xC(e){if(!C(e)||!Array.isArray(e.questions))return null;let t=e.questions.filter(C).map(e=>({sentence:Y(e.sentence).replace(/_{3,}/g,`___`),hint:Y(e.hint),answers:fC(e.answers,5),point:Y(e.point),explanation:Y(e.explanation),...Y(e.word)&&{word:Y(e.word)}})).filter(e=>e.sentence.split(`___`).length===2&&e.answers.length>0);return t.length?t:null}var SC=e=>e.normalize(`NFC`).toLocaleLowerCase().trim().replace(/\s+/g,` `).replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu,``),CC=e=>e.normalize(`NFD`).replace(/\p{M}/gu,``).normalize(`NFC`);function wC(e,t){let n=SC(e);if(!n)return`wrong`;let r=t.map(SC);return r.includes(n)?`correct`:r.some(e=>CC(e)===CC(n))?`close`:`wrong`}var TC=4,EC=4,ew=3;function tw(e,t,r,i){let a=[],o=0;for(let s=n(t,r);s!==-1;s=n(t,r,s+i))a.push(e.slice(o,s)),o=s+i;if(!a.length)return null;let s=a[0].length;return a.push(e.slice(o)),{parts:a,answer:e.slice(s,s+i)}}function nw(e){let t=e.example?.trim();if(!t)return null;let n=t.toLocaleLowerCase(),r=n.length===t.length?n:t;for(let i of[e.example_form,e.word,e.base_form,e.original_form]){let e=i?.trim();if(!e)continue;let a=tw(t,r,r===n&&e.toLocaleLowerCase().length===e.length?e.toLocaleLowerCase():e,e.length);if(a)return a}let i=(e.base_form||e.word).toLocaleLowerCase();if(i.length<EC||/\s/.test(i)||te.test(i)||r!==n)return null;let a=i.slice(0,Math.max(EC,i.length-3)),o=null;for(let[e]of n.matchAll(/[\p{L}\p{M}]+/gu)){if(!e.startsWith(a)||e.length>i.length+ew)continue;let t=a.length;for(;t<i.length&&e[t]===i[t];)t++;let n=o&&t===o.shared&&Math.abs(e.length-i.length)<Math.abs(o.token.length-i.length);(!o||t>o.shared||n)&&(o={token:e,shared:t})}return o&&tw(t,n,o.token,o.token.length)}var rw=fn;function iw(e){if(w_(e))return`meaning`;let t=[`meaning`];return nw(e)&&t.push(`cloze`),e.word.trim().split(/\s+/).length<=TC&&t.push(`typing`),t[rw(`${e.word}
${e.srs_reviewed_at??0}`)%t.length]}function aw(e,t){return wC(t,[e.word,e.base_form,e.reading].filter(e=>!!e?.trim()))}var ow=[{rating:0,key:`fl.again`,cls:`pg-srs-again`},{rating:1,key:`fl.hard`,cls:`pg-srs-hard`},{rating:2,key:`fl.good`,cls:`pg-srs-good`},{rating:3,key:`fl.easy`,cls:`pg-srs-easy`}],sw=10;function cw(e){return M`
        <div class="pg-srs-rating">${ow.map(t=>M`
            <button class="pg-srs-btn ${t.cls}" data-action="rate" data-rating="${t.rating}">
                <span class="pg-srs-label">${S(t.key)}</span>
                <span class="pg-srs-preview">${t.rating===0?S(`fl.ivlSoon`):function(e){let t=e=>(e<10?Math.round(e*10)/10:Math.round(e)).toLocaleString(ut());return e<30?S(`fl.ivlDays`,{n:e}):e<365?S(`fl.ivlMonths`,{n:t(e/30)}):S(`fl.ivlYears`,{n:t(e/365)})}(e[t.rating])}</span>
            </button>`)}
        </div>
        <button class="pg-srs-known" data-action="set-known" title="${S(`wb.markKnown`)}">${S(`fl.knowIt`)}</button>`}var lw=e=>M`${e.split(`
`).map((e,t)=>M`${t>0&&dr(`<br>`)}${e}`)}`,uw=null;function dw(e,t=!1){return t?M`${e.parts.map((e,t)=>M`${t>0&&M`<span class="pg-cloze-blank" aria-label="${S(`qz.typedBlank`)}"></span>`}${e}`)}`:M`${e.parts.map((t,n)=>M`${n>0&&M`<b class="pg-cloze-answer">${e.answer}</b>`}${t}`)}`}function fw(e){if(!e.example)return M`
        <div class="pg-flash-example-wrap">
            <div class="pg-flash-example pg-flash-example-loading"><i class="fa-solid fa-spinner fa-spin"></i></div>
        </div>`;let t=nw(e);return M`
        <div class="pg-flash-example-wrap">
            <div class="pg-flash-example">${t?dw(t):e.example}
                ${iv({saved:!!e.example_audio,label:S(`fl.listenExample`),cls:`pg-flash-example-speak`,action:`speak-example`})}</div>
            ${e.example_translation&&M`<div class="pg-flash-example-trans">${e.example_translation}</div>`}
        </div>`}async function pw(e,r,i){uw?.abort();let a=new AbortController;uw=a;let o=r.querySelector(`.pg-flash-example-wrap`);try{let{data:r}=await i.ai.json({prompt:sn(e.base_form||e.word,ya(e,i.getLang()),i.getSettings().cefr_level,i.getNativeLang()),signal:a.signal,accept:t,missing:e=>m(e,on)}),s=r.sentence?.trim();if(a.signal.aborted||!s)return;let c=B(),l=c.findIndex(t=>t.word===e.word),u=r.translation?.trim()||void 0,d=typeof r.form==`string`&&n(s,r.form.trim())!==-1?r.form.trim():void 0;if(l>=0){let e={...c[l],example:s,example_translation:u??c[l].example_translation};d?e.example_form=d:delete e.example_form,c[l]=_a(e,`example_audio`),V(c)}Object.assign(e,{example:s,example_translation:u??e.example_translation}),d?e.example_form=d:delete e.example_form,delete e.example_audio,o?.isConnected&&(o.outerHTML=fw(e).value)}catch(e){if(a.signal.aborted||!o?.isConnected)return;N(o,M`<div class="pg-flash-example pg-flash-example-err" title="${u(e)}">—</div>`)}finally{uw===a&&(uw=null)}}var mw=class{root;deps;deck=[];index=0;flipped=!1;srs=!1;reviewed=0;extraNew=0;kinds=new Map;typed=null;others;setSelect;area;constructor(e,t,n){this.root=e,this.deps=t,this.srs=n!==!1,this.others=n===`others`,N(e,M`
            <div class="pg-flash-controls">
                <select class="pg-set-select pg-flash-set" aria-label="${S(`fl.allWords`)}">
                    <option value="all">${S(`fl.allWords`)}</option>
                    ${fp().map(e=>M`<option value="${e.id}">${e.name}</option>`)}
                </select>
                <button class="pg-btn pg-btn-secondary pg-srs-toggle" data-action="toggle-srs" title="${S(`fl.srsTitle`)}">
                    🔁 SRS <span class="pg-srs-badge" hidden>0</span>
                </button>
                <button class="pg-btn pg-btn-secondary pg-flash-shuffle" data-action="shuffle" title="${S(`fl.shuffle`)}">🔀</button>
            </div>
            <div class="pg-flash-area"></div>`),this.setSelect=e.querySelector(`.pg-flash-set`),this.area=e.querySelector(`.pg-flash-area`),e.addEventListener(`click`,e=>this.onClick(e)),e.addEventListener(`submit`,e=>{e.target.matches?.(`.pg-flash-type`)&&(e.preventDefault(),this.check())}),this.setSelect.addEventListener(`change`,()=>{this.stopMic(),this.restart()}),e.addEventListener(`keydown`,e=>{let t=e.target;(e.key===`Enter`||e.key===` `)&&t.matches(`[role="button"][data-action]`)&&(e.preventDefault(),t.click())}),this.restart()}get card(){return this.deck[this.index]}kindOf(e){if(!this.srs)return`meaning`;let t=`${e.word}
${e.srs_reviewed_at??0}`,n=this.kinds.get(t);return n||this.kinds.set(t,n=iw(e)),n}pool(){let e=this.setSelect.value;return(this.others?rp().filter(e=>!E_(e)):H()).filter(t=>W(t)&&(e===`all`||(t.setIds??[]).includes(e)))}newLeft(){let e=this.deps.getSettings().srs_new_per_day??20;return Math.max(0,e+this.extraNew-g9())}restart(){let e=this.pool();this.deck=this.srs?l1(e,this.newLeft()):e,this.index=0,this.flipped=!1,this.typed=null,this.reviewed=0,this.updateControls(e),this.render()}updateControls(e=this.pool()){let t=this.srs?this.deck.length:l1(e,this.newLeft()).length,n=this.root.querySelector(`.pg-srs-badge`);n&&(n.textContent=String(t),n.hidden=t===0),this.root.querySelector(`.pg-srs-toggle`)?.classList.toggle(`pg-srs-active`,this.srs);let r=this.root.querySelector(`.pg-flash-shuffle`);r&&(r.disabled=this.srs)}emptyView(){if(!this.srs)return M`<div class="pg-empty-hint">${lw(S(`fl.noWords`))}</div>`;let e=this.pool(),t=d1(e),n=e.some(E_);return M`
            <div class="pg-srs-complete">
                <div class="pg-srs-complete-icon">🎉</div>
                <div class="pg-srs-complete-title">${S(`fl.allDone`)}</div>
                <div class="pg-srs-complete-sub">${S(`fl.allDoneSub`,{n:this.reviewed})}</div>
                <div class="pg-srs-forecast">${S(`fl.forecast`,{tomorrow:t.tomorrow,week:t.week})}</div>
                ${n&&M`<button class="pg-btn pg-btn-secondary pg-btn-full" data-action="more-new">${S(`fl.moreNew`,{n:sw})}</button>`}
                <button class="pg-btn pg-btn-secondary pg-btn-full" data-action="browse-all">${S(`fl.backAll`)}</button>
            </div>`}cardView(e){let{flipped:t,srs:n}=this,r=n?`${this.others?`${S(`fl.otherChats`)} · `:``}${S(`fl.remaining`,{n:this.deck.length})} · ${S(`fl.doneSess`,{n:this.reviewed})}`:`${this.index+1} / ${this.deck.length}`,i=n&&t?i1(e):[],a=this.kindOf(e);return a===`meaning`?M`
            <div class="pg-flash-progress">${n&&w_(e)&&M`<span class="pg-srs-new">${S(`fl.newBadge`)}</span> `}${t1(e)&&M`<span class="pg-srs-new pg-missed-tag">${S(`wb.missedTag`)}</span> `}${r}</div>
            <div class="pg-flash-card ${t&&`pg-flash-flipped`}" data-action="flip">
                <div class="pg-flash-front">
                    <div class="pg-flash-word">${hv(e.word,mv(e))}</div>
                    ${e.pos_info&&M`<div class="pg-flash-pos">${e.pos_info}</div>`}
                    <div class="pg-flash-btn-row">
                        ${iv({saved:!!e.audio,label:S(`fl.listen`),cls:`pg-flash-speak`,action:`speak`})}
                        ${this.deps.hasSpeechRecog()&&M`<button class="pg-flash-mic" data-action="mic" title="${S(`fl.mic`)}" data-active="false">🎤</button>`}
                    </div>
                </div>
                <div class="pg-flash-back">
                    ${t&&e.image&&M`<img class="pg-word-img" src="${at(e.image)}" alt="">`}
                    <div class="pg-flash-meaning">${e.meaning}</div>
                    ${e.base_form&&e.base_form!==e.word&&M`<div class="pg-flash-pos">${e.base_form}</div>`}
                    ${e.context_meaning&&e.context_meaning!==e.meaning&&M`<div class="pg-flash-ctx">${e.context_meaning}</div>`}
                    ${t&&fw(e)}
                    ${e.notes&&M`<div class="pg-flash-notes">${e.notes}</div>`}
                </div>
            </div>
            <div class="pg-pronun-result"></div>
            <div class="pg-flash-hint">${!t&&S(n?`fl.clickReveal`:`fl.tapReveal`)}</div>
            ${n&&t&&cw(i)}
            ${!n&&M`
            <div class="pg-flash-nav">
                <button class="pg-btn pg-btn-secondary" data-action="prev" ${this.index===0&&M`disabled`}>${S(`fl.prev`)}</button>
                <button class="pg-btn pg-btn-primary" data-action="flip">${S(t?`fl.showWord`:`fl.showMeaning`)}</button>
                <button class="pg-btn pg-btn-secondary" data-action="next" ${this.index===this.deck.length-1&&M`disabled`}>${S(`fl.next`)}</button>
            </div>`}`:this.askView(e,a,r,i)}askView(e,t,n,r){let{flipped:i,typed:a}=this,o=t===`cloze`?nw(e):null,s=a&&M`
            <div class="pg-flash-typed pg-flash-typed-${a.grade}">
                ${a.grade===`correct`?`✓`:M`✗ <s>${a.text}</s>`}
                ${a.grade===`close`&&M`<span class="pg-typed-close">${S(`qz.typedClose`)}</span>`}
            </div>`;return M`
            <div class="pg-flash-progress">${t1(e)&&M`<span class="pg-srs-new pg-missed-tag">${S(`wb.missedTag`)}</span> `}${n}</div>
            <div class="pg-flash-card pg-flash-ask ${i&&`pg-flash-flipped`}" data-action="flip">
                <div class="pg-flash-front">
                    ${o?M`<div class="pg-flash-cloze">${dw(o,!0)}</div>
                               ${e.example_translation&&M`<div class="pg-flash-example-trans">${e.example_translation}</div>`}`:M`<div class="pg-flash-meaning">${e.meaning}</div>
                               ${e.pos_info&&M`<div class="pg-flash-pos">${e.pos_info}</div>`}`}
                </div>
                <div class="pg-flash-back">
                    ${i&&e.image&&M`<img class="pg-word-img" src="${at(e.image)}" alt="">`}
                    <div class="pg-flash-word">${hv(e.word,mv(e))}</div>
                    ${s}
                    <div class="pg-flash-meaning">${e.meaning}</div>
                    ${e.base_form&&e.base_form!==e.word&&M`<div class="pg-flash-pos">${e.base_form}</div>`}
                    ${i&&fw(e)}
                    ${e.notes&&M`<div class="pg-flash-notes">${e.notes}</div>`}
                    <div class="pg-flash-btn-row">
                        ${iv({saved:!!e.audio,label:S(`fl.listen`),cls:`pg-flash-speak`,action:`speak`})}
                        ${this.deps.hasSpeechRecog()&&M`<button class="pg-flash-mic" data-action="mic" title="${S(`fl.mic`)}" data-active="false">🎤</button>`}
                    </div>
                </div>
            </div>
            ${t===`typing`&&!i&&M`
            <form class="pg-flash-type">
                <input class="pg-soft-input pg-flash-input" type="text" autocomplete="off" spellcheck="false"
                    autocapitalize="off" enterkeyhint="done" placeholder="${S(`fl.typeHere`)}" aria-label="${S(`fl.typeHere`)}">
                <button type="submit" class="pg-btn pg-btn-primary">${S(`speak.check`)}</button>
            </form>`}
            <div class="pg-pronun-result"></div>
            <div class="pg-flash-hint">${!i&&S(t===`cloze`?`fl.clozeHint`:`fl.typeHint`)}</div>
            ${i&&cw(r)}`}render(){uw?.abort();let e=this.card;N(this.area,e?this.cardView(e):this.emptyView()),e&&this.flipped&&!e.example&&pw(e,this.area,this.deps),this.area.querySelector(`.pg-flash-input`)?.focus({preventScroll:!0})}check(){let e=this.card,t=this.area.querySelector(`.pg-flash-input`)?.value.trim();e&&t&&(this.typed={text:t,grade:aw(e,t)},this.flipped=!0,this.render())}stopMic(){this.deps.getActiveRecog()?.abort(),this.deps.setActiveRecog(null)}go(e){let t=this.index+e;t<0||t>=this.deck.length||(this.index=t,this.flipped=!1,this.typed=null,this.render())}rate(e){let t=this.card;if(!t)return;let n=B(),r=n.find(e=>e.word===t.word)??n.find(e=>e.renamed_from?.includes(t.word));if(!r){this.drop(t.word);return}let{requeue:i,wasNew:a}=a1(r,e);V(n,!0),p9({wasNew:a,forgot:e===0},!0),this.deck.splice(this.index,1),i?this.deck.push(r):this.reviewed++,this.index=Math.min(this.index,Math.max(0,this.deck.length-1)),this.flipped=!1,this.typed=null,this.updateControls(),this.render()}setKnown(){let e=this.card;e&&(ep([e.word],!0),this.drop(e.word))}drop(e){this.deck=this.deck.filter(t=>t.word!==e),this.index=Math.min(this.index,Math.max(0,this.deck.length-1)),this.flipped=!1,this.typed=null,this.updateControls(),this.render()}onClick(e){let t=e.target.closest(`[data-action]`);if(!t||!this.root.contains(t))return;let n=t.dataset.action;n!==`mic`&&n!==`say-word`&&this.stopMic();let r=this.card;switch(n){case`flip`:this.flipped=!this.flipped,this.render();break;case`prev`:e.stopPropagation(),this.go(-1);break;case`next`:e.stopPropagation(),this.go(1);break;case`rate`:this.rate(Number(t.dataset.rating));break;case`set-known`:this.setKnown();break;case`toggle-srs`:this.srs=!this.srs,this.others=!1,this.restart();break;case`browse-all`:this.srs=!1,this.others=!1,this.restart();break;case`more-new`:this.extraNew+=sw,this.restart();break;case`shuffle`:if(this.srs)break;this.restart(),this.deck=ct(this.deck),this.render();break;case`speak`:e.stopPropagation(),r&&this.deps.speak(r.word,this.deps.getLang(),{audio:r.audio,keep:{word:r.word,field:`audio`}});break;case`say-word`:r&&t.dataset.word&&this.deps.speak(t.dataset.word,ya(r,this.deps.getLang()));break;case`speak-example`:e.stopPropagation(),r?.example&&this.deps.speak(r.example,this.deps.getLang(),{audio:r.example_audio,keep:{word:r.word,field:`example_audio`}});break;case`mic`:{if(e.stopPropagation(),t.dataset.active===`true`){this.stopMic();break}let n=this.area.querySelector(`.pg-pronun-result`);r&&n&&this.deps.setActiveRecog(this.deps.runPronunCheck(r.word,t,n,ya(r,this.deps.getLang())))}}}};function hw(e,t,n=!1){new mw(e,t,n)}var gw=.12,_w=.01,vw=.2,yw=e=>{let t=Math.max(_w,gw*Math.max(0,...e.rms));return n=>e.rms[n]>=t};function bw(e){let t=yw(e),n=-1,r=-1;for(let i=0;i<e.rms.length;i++)t(i)&&(n<0&&(n=i),r=i);return n<0?null:{first:n,last:r}}function xw(e){let t=bw(e);if(!t)return[];let n=yw(e),r=[],i=-1;for(let a=t.first;a<=t.last;a++)n(a)?(i>=0&&(a-i)*e.step>=vw&&r.push([i*e.step,a*e.step]),i=-1):i<0&&(i=a);return r}var Sw=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2};function Cw(e){let t=e.filter(e=>e!==null&&e>0);if(!t.length)return e.map(()=>null);let n=Sw(t);return e.map(e=>e!==null&&e>0?12*Math.log2(e/n):null)}function ww(e,t=5){let n=t>>1;return e.map((t,r)=>t===null?null:Sw(e.slice(Math.max(0,r-n),r+n+1).filter(e=>e!==null)))}function Tw(e){let t=e.map((e,t)=>[t,e]).filter(e=>e[1]!==null);if(!t.length)return null;let n=0;return e.map((e,r)=>{if(e!==null)return e;for(;n+1<t.length&&t[n+1][0]<r;)n++;let[i,a]=t[n],o=t[n+1];if(r<i||!o)return a;let[s,c]=o;return a+(c-a)*(r-i)/(s-i)})}function Ew(e,t=100){let n=bw(e);if(!n)return null;let r=e.hz.slice(n.first,n.last+1);if(r.filter(e=>e!==null).length<5)return null;let i=Tw(ww(Cw(r)));return i&&function(e,t){return e.length===1?Array(t).fill(e[0]):Array.from({length:t},(n,r)=>{let i=r*(e.length-1)/(t-1),a=Math.floor(i),o=i-a;return a+1<e.length?e[a]*(1-o)+e[a+1]*o:e[a]})}(i,t)}function eT(e,t){let n=e.length,r=t.length,i=Array.from({length:n},()=>new Float64Array(r).fill(1/0));for(let a=0;a<n;a++)for(let n=0;n<r;n++){let r=Math.abs(e[a]-t[n]),o=a===0&&n===0?0:Math.min(a>0?i[a-1][n]:1/0,n>0?i[a][n-1]:1/0,a>0&&n>0?i[a-1][n-1]:1/0);i[a][n]=r+o}let a=new Float64Array(n),o=new Uint16Array(n),s=n-1,c=r-1,l=0,u=0;for(;a[s]+=t[c],o[s]++,u+=Math.abs(e[s]-t[c]),l++,s!==0||c!==0;){let e=s>0&&c>0?i[s-1][c-1]:1/0,t=s>0?i[s-1][c]:1/0,n=c>0?i[s][c-1]:1/0;e<=t&&e<=n?(s--,c--):t<=n?s--:c--}return{aligned:Array.from(a,(e,t)=>e/o[t]),distance:u/l}}var tT=6,nT=2,rT=25;function iT(e){let t=e.slice(Math.floor(e.length*.75));if(t.length<2)return`level`;let n=t.slice(-3).reduce((e,t)=>e+t,0)/Math.min(3,t.length),r=Math.min(...t),i=Math.max(...t);return n-r>=nT?`rise`:i-n>=nT&&n-r<1?`fall`:`level`}function aT(e,t){let n=Ew(e),r=Ew(t);if(!n||!r)return null;let{aligned:i,distance:a}=eT(n,r),o=iT(n),s=iT(r),c=o!==`level`&&s!==o,l=Math.round(100*Math.max(0,1-a/tT))-(c?rT:0);return{model:n,mine:i,score:Math.max(0,l),modelEnding:o,myEnding:s}}function oT(e,t){let n=bw(e),r=bw(t);if(!n||!r)return null;let i=(n.last-n.first+1)*e.step,a=(r.last-r.first+1)*t.step;return{modelSeconds:i,mySeconds:a,speed:i/a,modelPauses:xw(e).length,myPauses:xw(t).length}}var sT=300,cT=80,lT=9,uT=e=>e.map((t,n)=>{let r=n/(e.length-1)*sT,i=cT/2-Math.max(-9,Math.min(lT,t))/lT*(cT/2-4);return`${r.toFixed(1)},${i.toFixed(1)}`}).join(` `),dT=(e,t)=>M`
    <svg class="pg-melody-chart" viewBox="0 0 ${sT} ${cT}" preserveAspectRatio="none" role="img" aria-label="${S(`mel.title`)}">
        <line class="pg-melody-mid" x1="0" y1="${cT/2}" x2="${sT}" y2="${cT/2}"></line>
        ${t&&M`<polyline class="pg-melody-model" points="${uT(t)}"></polyline>`}
        <polyline class="pg-melody-mine" points="${uT(e)}"></polyline>
    </svg>`;function fT(e){let t=[];return e.speed<.85?t.push(S(`mel.slower`,{n:(1/e.speed).toFixed(1)})):e.speed>1.15&&t.push(S(`mel.faster`,{n:e.speed.toFixed(1)})),e.myPauses>e.modelPauses&&t.push(S(`mel.pauses`,{n:e.myPauses-e.modelPauses})),t.join(` · `)}function pT({modelEnding:e,myEnding:t}){return e===`rise`&&t!==`rise`?S(`mel.endRise`):e===`fall`&&t!==`fall`?S(`mel.endFall`):``}async function mT(e,t,n){N(e,M`<span class="pg-melody-wait">${S(`mel.wait`)}</span>`);try{let[r,i]=await Promise.all([Eb(t),n??Promise.resolve(null)]),a=i?await Eb(i):null;if(!e.isConnected)return;let o=a&&aT(a,r);if(a&&o){let t=oT(a,r),n=t?fT(t):``,i=pT(o);N(e,M`
                <div class="pg-melody-head">
                    <span>${S(`mel.title`)}</span>
                    <span class="pg-melody-score">${S(`mel.match`,{n:o.score})}</span>
                </div>
                ${dT(o.mine,o.model)}
                <div class="pg-melody-legend"><span class="pg-melody-key-model">${S(`mel.model`)}</span><span class="pg-melody-key-mine">${S(`mel.mine`)}</span></div>
                ${i&&M`<div class="pg-melody-ending">${i}</div>`}
                ${n&&M`<div class="pg-melody-pace">${n}</div>`}`);return}let s=Ew(r);if(!s){e.replaceChildren();return}N(e,M`
            <div class="pg-melody-head"><span>${S(`mel.title`)}</span></div>
            ${dT(s,null)}
            <div class="pg-melody-note">${S(`mel.mineOnly`)}</div>`)}catch(t){p(`voice`,`melody: ${String(t.message??t)}`),e.isConnected&&e.replaceChildren()}}var hT=new Set(`p.b.t.d.k.ɡ.f.v.θ.ð.s.z.ʃ.ʒ.h.tʃ.dʒ.m.n.l.ɹ.w.j.pl.bl.kl.ɡl.fl.sl.pɹ.bɹ.tɹ.dɹ.kɹ.ɡɹ.fɹ.θɹ.ʃɹ.tw.dw.kw.ɡw.sw.θw.pj.bj.kj.ɡj.fj.vj.mj.hj.nj.lj.sp.st.sk.sm.sn.spl.spɹ.stɹ.skɹ.skw.spj.skj`.split(`.`)),gT={1:`ˈ`,2:`ˌ`,0:``},_T=e=>e.trim().split(/\s+/).filter(Boolean).map(e=>{let t=/^(.+?)([012])$/.exec(e);return t?{sound:t[1],stress:t[2]}:{sound:e}});function vT(e,t=`sounds`){if(t===`ipa-syllables`)return function(e){let t=e.split(/(?=[ˈˌ.])/u).filter(e=>e.replace(/^[ˈˌ.]/u,``)),n=t.findIndex(e=>e.startsWith(`ˈ`));return{ipa:t.map(e=>(t.length>1?e:e.replace(/^[ˈˌ]/u,``)).replace(/^\./u,``)).join(``),syllables:t.length,stressed:t.length===1?0:n}}(e);let n=_T(e),r=n.map((e,t)=>e.stress===void 0?-1:t).filter(e=>e>=0);if(!r.length)return{ipa:n.map(e=>e.sound).join(``),syllables:1,stressed:-1};let i=[0];for(let e=1;e<r.length;e++){let t=r[e-1]+1,a=r[e],o=a;for(let e=t;e<a;e++)if(hT.has(n.slice(e,a).map(e=>e.sound).join(``))){o=e;break}i.push(o)}let a=-1;return{ipa:i.map((e,t)=>{let o=i[t+1]??n.length,s=n[r[t]].stress??`0`;return s===`1`&&a<0&&(a=t),(r.length>1?gT[s]:``)+n.slice(e,o).map(e=>e.sound).join(``)}).join(``),syllables:r.length,stressed:a}}var yT=e=>new Set(e.split(/\s+/).filter(Boolean)),bT={en:yT(`a an the and or but nor so if as than that
        i me my you your he him his she her it its we us our they them their
        am is are was were be been do does did have has had will would shall should can could may might must
        to of in on at by for from with into onto`),es:yT(`el la lo los las un una unos unas y e o u ni que si pero
        me te se le les nos os mi mis tu tus su sus
        de del a al en con por para sin`),it:yT(`il lo la i gli le l un uno una e ed o che se ma
        mi ti si ci vi ne gli mio mia tuo tua suo sua
        di del dello della dei degli delle a al allo alla ai agli alle da dal dalla in nel nello nella con su sul per tra fra`),fr:yT(`le la les l un une des du de d et ou que qu si mais
        je j me m te t se s il elle on nous vous ils elles lui leur y en ne n
        mon ma mes ton ta tes son sa ses ce c à au aux`),de:yT(`der die das den dem des ein eine einen einem einer eines und oder aber dass wenn
        ich du er sie es wir ihr mich dich sich mir dir ihn uns euch
        bin bist ist sind seid war hat haben zu in im an am auf aus bei mit von vom zum zur für`)},xT=new Set([`en`,`es`,`it`,`fr`]),ST=/^(?:[aeiouæɑɒɔɛɪʊʌəɚɝ]|aɪ|aʊ|eɪ|oʊ|ɔɪ)/,CT=/[aeiouyæɑɒɔɛɪʊʌəɐøœɚɝ]/u,wT=e=>e.replace(/[ˈˌ.]/gu,``).normalize(`NFD`).replace(/[\u0300-\u036f]/gu,``),TT=(e,t)=>{if(t===`ipa-syllables`){let t=wT(e).replace(/ː/gu,``).at(-1);return!!t&&!CT.test(t)&&t!==`h`}let n=_T(e).at(-1);return!!n&&n.stress===void 0&&n.sound!==`h`},ET=(e,t)=>t===`ipa-syllables`?CT.test(wT(e)[0]??``):ST.test(_T(e)[0]?.sound??``),eE=e=>e.replace(/’/g,`'`),tE=/(\p{L}[\p{L}\p{M}]*(?:['’]\p{L}[\p{L}\p{M}]*)*)/u;function nE(e,t,n=`en`,r=`sounds`){let i=bT[n]??new Set,a=e=>t(e)??t(e.toLowerCase()),o=e.split(tE).filter(Boolean).map(e=>{if(!/^\p{L}/u.test(e))return{text:e,word:!1};let t=eE(e),n=a(t);return{text:e,word:!0,strong:!i.has(t.toLowerCase()),...n&&{sounds:vT(n,r)}}});if(!xT.has(n))return o;let s=o.map((e,t)=>[e,t]).filter(([e])=>e.word);for(let e=0;e+1<s.length;e++){let[t,n]=s[e],[i,c]=s[e+1],l=o.slice(n+1,c).map(e=>e.text).join(``),u=a(eE(t.text)),d=a(eE(i.text));/^ +$/.test(l)&&u&&d&&TT(u,r)&&ET(d,r)&&(t.linked=!0)}return o}var rE=/[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ]/u;function iE(e){let t=[];for(let n of e)rE.test(n)&&t.length?t[t.length-1]+=n:t.push(n);return t}function aE(e){let t=e.indexOf(` `);if(t<1)return null;let n=e.slice(0,t),r=/\d+/.exec(e.slice(t+1));if(!r)return null;let i=iE(n),a=Math.min(Number(r[0]),i.length);return{reading:n,morae:i,high:i.map((e,t)=>a===1?t===0:t>0&&(a===0||t<a)),drop:a}}var oE=/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー々]/u,sE=/^\p{Script=Hiragana}+$/u,cE=10,lE=e=>e.replace(/[\u30a1-\u30f6]/gu,e=>String.fromCharCode(e.charCodeAt(0)-96));function uE(e,t,n){let r=[],i=e=>{let t=r.at(-1);t&&!t.word?t.text+=e:r.push({text:e,word:!1})},a=[...e],o=n&&lE(n);for(let e=0;e<a.length;){if(!oE.test(a[e])){i(a[e]),e++;continue}let n=!1;for(let i=Math.min(cE,a.length-e);i>0;i--){let s=a.slice(e,e+i).join(``);if(i===1&&sE.test(s))break;let c=t(s,i===a.length&&o?e=>lE(e.split(` `)[0])===o:void 0),l=c?aE(c):null;if(l){r.push({text:s,word:!0,strong:!0,pitch:l}),e+=i,n=!0;break}}n||(i(a[e]),e++)}return r}var dE=`https://raw.githubusercontent.com/FigCake/Polyglot.Assets/main`,fE={en:1,es:3,it:1,fr:1,de:5,ja:1},pE=e=>{let t=e.slice(0,2).toLowerCase();return Object.hasOwn(fE,t)?t:null},mE=e=>fE[e];function hE(e,t=``){return e===`es`&&/m[eé]xic|latin|am[eé]rica|argentin|colombi|chile|per[uú]|venezuel|cuba|caribe/i.test(t)?`pron-MX.json`:`pron.json`}var gE=[`sounds`,`ipa-syllables`,`kana-accent`],_E=`polyglot-pron`,vE=1;function yE(e,t){let n=e;if(!n||n.format!==_E||n.version!==vE||n.lang!==t||!n.words||typeof n.words!=`object`||Array.isArray(n.words))return null;let r=n.notation??`sounds`;if(!gE.includes(r))return null;let i=n.words;return{entries:i,notation:r,words:Object.keys(i).length,source:typeof n.source==`string`?n.source:``,savedAt:Date.now()}}var bE=null;function xE(){return bE??=new Promise((e,t)=>{let n=indexedDB.open(E.pronDB,1);n.onupgradeneeded=()=>{n.result.createObjectStore(E.pronStore)},n.onsuccess=()=>{let t=n.result;t.onversionchange=t.onclose=()=>{t.close(),bE=null},e(t)},n.onerror=()=>{bE=null,t(n.error)}})}async function SE(e,t){let n=(await xE()).transaction(E.pronStore,e).objectStore(E.pronStore);return new Promise((e,r)=>{let i=t(n);i.onsuccess=()=>e(i.result),i.onerror=()=>r(i.error)})}var CE=new Map,wE=e=>`hidden:${e}`,TE=(e,t)=>({words:new Map(Object.entries(e.entries).map(([e,t])=>[e,Array.isArray(t)?t:[t]])),notation:e.notation??`sounds`,hidden:new Set(t??[])}),EE=e=>SE(`readonly`,t=>t.get(wE(e))).catch(()=>void 0);async function eD(e){try{let t=await SE(`readonly`,t=>t.get(e));return t?{words:t.words,source:t.source,savedAt:t.savedAt}:null}catch{return null}}async function tD(e){if(CE.has(e))return!0;try{let t=await SE(`readonly`,t=>t.get(e));return t?(CE.set(e,TE(t,await EE(e))),!0):!1}catch{return!1}}var nD=class extends Error{};async function rD(e,t=``,n){let r;try{let i=await fetch(`${dE}/${e}/${hE(e,t)}`,{signal:n,cache:`no-store`});if(!i.ok)throw new nD(`HTTP ${i.status}`);r=await i.json()}catch(e){throw e instanceof nD||n?.aborted?e:new nD(String(e.message??e))}let i=yE(r,e);if(!i)throw new nD(`not pronunciation data this Polyglot reads`);return await SE(`readwrite`,t=>t.put(i,e)),CE.set(e,TE(i,await EE(e))),{words:i.words,source:i.source,savedAt:i.savedAt}}async function iD(e){CE.delete(e),await SE(`readwrite`,t=>t.delete(e))}function aD(e){let t=CE.get(e);return t?(e,n)=>{for(let r of new Set([e,e.toLowerCase()])){if(t.hidden.has(r))return;let e=t.words.get(r);if(e)return(n&&e.find(n))??e[0]}}:null}var oD=e=>CE.get(e)?.notation??`sounds`;async function sD(e,t){await SE(`readwrite`,n=>n.put([...t],wE(e)))}async function cD(e,t){let n=CE.get(e),r=n?.hidden??new Set(await EE(e)??[]);r.add(n&&!n.words.has(t)?t.toLowerCase():t),await sD(e,r)}async function lD(e){let t=CE.get(e);return[...t?.hidden??new Set(await EE(e)??[])].map(e=>({word:e,pron:(t?.words.get(e)??t?.words.get(e.toLowerCase()))?.join(` | `)}))}async function uD(e){CE.get(e)?.hidden.clear(),await SE(`readwrite`,t=>t.delete(wE(e)))}var dD=3,fD=e=>e.replace(/[\u30a1-\u30f6]/g,e=>String.fromCharCode(e.charCodeAt(0)-96)),pD=/^[\u3040-\u309f\u30a0-\u30ffー]+$/u,mD=e=>e.replace(/[\u0361\u035c.ˈˌ]/gu,``);function hD(e,t,n){if(e.find)return e.find.test(mD(t));if(!e.ipa.length)return!1;if(n===`sounds`)return t.split(/\s+/).some(t=>e.ipa.includes(t.replace(/[012]$/,``)));let r=mD(t);return e.ipa.some(e=>r.includes(e))}function gD(e,t){return e.reading?.trim()?fD(e.reading.trim()):pD.test(e.word)?fD(e.word):(t?.notation===`kana-accent`?t.lookup(e.word):void 0)?.split(/\s+/)[0]}function _D(e,t,n,r){let i=e.toLowerCase().startsWith(`ja`),a=new Set(t.words.map(e=>e.toLowerCase())),o=[],s=new Set;for(let e of n){let n=e.word.trim(),c=n.toLowerCase(),l;if(!(!n||s.has(c)||a.has(c)||n.split(/\s+/).length>dD)){if(s.add(c),i){let n=gD(e,r);l=!!n&&!!t.spell?.test(n)}else{let e=r&&r.notation!==`kana-accent`&&n.split(/\s+/).length===1?r.lookup(n)??r.lookup(c):void 0;l=r&&e!==void 0?hD(t,e,r.notation):!!t.spell?.test(c.normalize(`NFC`))}l&&o.push(n)}}return o}var vD=[{source:`words`,key:`speak.srcWords`},{source:`sentences`,key:`speak.srcSentences`}];function yD(e,t=[]){let n=Em(e.getLang())??``,r=t.filter(t=>io(t,l(e.getLang())));return{ownWords:e=>_D(n,e,r,function(e){let t=pE(e),n=t&&aD(t);return t&&n?{lookup:e=>n(e),notation:oD(t)}:void 0}(n)),speak:(t,n)=>e.speak(t,n),getLang:e.getLang,canCheck:e.hasSpeechRecognition,canListen:()=>!!e.listenForWords&&(e.hasBrowserRecognition??e.hasSpeechRecognition)(),listen:(t,n,r)=>e.listenForWords?.(t,n,r)??null,runPronunciationCheck:(t,n,r,i)=>e.runPronunciationCheck(t,n,r,i),logPractice:()=>(e.logPractice??e.logStudy)?.()}}var bD=[{mode:`random`,key:`speak.modeRandom`},{mode:`dictation`,key:`speak.modeDictation`},{mode:`shadowing`,key:`speak.modeShadowing`}],xD=/[^\p{L}\p{M}\p{N} ]/gu,SD=e=>e.normalize(`NFC`).toLowerCase().trim().replace(xD,``);function CD(e,t){let n=SD(e),r=SD(t);return n?r?d(n,r):0:100}var wD=[{min:95,key:`tts.perfect`,cls:`pg-pronun-perfect`},{min:75,key:`tts.great`,cls:`pg-pronun-great`},{min:50,key:`tts.keep`,cls:`pg-pronun-ok`},{min:0,key:`tts.tryAgain`,cls:`pg-pronun-tryagain`}],TD=e=>wD.find(t=>e>=t.min)??wD[wD.length-1],ED=e=>M`<span class="pg-pitch">${e.morae.map((t,n)=>M`<span class="${e.high[n]?`pg-pitch-high`:`pg-pitch-low`}">${t}</span>${e.drop===n+1&&M`<span class="pg-pitch-drop" aria-hidden="true">ꜜ</span>`}`)}</span>`,eO=/^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u;function tO(e){let t=e.some(e=>e.pitch);return M`<span class="pg-marks">${e.map((t,n)=>{if(!t.word)return e[n-1]?.linked&&/^ +$/.test(t.text)?M`<span class="pg-mark-link" aria-hidden="true">‿</span>`:t.text;let r=t.sounds&&t.sounds.syllables>1?t.sounds.ipa:``,i=`pg-mark-word ${t.strong&&!t.pitch?`pg-mark-strong`:``}`,a=r||t.pitch?M` data-action="hide-mark" data-word="${t.text}"`:``;return t.pitch&&eO.test(t.text)?M`<span class="${i}"${a}>${ED(t.pitch)}</span>`:t.pitch?M`<ruby class="${i} pg-mark-pitch"${a}>${t.text}<rt class="pg-mark-ipa">${ED(t.pitch)}</rt></ruby>`:r?M`<ruby class="${i}"${a}>${t.text}<rt class="pg-mark-ipa">${r}</rt></ruby>`:M`<span class="${i}">${t.text}</span>`})}</span><span class="pg-marks-hint">${S(t?`speak.pitchHint`:`speak.marksHint`)}
        <button type="button" class="pg-marks-fix" data-action="fix-marks">${S(`speak.marksWrong`)}</button></span>`}var nO=(e,t)=>M`
    <span class="pg-speak-answer">${t?tO(t):e.word}</span>
    ${e.meaning&&M`<span class="pg-speak-meaning">${e.meaning}</span>`}`;function rO(e){let t=e===`dictation`;return M`
        <div class="pg-speak-card">
            <div class="pg-speak-card-badge">${S(t?`speak.modeDictation`:`speak.modeShadowing`)}</div>
            <button class="pg-speak-play-btn" data-action="play" title="${S(`speak.play`)}" aria-label="${S(`speak.play`)}">🔊</button>
            <div class="pg-speak-hint">${S(t?`speak.dictHint`:`speak.shadHint`)}</div>
            ${t?M`
            <textarea class="pg-speak-textarea text_pole" placeholder="${S(`speak.dictPh`)}" rows="2"
                      autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
            <button class="pg-btn pg-btn-primary pg-btn-full" data-action="check">${S(`speak.check`)}</button>
            <div class="pg-pronun-result"></div>`:M`
            <div class="pg-speak-mic-row">
                <button class="pg-speak-mic-btn" data-action="mic" title="${S(`speak.mic`)}" aria-label="${S(`speak.mic`)}">🎤</button>
                <div class="pg-pronun-result"></div>
            </div>
            <button class="pg-btn pg-btn-secondary pg-speak-show" data-action="show">${S(`speak.showText`)}</button>
            <div class="pg-melody"></div>`}
            <div class="pg-speak-reveal" hidden></div>
            <button class="pg-btn pg-btn-secondary pg-btn-full pg-speak-next" data-action="next" hidden>${S(`speak.next`)}</button>
        </div>`}var iO=class{root;sources;deps;pool=[];index=0;choice=`random`;source;sounds=!1;recognition=null;area;pron;constructor(e,t,n,r){this.root=e,this.sources=t,this.deps=n,this.source=r&&r!==`weak`&&t[r].length?r:t.words.length?`words`:`sentences`;let i=vS(n.getLang());N(e,M`
            ${(t.sentences.length>0||i)&&M`
            <div class="pg-speak-mode-group pg-speak-source" role="group">${vD.map(e=>M`
                <button class="pg-speak-mode-btn ${e.source===this.source&&`active`}" data-action="source" data-source="${e.source}" ${!t[e.source].length&&M`disabled`}>${S(e.key)} ${t[e.source].length}</button>`)}
                ${i&&M`<button class="pg-speak-mode-btn" data-action="sounds">${S(`speak.srcSounds`)}</button>`}
            </div>`}
            <div class="pg-speak-controls">
                <div class="pg-speak-mode-group" role="group">${bD.map(e=>M`
                    <button class="pg-speak-mode-btn ${e.mode===this.choice&&`active`}" data-action="mode" data-mode="${e.mode}">${S(e.key)}</button>`)}
                </div>
                <span class="pg-speak-progress"></span>
            </div>
            <div class="pg-speak-card-area"></div>`),this.area=e.querySelector(`.pg-speak-card-area`),this.pron=pE(Em(n.getLang())??``),this.pron&&tD(this.pron),e.addEventListener(`click`,e=>this.onClick(e)),e.addEventListener(`keydown`,e=>{let t=e.target;(e.key===`Enter`||e.key===` `)&&t.matches(`[role="button"][data-action]`)&&(e.preventDefault(),t.click())}),r===`weak`?this.showSounds(!0,!0):this.restart()}get entry(){return this.pool[this.index]}showSounds(e,t=!1){if(this.sounds=e,this.root.querySelector(`.pg-speak-controls`)?.toggleAttribute(`hidden`,e),this.root.querySelectorAll(`[data-action="source"], [data-action="sounds"]`).forEach(t=>t.classList.toggle(`active`,e?t.matches(`[data-action="sounds"]`):t.matches(`[data-source="${this.source}"]`))),e){this.recognition?.abort(),this.recognition=null;let e=document.createElement(`div`);this.area.replaceChildren(e),yS(e,yD(this.deps,this.sources.words),t)}}restart(){this.sounds&&this.showSounds(!1),this.pool=ct(this.sources[this.source]),this.index=0,this.render()}modeFor(){let e=this.choice===`random`?Math.random()<.5?`dictation`:`shadowing`:this.choice;return e===`shadowing`&&!this.deps.hasSpeechRecognition()?`dictation`:e}render(){this.recognition?.abort(),this.recognition=null;let e=this.root.querySelector(`.pg-speak-progress`);e&&(e.textContent=`${Math.min(this.index+1,this.pool.length)} / ${this.pool.length}`);let t=this.entry;t?(N(this.area,rO(this.modeFor())),this.deps.speak(t.word,this.deps.getLang(),this.voiceOf(t))):N(this.area,M`
                <div class="pg-score-perfect">${S(`speak.done`)}</div>
                <button class="pg-btn pg-btn-secondary pg-btn-full pg-speak-restart" data-action="restart">${S(`speak.restart`)}</button>`)}marksOf(e){let t=this.pron&&aD(this.pron);if(!this.pron||!t)return null;let n=oD(this.pron);return n===`kana-accent`?uE(e.word,t,e.reading):nE(e.word,t,this.pron,n)}fixMarks(e){let t=this.area.querySelector(`.pg-marks`);if(!t)return;let n=!t.classList.contains(`pg-marks-fixing`);t.classList.toggle(`pg-marks-fixing`,n),t.querySelectorAll(`[data-action="hide-mark"]`).forEach(e=>{n?(e.setAttribute(`role`,`button`),e.tabIndex=0):(e.removeAttribute(`role`),e.removeAttribute(`tabindex`))}),e.textContent=S(n?`speak.marksPick`:`speak.marksWrong`)}async hideMark(e){let t=e.dataset.word;if(!this.pron||!t||!e.closest(`.pg-marks-fixing`))return;await cD(this.pron,t.replace(/’/g,`'`));let n=this.area.querySelector(`.pg-speak-reveal`),r=this.entry;n&&r&&N(n,nO(r,this.marksOf(r)))}reveal(e=!0){let t=this.entry,n=this.area.querySelector(`.pg-speak-reveal`);if(!t||!n)return;N(n,nO(t,this.marksOf(t))),n.hidden=!1,this.area.querySelector(`.pg-speak-show`)?.remove();let r=this.area.querySelector(`.pg-speak-next`);r&&e&&(r.hidden=!1)}check(e){let t=this.entry,n=this.area.querySelector(`textarea`)?.value.trim(),r=this.area.querySelector(`.pg-pronun-result`);if(!t||!n||!r)return;let i=CD(t.word,n),a=TD(i);r.className=`pg-pronun-result ${a.cls}`,r.textContent=`${i}% — ${S(a.key)}`,e.hidden=!0,this.deps.logStudy?.(),this.reveal()}listen(e){if(e.dataset.active===`true`){this.recognition?.abort();return}let t=this.area.querySelector(`.pg-pronun-result`),n=this.area.querySelector(`.pg-melody`),r=this.entry;if(!r||!t)return;let i=n?e=>void mT(n,e,this.deps.modelSound?.(r.word,this.deps.getLang(),this.voiceOf(r))??null):void 0;n?.replaceChildren(),this.recognition=this.deps.runPronunciationCheck(r.word,e,t,e=>{e&&(this.deps.logPractice??this.deps.logStudy)?.(),this.reveal()},i,ya(r,this.deps.getLang()))}voiceOf(e){return{audio:e.audio,keep:{word:e.word,field:`audio`},speaker:e.speaker}}onClick(e){if(this.sounds&&!e.target.closest(`.pg-speak-source`))return;let t=e.target.closest(`[data-action]`);if(t)switch(t.dataset.action){case`mode`:this.root.querySelectorAll(`[data-action="mode"]`).forEach(e=>e.classList.toggle(`active`,e===t)),this.choice=t.dataset.mode,this.restart();break;case`source`:this.source=t.dataset.source,this.restart(),this.showSounds(!1);break;case`sounds`:this.showSounds(!0);break;case`play`:this.entry&&this.deps.speak(this.entry.word,this.deps.getLang(),this.voiceOf(this.entry));break;case`check`:this.check(t);break;case`say-word`:this.entry&&t.dataset.word&&this.deps.speak(t.dataset.word,ya(this.entry,this.deps.getLang()));break;case`mic`:this.listen(t);break;case`show`:this.reveal(!1);break;case`fix-marks`:this.fixMarks(t);break;case`hide-mark`:this.hideMark(t);break;case`next`:this.index++,this.render();break;case`restart`:this.restart()}}};function aO(e,t,n){let r=H().filter(e=>e.word?.trim()),i={words:r.filter(W),sentences:r.filter(e=>e.level===`sentence`)};!i.words.length&&!i.sentences.length?vS(t.getLang())?yS(e,yD(t),n===`weak`):N(e,M`<div class="pg-error-msg">${S(`speak.noEntries`)}</div>`):new iO(e,i,t,n)}var oO=12,sO=4,cO=600,lO=e=>(e?.meaning??``).trim().toLowerCase();function uO(e,t){return H().filter(n=>lO(n)&&n.level!==`grammar`&&n.level!==`sentence`&&(e===`all`||(e===`missed`?t1(n):(n.setIds??[]).includes(e)))&&(t===`all`||n.level===t))}function dO(e,t,n){let r=ct(t).slice(0,oO),i=new Map(r.map(e=>[e.word,lO(e)])),a=0,o=0,s={},c,l=(e,t)=>M`
        <button class="pg-match-card pg-match-${t}" data-side="${t}" data-word="${e.word}">${t===`word`?e.word:e.meaning}</button>`;N(e,M`
        <div class="pg-match-header">
            <span class="pg-match-score" aria-live="polite">0 / ${r.length}</span>
            <button class="pg-icon-btn pg-match-quit" title="${S(`mat.quit`)}" aria-label="${S(`mat.quit`)}"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="pg-match-grid">
            <div class="pg-match-col">${ct(r).map(e=>l(e,`word`))}</div>
            <div class="pg-match-col">${ct(r).map(e=>l(e,`mean`))}</div>
        </div>`);let u=()=>{let{word:t,mean:l}=s;if(!t||!l)return;if(s.word=s.mean=void 0,i.get(t.dataset.word??``)!==i.get(l.dataset.word??``)){o+=n?.relearn([t.dataset.word??``])??0,t.classList.add(`pg-match-wrong`),l.classList.add(`pg-match-wrong`),setTimeout(()=>[t,l].forEach(e=>e.classList.remove(`pg-match-wrong`,`pg-match-selected`)),cO);return}t.classList.add(`pg-match-correct`),l.classList.add(`pg-match-correct`);let u=e.querySelector(`.pg-match-score`);u&&(u.textContent=`${++a} / ${r.length}`),m9(),a===r.length&&(n?.sayRelearned(o),c=setTimeout(()=>N(e,M`<div class="pg-match-complete">${S(`mat.done`,{n:r.length})}</div>`),cO))};e.onclick=t=>{let r=t.target;if(r.closest(`.pg-match-quit`)){e.replaceChildren(),c?clearTimeout(c):n?.sayRelearned(o);return}let i=r.closest(`.pg-match-card`);if(!i||i.matches(`.pg-match-correct, .pg-match-wrong`))return;let a=i.dataset.side;s[a]?.classList.remove(`pg-match-selected`),s[a]=i,i.classList.add(`pg-match-selected`),u()}}function fO(e,t){let n=uO(`missed`,`all`).length;N(e,M`
        <div class="pg-match-setup">
            <div class="pg-match-setup-title">${S(`mat.title`)}</div>
            <div class="pg-match-options">
                <select class="pg-set-select pg-match-set" aria-label="${S(`mat.allWords`)}">
                    <option value="all">${S(`mat.allWords`)}</option>
                    ${n>0&&M`<option value="missed">${S(`wb.missed`,{n})}</option>`}
                    ${fp().map(e=>M`<option value="${e.id}">${e.name}</option>`)}
                </select>
                <select class="pg-set-select pg-match-level" aria-label="${S(`mat.allLevels`)}">
                    <option value="all">${S(`mat.allLevels`)}</option>
                    ${pe.map(e=>M`<option value="${e}">${e}</option>`)}
                </select>
            </div>
            <div class="pg-match-count"></div>
            <button class="pg-btn pg-btn-primary pg-btn-full pg-match-start">${S(`mat.start`)}</button>
        </div>
        <div class="pg-match-game"></div>`);let r=t=>e.querySelector(t)?.value??`all`,i=()=>uO(r(`.pg-match-set`),r(`.pg-match-level`)),a=e.querySelector(`.pg-match-count`),o=e.querySelector(`.pg-match-start`),s=()=>{let e=i().length;a&&(a.textContent=e>=sO?S(`mat.available`,{total:e,n:Math.min(e,oO)}):S(`mat.notEnough`,{n:e})),o&&(o.disabled=e<sO)};e.querySelector(`.pg-match-options`)?.addEventListener(`change`,s),o?.addEventListener(`click`,()=>dO(e.querySelector(`.pg-match-game`),i(),t)),s()}function pO(e,t,n,r,i=5){return`You are an expert ${t} language tutor creating a diagnostic quiz for a CEFR ${n} learner.
Create exactly ${i} multiple-choice questions based ONLY on the text below.
${i<=5?`Cover ALL of these types (one each):
  1. "vocab"   — word meaning or synonym/antonym
  2. "verb"    — conjugation, tense, mood, or verb form
  3. "grammar" — preposition, article, agreement, connective, or word order
  4. "idiom"   — fixed expression, collocation, or idiomatic usage
  5. "reading" — comprehension: what does a specific sentence/phrase mean in context?`:`Distribute questions across these types:
  - "vocab"   — word meaning, synonym/antonym (≈4 questions)
  - "verb"    — conjugation, tense, mood, aspect, irregular forms (≈5 questions)
  - "grammar" — preposition, article, agreement, word order, connectives (≈5 questions)
  - "idiom"   — fixed expression, collocation, idiomatic usage (≈3 questions)
  - "reading" — comprehension: meaning of a phrase/sentence in context (≈3 questions)`}

Rules:
- Each question MUST reference actual words or sentences from the text.
- Use only the story (narration and dialogue), never status windows, stats or other metadata.
- Distractors must be plausible but clearly wrong.
- question: ask in ${r}.
- explanation: explain WHY the answer is correct and why the others are wrong (${r}, 2-3 sentences).

Return ONLY:
{
  "questions": [
    {
      "type": "vocab|verb|grammar|idiom|reading",
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "answer": "correct answer text (must match one option exactly)",
      "explanation": "..."
    }
  ]
}

Text:
<text>${e}</text>`}function mO(e,t,n,r=[]){return`You are an expert ${e} language tutor. ${r.length?`Create exactly ${r.length} fill-in-the-blank questions for a CEFR ${t} learner whose native language is ${n}, one on each of these ${e} words or expressions the learner is studying (the meaning in parentheses is only a guide):
${en(r)}
Each blank is filled by that word, in the form the sentence needs (conjugated, agreed, inflected). The distractors are other words or forms that a learner could confuse with it.
- "word": the word from the list exactly as written there.
- "type": "vocab", "verb", "preposition" or "idiom", whichever fits the word.`:`Create exactly 20 fill-in-the-blank questions for a CEFR ${t} learner whose native language is ${n}.
Focus EXCLUSIVELY on these three categories (distribute evenly, ~7 each):
  1. "preposition" — choosing the correct preposition or prepositional phrase
  2. "verb"        — correct conjugation/tense/mood/aspect of a given verb
  3. "idiom"       — completing a fixed expression or collocation
- "word": leave empty.`}

Each question presents a natural ${e} sentence with one blank (___), and four options.
Pitch difficulty precisely at CEFR ${t}. Do NOT base questions on any specific text.

Rules:
- question: the ${e} sentence with ___ for the blank.
  Add a brief ${n} hint in parentheses when helpful (e.g. "(infinitive: essere)").
- options: four choices in ${e}. Distractors must be plausible but clearly wrong.
- answer: must match one option exactly.
- explanation: grammar rule or word use explained in ${n}, 2 sentences.

Return ONLY valid JSON:
{
  "questions": [
    {
      "type": "vocab|verb|preposition|idiom",
      "word": "",
      "question": "${e} sentence with ___",
      "options": ["A", "B", "C", "D"],
      "answer": "correct option text",
      "explanation": "..."
    }
  ]
}`}function hO(e,t,n,r,i=10){let a=e.filter(e=>e.table).map(e=>`${e.word}: ${JSON.stringify(e.table)}`).join(`
`);return`You are a ${t} grammar drill coach.
Generate exactly ${i} multiple-choice questions testing the learner's knowledge of verb forms, at CEFR ${n}.
${e.length?`Use these ${t} verbs the learner is studying, spreading the questions over all of them: ${e.map(e=>e.word).join(`, `)}.
${a&&`Conjugation tables the learner has opened (use their forms and person labels):
${a}
`}- "word": the verb (as listed) the question tests.`:`Choose 3 to 5 verbs a CEFR ${n} learner of ${t} needs (common regular and irregular ones), spreading the questions over them.
- "word": the infinitive of the verb the question tests.`}

Rules:
- Each question asks for the correct conjugated form given a person + tense.
- "question": e.g. "parlare — io / Presente → ?" — name the verb, the person and the tense.
- "options": 4 choices — 1 correct form + 3 plausible distractors (other persons or tenses of the same verb).
- "answer": the exact correct form string.
- "explanation": one sentence in ${r} explaining the form or any irregularity.
- "type": always "verb".
- Vary the tenses and persons — do NOT repeat the same cell twice.

Return ONLY valid JSON — no preamble, no fences:
{
  "questions": [
    { "type": "verb", "word": "...", "question": "...", "options": ["...","...","...","..."], "answer": "...", "explanation": "..." }
  ]
}`}function gO(e,t,n,r=10,i={grammar:[],words:[]}){let{grammar:a,words:o}=i;return`You are an expert ${e} tutor writing the grammar section of a ${e} exam for a CEFR ${t} learner whose native language is ${n}.
Create exactly ${r} fill-in-the-gap questions the learner answers by TYPING the missing form — like the grammar tasks standardised ${e} exams use at ${t}.

${a.length?`Build the questions on these grammar points the learner saved, and on grammar easily confused with them (a similar form, the contrasting mood or tense, a near-synonymous construction) — about half on the saved points, half on the confusable ones:
${a.map(e=>`- ${e.pattern}${e.meaning?` (${e.meaning})`:``}`).join(`
`)}`:`Cover the grammar these exams test at ${t}, spread over different points: verb forms (tense, mood, aspect, conjugation), agreement, prepositions or particles, articles or cases, pronouns, connectors, word formation — whichever matter in ${e} at ${t}.`}

Rules:
- "sentence": a natural ${e} sentence with exactly one gap written ___ (three underscores). The gap is one word or a short form (at most 3 words).
- "hint": in parentheses, what goes in the gap so only one form fits: the base word (e.g. "(venir)", "(食べる)", "(beautiful)") or the kind of word (e.g. "(preposition)").
- "answers": every correct fill, exactly as it would be written. For Japanese, include both the kanji and the kana spelling when both are common.
- "point": the grammar point in ${n}, 2–5 words.
- "explanation": why, in ${n}, one or two sentences.
- "word": the learner's word the sentence uses (from the list), or empty.
${o.length?`
Where natural, build the sentences with these words the learner is studying, and when a sentence uses one of them, give it in "word" exactly as listed:
${en(o)}
`:``}
Return ONLY:
{ "questions": [{ "sentence": "", "hint": "", "answers": [""], "point": "", "explanation": "", "word": "" }] }`}var _O=(e,t)=>M`
    <div class="pg-score-text">${S(`qz.score`,{n:e-t,total:e})}</div>
    ${t?M`<button class="pg-btn pg-btn-secondary pg-btn-full pg-quiz-retry">${S(`qz.retry`,{n:t})}</button>`:M`<div class="pg-score-perfect">${S(`qz.allCorrect`)}</div>`}`,vO=4;function yO(e){return e.normalize(`NFC`).trim().replace(/\s+/g,` `).toLocaleLowerCase()}var bO=e=>typeof e==`string`||typeof e==`number`?String(e).trim():``;function xO(e,t){let n=Array.isArray(e)?e:e&&typeof e==`object`?Object.values(e):[],r=new Map;for(let e of n.map(bO)){if(!e)continue;let n=yO(e);r.has(n)&&e!==t||r.set(n,e)}return[...r.values()]}function SO(e,t){let n=yO(e),r=t.findIndex(e=>yO(e)===n);if(r!==-1)return r;let i=/^([a-z])[).:]?$/i.exec(e.trim());if(i){let e=i[1].toLowerCase().charCodeAt(0)-97;if(e<t.length)return e}let a=/^(\d+)[).:]?$/.exec(e.trim());if(a){let e=Number(a[1])-1;if(e>=0&&e<t.length)return e}return-1}function CO(e,t=Math.random){if(!e||typeof e!=`object`)return null;let n=e,r=bO(n.question),i=bO(n.answer),a=xO(n.options,i);if(!r||!i)return null;let o=SO(i,a);if(o===-1?a=function(e,t,n){let r=t.slice(0,3),i=Math.floor(n()*(r.length+1));return[...r.slice(0,i),e,...r.slice(i)]}(i,a,t):i=a[o],a.length>vO){let e=a.filter(e=>e!==i).slice(0,3);a=a.filter(t=>t===i||e.includes(t))}if(a.length<2)return null;let s=bO(n.passage),c=bO(n.word);return{type:bO(n.type),question:r,options:a,answer:i,explanation:bO(n.explanation),...s?{passage:s}:{},...c?{word:c}:{}}}function wO(e,t=Math.random){return(Array.isArray(e)?e:[]).map(e=>CO(e,t)).filter(e=>e!==null)}function TO(e,t){let n=t.filter(e=>!!e);n.length&&e.material?.relearn(n)}var EO=e=>M`<div class="pg-quiz-note">${S(`qz.generalNote`,{level:e})}</div>`,ek=5,tk=h(e=>e.question.trim().toLowerCase()),nk=new WeakMap;function rk(e){nk.get(e)?.abort();let t=new AbortController;return nk.set(e,t),t.signal}var ik=(e=4)=>M`${Array.from({length:e},()=>M`
    <div class="pg-skeleton-quiz pg-skeleton">
        <div class="pg-skeleton-line pg-skeleton"></div>
        <div class="pg-skeleton-q pg-skeleton"></div>
        <div class="pg-skeleton-opt pg-skeleton"></div>
        <div class="pg-skeleton-opt pg-skeleton"></div>
        <div class="pg-skeleton-opt pg-skeleton"></div>
        <div class="pg-skeleton-opt pg-skeleton"></div>
    </div>`)}`,ak=(e,t)=>M`<div class="${e===`error`?`pg-error-msg`:`pg-empty-hint`}">${t}</div>`;function ok(e,t,n){let r=e.type in ve?S(ve[e.type]):e.type;return M`
        <div class="pg-quiz-card" data-idx="${t}">
            ${n&&M`<div class="pg-quiz-passage">${e.passage}</div>`}
            <div class="pg-quiz-type-badge">${r}</div>
            <div class="pg-quiz-q">Q${t+1}. ${e.question}</div>
            <div class="pg-quiz-options">${e.options.map(t=>M`
                <button class="pg-opt-btn" ${t===e.answer&&M`data-correct`}>${t}</button>`)}
            </div>
            <div class="pg-quiz-exp" hidden>
                <span class="pg-quiz-correct-label">${S(`qz.typedAnswer`,{answer:e.answer})}</span><br>
                ${e.explanation}
            </div>
        </div>`}function sk(e,t){let n=t.wrongAnswers();n.some(t=>t.question===e.question)||t.saveWrongAnswers([...n,{type:e.type,question:e.question,options:e.options,answer:e.answer,explanation:e.explanation,savedAt:Date.now()}])}function ck(e,t,n){let r=e.container.querySelector(`.pg-quiz-score`);if(r){r.hidden=!1,N(r,_O(t.length,n.length)),TO(e.deps,n.map(e=>t[e].word)),r.querySelector(`.pg-quiz-retry`)?.addEventListener(`click`,()=>{lk(e,n.map(e=>({...t[e],options:ct(t[e].options)})),!0)});for(let r of n){let n=e.container.querySelector(`.pg-quiz-card[data-idx="${r}"] .pg-quiz-exp`);if(!n)continue;let i=Object.assign(document.createElement(`button`),{className:`pg-btn pg-btn-secondary pg-quiz-save-btn`,textContent:S(`qz.saveWrong`)});i.addEventListener(`click`,()=>{sk(t[r],e.deps),i.textContent=S(`qz.wrongSaved`),i.disabled=!0}),n.after(i)}}}function lk(e,t,n=!1){let{container:r,signal:i}=e;N(r,M`
        ${e.header}
        ${n&&M`<div class="pg-quiz-retry-header">${S(`qz.retryHeader`)}</div>`}
        ${function(e){return M`${e.map((t,n)=>ok(t,n,!!t.passage&&t.passage!==e[n-1]?.passage))}`}(t)}
        <div class="pg-quiz-score" hidden></div>`);let a=new AbortController;i.addEventListener(`abort`,()=>a.abort(),{once:!0});let o=[],s=0;r.addEventListener(`click`,n=>{let r=n.target.closest(`.pg-opt-btn`),i=r?.closest(`.pg-quiz-card`);if(!r||!i||i.classList.contains(`pg-answered`))return;let c=`correct`in r.dataset;i.classList.add(`pg-answered`),r.classList.add(c?`pg-opt-correct`:`pg-opt-wrong`),i.querySelector(`.pg-quiz-exp`)?.removeAttribute(`hidden`),c||o.push(Number(i.dataset.idx)),e.deps.logStudy?.(),++s===t.length&&(a.abort(),ck(e,t,o.sort((e,t)=>e-t)))},{signal:a.signal})}async function uk(e,t,n,r=rk(e)){N(e,M`${n.header}${ik(n.skeleton)}`);try{let{data:i}=await t.ai.json({prompt:n.prompt,signal:r,accept:Ee(`questions`,wO),merge:tk});if(r.aborted)return;lk({container:e,deps:t,signal:r,header:n.header},i)}catch(t){if(r.aborted)return;N(e,ak(`error`,S(`qz.genFail`,{msg:t instanceof Error?t.message:String(t)})))}}async function dk(e,t,n=xe.quizHistoryMessages,r=5){let i=rk(e),a=(t.getContext().chat??[]).map(e=>({name:e.name,mes:df(e.mes??``,t.getSettings())})).filter(e=>e.mes);if(a.length<2){N(e,ak(`empty`,S(`qz.noMessages`)));return}let o=a.slice(-n).map(e=>`${e.name}: ${e.mes}`).join(`
`),{cefr_level:s}=t.getSettings();return uk(e,t,{prompt:pO(o,t.getLang(),s,t.getNativeLang(),r)},i)}async function fk(e,t){let n=rk(e),r=t.getLang(),i=t.getSettings().cefr_level;N(e,ik(3));let a=t.material?.verbs()??[],o=a.length?await t.getAllConjCache(r).catch(()=>[]):[];if(n.aborted)return;let s=e=>e.normalize(`NFKC`).toLowerCase().trim(),c=new Map(o.map(e=>[s(e.word),e.data])),l=a.map(e=>({word:e.word,table:c.get(s(e.word))}));return uk(e,t,{prompt:hO(l,r,i,t.getNativeLang()),skeleton:3,header:l.length?M`<div class="pg-quiz-drill-header">${l.map(e=>M`<span class="pg-quiz-drill-verb">${e.word}</span>`)}</div>`:EO(i)},n)}function pk(e,t){let n=rk(e),r=t.wrongAnswers();return r.length?(e.addEventListener(`click`,async n=>{n.target.closest(`.pg-targeted-clear`)&&await t.askConfirm(S(`qz.clearWrong`)+`?`)&&(t.saveWrongAnswers([]),rk(e),N(e,ak(`error`,S(`qz.noWrong`))))},{signal:n}),uk(e,t,{prompt:function(e,t,n){return`You are a ${t} language tutor creating a targeted remedial exam.
The learner previously got these questions WRONG:

${e.map((e,t)=>`${t+1}. [type: ${e.type}] Q: "${e.question}" | Correct answer: "${e.answer}" | Rule: "${e.explanation}"`).join(`
`)}

For each wrong answer, generate 2 NEW questions targeting the SAME linguistic weakness:
- For "vocab" type: use the same word in a different example sentence (fill-in-the-blank or meaning).
- For "verb" type: test the same verb form or tense pattern with a different verb or person.
- For "grammar" type: test the same grammar rule (agreement, preposition, article, word order) in a new context.
- For "idiom" type: test the same fixed expression or a closely related collocation.
- For "reading" type: create a new short passage testing the same comprehension skill.

Rules:
- Total questions: exactly ${e.length*2}.
- "type": same as the source wrong answer.
- "options": 4 choices — 1 correct + 3 plausible distractors.
- "explanation": 1–2 sentences in ${n} explaining the rule tested.
- Do NOT reuse the exact original question text.

Return ONLY valid JSON — no preamble, no fences:
{
  "questions": [
    { "type": "...", "question": "...", "options": ["...","...","...","..."], "answer": "...", "explanation": "..." }
  ]
}`}(ct(r).slice(0,ek),t.getLang(),t.getNativeLang()),header:M`
            <div class="pg-quiz-targeted-header">
                <span>${S(`qz.wrongCount`,{n:r.length})}</span>
                <button class="pg-btn pg-btn-secondary pg-btn-compact pg-targeted-clear">${S(`qz.clearWrong`)}</button>
            </div>`},n)):(N(e,ak(`error`,S(`qz.noWrong`))),Promise.resolve())}var mk=10,hk=()=>M`${[0,1,2].map(()=>M`
    <div class="pg-skeleton-quiz pg-skeleton">
        <div class="pg-skeleton-line pg-skeleton"></div>
        <div class="pg-skeleton-q pg-skeleton"></div>
    </div>`)}`;function gk(e,t){let[n,r]=e.sentence.split(`___`);return M`
        <div class="pg-quiz-card pg-typed-card" data-idx="${t}">
            ${e.point&&M`<div class="pg-quiz-type-badge">${e.point}</div>`}
            <div class="pg-quiz-q">
                Q${t+1}. ${n}<form class="pg-typed-form"><input class="pg-soft-input pg-typed-input" type="text" autocomplete="off"
                    spellcheck="false" autocapitalize="off" enterkeyhint="done" aria-label="${e.hint||S(`qz.typedBlank`)}"></form>${r}
                ${e.hint&&M`<span class="pg-typed-hint">${e.hint}</span>`}
            </div>
            <div class="pg-quiz-exp" hidden>
                <span class="pg-quiz-correct-label">${S(`qz.typedAnswer`,{answer:e.answers.join(` / `)})}</span>
                <span class="pg-typed-close" hidden>${S(`qz.typedClose`)}</span><br>
                ${e.explanation}
            </div>
        </div>`}function _k(e,t){let n=t.wrongAnswers(),r=`${e.sentence} ${e.hint}`.trim();n.some(e=>e.question===r)||t.saveWrongAnswers([...n,{type:`grammar`,question:r,options:[],answer:e.answers[0],explanation:e.explanation,savedAt:Date.now()}])}function vk(e,t,n,r,i=!1){N(e,M`
        ${i&&M`<div class="pg-quiz-retry-header">${S(`qz.retryHeader`)}</div>`}
        ${n.map((e,t)=>gk(e,t))}
        <button class="pg-btn pg-btn-primary pg-btn-full pg-typed-grade-all">${S(`qz.typedGradeAll`)}</button>
        <div class="pg-quiz-score" hidden></div>`);let a=[],o=0,s=(i,s=!1)=>{let c=i.closest(`.pg-typed-card`);if(!c||c.classList.contains(`pg-answered`)||!i.value.trim()&&!s)return;let l=Number(c.dataset.idx),u=wC(i.value,n[l].answers);c.classList.add(`pg-answered`),i.readOnly=!0,i.classList.add(u===`correct`?`pg-typed-ok`:`pg-typed-bad`),c.querySelector(`.pg-quiz-exp`)?.removeAttribute(`hidden`),u===`close`&&c.querySelector(`.pg-typed-close`)?.removeAttribute(`hidden`),u!==`correct`&&a.push(l),t.logStudy?.();let d=[...e.querySelectorAll(`.pg-typed-input`)].find(e=>!e.readOnly);s||d?.focus({preventScroll:!1}),++o===n.length&&(e.querySelector(`.pg-typed-grade-all`)?.remove(),yk(e,t,n,a.sort((e,t)=>e-t),r))};e.addEventListener(`submit`,e=>{let t=e.target;if(!t.matches?.(`.pg-typed-form`))return;e.preventDefault();let n=t.querySelector(`.pg-typed-input`);n&&s(n)},{signal:r}),e.querySelector(`.pg-typed-grade-all`)?.addEventListener(`click`,()=>{for(let t of e.querySelectorAll(`.pg-typed-input`))s(t,!0)},{signal:r}),e.querySelector(`.pg-typed-input`)?.focus({preventScroll:!0})}function yk(e,t,n,r,i){let a=e.querySelector(`.pg-quiz-score`);if(a){a.hidden=!1,N(a,_O(n.length,r.length)),TO(t,r.map(e=>n[e].word)),a.querySelector(`.pg-quiz-retry`)?.addEventListener(`click`,()=>{vk(e,t,r.map(e=>n[e]),rk(e),!0)});for(let a of r){let r=e.querySelector(`.pg-typed-card[data-idx="${a}"] .pg-quiz-exp`);if(!r)continue;let o=Object.assign(document.createElement(`button`),{className:`pg-btn pg-btn-secondary pg-quiz-save-btn`,textContent:S(`qz.saveWrong`)});o.addEventListener(`click`,()=>{_k(n[a],t),o.textContent=S(`qz.wrongSaved`),o.disabled=!0},{signal:i}),r.after(o)}}}async function bk(e,t){let n=rk(e),r=t.getSettings().cefr_level,i=t.material?.grammar()??[],a=t.material?.words()??[],o=i.length>0||a.length>=5,s=o?null:EO(r);N(e,M`${s}${hk()}`);try{let{data:c}=await t.ai.json({prompt:gO(t.getLang(),r,t.getNativeLang(),mk,o?{grammar:i,words:a}:void 0),signal:n,accept:xC,merge:h(e=>e.sentence)});if(n.aborted)return;if(vk(e,t,c,n),s){let t=document.createElement(`div`);N(t,s),e.prepend(...t.childNodes)}}catch(t){if(n.aborted)return;N(e,M`<div class="pg-error-msg">${S(`qz.genFail`,{msg:t instanceof Error?t.message:String(t)})}</div>`)}}var xk={letter:`a letter or email answering a concrete situation (an invitation, a complaint, a request, news to a friend…). Say who writes to whom and why; the register (formal or informal) follows from the situation.`,opinion:`a text giving and supporting an opinion on a topic (an article, a forum post, a review or an essay). At A1–A2 make it a simple text about the learner's own life, likes and plans instead.`,scene:`an in-story text based on the conversation below: a message, letter or diary entry the learner's character writes about what happened. Keep names and situations from the story.`};function Sk(e,t,n,r,i,a=``){return`You are an examiner writing a ${t} writing task for a CEFR ${n} learner whose native language is ${r}.
Model it on the writing tasks standardised ${t} exams set at ${n}, without copying any real exam.

The task: ${xk[e]}
Length: ${i}.

Rules:
- "title": a short title in ${t}.
- "instructions": the task in ${t}, 2–4 sentences, at a level a ${n} learner reads easily.
- "points": 3–4 things the text must include, in ${t}.
- "register": "formal", "informal" or "neutral".
- "instructions_native": the instructions and points translated into ${r}, one short paragraph.
${a&&`
The conversation (use it only as the story):
<conversation>
${a}
</conversation>
`}
Return ONLY:
{ "title": "", "instructions": "", "points": ["", ""], "register": "", "instructions_native": "" }`}function Ck(e,t,n,r,i,a){return`You are an experienced rater of ${n} writing exams. Rate this text by a CEFR ${r} learner whose native language is ${i}, as raters of standardised exams do.

Task: ${e.instructions}
Must include: ${e.points.join(` / `)||`—`}
Register: ${e.register}. Length asked: ${a}.

Score each criterion from 0 to 3 against what ${r} requires (3 = fully meets ${r}, 2 = mostly, 1 = partly, 0 = not at all):
- "task": the points are covered, the register and text type fit, the length is about right.
- "coherence": ideas are clear, ordered and linked with connectors fitting ${r}.
- "accuracy": grammar, vocabulary, spelling and punctuation are correct for ${r}.
- "range": variety and precision of vocabulary and structures expected at ${r}.

Rules:
- "level": the CEFR level the text actually shows (A1–C2).
- "summary": 2–3 sentences in ${i}: what works, what most needs work.
- "corrected": the whole text corrected, changing only what is wrong or clearly unnatural; keep the learner's ideas and style.
- "errors": each correction — "original" (the exact words from the text), "correction", "type" (grammar | vocabulary | spelling | punctuation | register | style), "explanation" (one sentence in ${i}).
- "model": a model answer to the same task in ${n} at ${r}, within the length asked.

Text:
<text>${t}</text>

Return ONLY:
{ "scores": { "task": 0, "coherence": 0, "accuracy": 0, "range": 0 }, "level": "", "summary": "",
  "corrected": "", "errors": [{ "original": "", "correction": "", "type": "", "explanation": "" }], "model": "" }`}var wk=()=>`chk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`;function Tk(e,t=Date.now()){iu({checks:ss([{...e,id:wk(),at:t},...vl()])})}var Ek=e=>ss(vl()).filter(t=>t.lang===e);function eA(e,t){iu({checks:vl().map(n=>{if(n.id!==e)return n;let{note:r,...i}=n;return t.trim()?{...i,note:t.trim()}:i})})}var tA=[{id:`letter`,icon:`✉️`,title:`wr.kindLetter`,desc:`wr.kindLetterDesc`},{id:`opinion`,icon:`💬`,title:`wr.kindOpinion`,desc:`wr.kindOpinionDesc`},{id:`scene`,icon:`🎭`,title:`wr.kindScene`,desc:`wr.kindSceneDesc`}],nA={task:`wr.cTask`,coherence:`wr.cCoherence`,accuracy:`wr.cAccuracy`,range:`wr.cRange`},rA=3e3,X=null,iA=null;function aA(e){return S(e.unit===`chars`?`wr.lengthChars`:`wr.lengthWords`,{min:e.min,max:e.max})}function oA(e){let t=e.getSettings(),n=(e.getContext().chat??[]).map(e=>({name:e.name,mes:df(e.mes??``,t)})).filter(e=>e.mes).slice(-6).map(e=>`${e.name}: ${e.mes}`).join(`
`);return n.length>rA?n.slice(-3e3):n}var sA=e=>e instanceof Error?e.message:String(e),cA=()=>M`
    <div class="pg-quiz-modes">${tA.map(e=>M`
        <button class="pg-quiz-mode-btn" data-kind="${e.id}">
            <span class="pg-qmode-icon">${e.icon}</span>
            <span class="pg-qmode-title">${S(e.title)}</span>
            <span class="pg-qmode-desc">${S(e.desc)}</span>
        </button>`)}
        <button class="pg-quiz-mode-btn pg-quiz-mode-wide" data-kind="archive">
            <span class="pg-qmode-icon">🪄</span>
            <span class="pg-qmode-text">
                <span class="pg-qmode-title">${S(`wr.archive`)}</span>
                <span class="pg-qmode-desc">${S(`wr.archiveDesc`)}</span>
            </span>
            <span class="pg-qmode-count">${S(`wr.archiveCount`,{n:Ek(bf()).length})}</span>
        </button>
    </div>`,lA=()=>M`
    <div class="pg-skeleton-quiz pg-skeleton">
        <div class="pg-skeleton-line pg-skeleton"></div>
        <div class="pg-skeleton-q pg-skeleton"></div>
        <div class="pg-skeleton-opt pg-skeleton"></div>
        <div class="pg-skeleton-opt pg-skeleton"></div>
    </div>`;function uA(e,t){let{task:n}=e;return M`
        <div class="pg-quiz-card pg-write-task">
            <div class="pg-write-meta">${e.level} · ${S(`wr.reg_${n.register}`)} · ${aA(t)}</div>
            ${n.title&&M`<div class="pg-write-title">${n.title}</div>`}
            <div class="pg-write-instr">${n.instructions}</div>
            ${n.points.length>0&&M`<ul class="pg-write-points">${n.points.map(e=>M`<li>${e}</li>`)}</ul>`}
            ${n.native&&M`
                <button class="pg-link-btn" data-write="native">${S(`wr.showNative`)}</button>
                <div class="pg-write-native" hidden>${n.native}</div>`}
        </div>`}var dA=e=>M`<span class="pg-write-dots" aria-label="${e} / 3">${[0,1,2].map(t=>M`<i class="${t<e&&`on`}"></i>`)}</span>`;function fA(e,t,n){let r=bC(e,t,sC(n)),i=r?.filter(e=>e.kind===`same`).reduce((e,t)=>e+t.text.length,0)??0;return!r||i<.3*Math.max(e.length,t.length)?M`${t}`:M`${r.map(e=>e.kind===`same`?M`${e.text}`:e.kind===`del`?M`<del>${e.text}</del>`:M`<ins>${e.text}</ins>`)}`}function pA(e,t,n){return M`
        <div class="pg-quiz-card pg-write-feedback">
            <div class="pg-write-level">
                ${t.level&&M`<b>${S(`wr.levelShown`,{level:t.level})}</b>`}
                <span class="pg-write-muted">${S(`wr.levelTarget`,{level:e.level})} · ${S(`wr.estimate`)}</span>
            </div>
            <div class="pg-write-scores">${mC.map(e=>M`
                <div class="pg-write-score"><span>${S(nA[e])}</span>${dA(t.scores[e])}</div>`)}
            </div>
            ${t.summary&&M`<p class="pg-write-summary">${t.summary}</p>`}
            ${n&&M`<p class="pg-write-muted">${S(`wr.partial`)}</p>`}

            <div class="pg-write-head">${S(`wr.corrected`)}</div>
            <div class="pg-write-diff">${fA(e.rated??e.text,t.corrected,e.lang)}</div>

            ${t.errors.length>0&&M`
                <div class="pg-write-head">${S(`wr.errors`,{n:t.errors.length})}</div>
                <ul class="pg-write-errors">${t.errors.map(e=>M`
                    <li>
                        <div><del>${e.original}</del> → <ins>${e.correction}</ins> <span class="pg-write-type">${S(`wr.type_${e.type}`)}</span></div>
                        ${e.explanation&&M`<div class="pg-write-muted">${e.explanation}</div>`}
                    </li>`)}
                </ul>
                <button class="pg-wb-row-btn" data-write="save-errors">${S(`wr.saveErrors`)}</button>`}

            ${t.model&&M`
                <button class="pg-link-btn" data-write="model">${S(`wr.showModel`)}</button>
                <div class="pg-write-model-wrap" hidden>
                    <div class="pg-write-head">${S(`wr.model`)}</div>
                    <div class="pg-write-model">${t.model}</div>
                </div>`}
        </div>`}function mA(e,t){e.onclick=null,N(e,M`${cA()}<div class="pg-write-area"></div>`),e.querySelector(`.pg-quiz-modes`)?.addEventListener(`click`,n=>{let r=n.target.closest(`[data-kind]`)?.dataset.kind;r===`archive`?(iA?.abort(),bA(e,t)):r&&hA(e,t,r)})}async function hA(e,t,n){let r=t.getLang(),i=t.getSettings().cefr_level,a=uC(i,r),o=n===`scene`?oA(t):``,s=e.querySelector(`.pg-write-area`)??e;if(n===`scene`&&!o){N(s,M`<div class="pg-empty-hint">${S(`wr.noScene`)}</div>`);return}iA?.abort();let c=iA=new AbortController;N(s,lA());try{let{data:s}=await t.ai.json({prompt:Sk(n,r,i,t.getNativeLang(),aA(a),o),signal:c.signal,accept:pC});if(c.signal.aborted)return;X={lang:r,level:i,kind:n,task:s,text:``},gA(e,t)}catch(e){if(c.signal.aborted)return;N(s,M`<div class="pg-error-msg">${S(`wr.taskFail`,{msg:sA(e)})}</div>`)}}function gA(e,t,n=!1){let r=X;if(!r){mA(e,t);return}let i=uC(r.level,r.lang);N(e,M`
        ${uA(r,i)}
        <textarea class="pg-soft-input pg-write-text" spellcheck="false" placeholder="${S(`wr.placeholder`)}"></textarea>
        <div class="pg-write-bar">
            <span class="pg-write-count"></span>
            <span class="pg-wb-count-spacer"></span>
            <button class="pg-wb-row-btn" data-write="new">${S(`wr.newTask`)}</button>
            <button class="pg-btn pg-btn-primary pg-btn-compact" data-write="rate">${S(`wr.rate`)}</button>
        </div>
        <div class="pg-write-result">${r.feedback&&pA(r,r.feedback,n)}</div>`);let a=e.querySelector(`.pg-write-text`),o=e.querySelector(`.pg-write-count`);if(!a||!o)return;let s=()=>{let e=dC(a.value,i.unit);o.textContent=`${e} / ${aA(i)}`,o.classList.toggle(`pg-write-ok`,e>=i.min&&e<=i.max)};a.value=r.text,s(),a.addEventListener(`input`,()=>{r.text=a.value,s()}),e.onclick=n=>{let r=n.target.closest(`[data-write]`)?.dataset.write,i=(t,n)=>{let r=e.querySelector(t);r&&(r.hidden=!r.hidden,n.remove())};r===`new`&&_A(e,t),r===`rate`&&vA(e,t),r===`native`&&i(`.pg-write-native`,n.target),r===`model`&&i(`.pg-write-model-wrap`,n.target),r===`save-errors`&&yA(t,n.target)}}async function _A(e,t){let n=X;(!n?.text.trim()||await b(S(`wr.newTaskConfirm`),{yes:S(`wr.newTask`),no:S(`confirmNo`)}))&&X===n&&e.isConnected&&(iA?.abort(),X=null,mA(e,t))}async function vA(e,t){let n=X;if(!n)return;let r=uC(n.level,n.lang),i=n.text.trim();if(dC(i,r.unit)<Math.min(10,r.min)){y(S(`wr.tooShort`),`warn`,3e3);return}iA?.abort();let a=iA=new AbortController,o=e.querySelector(`.pg-write-result`),s=e.querySelector(`[data-write="rate"]`);o&&N(o,lA()),s&&(s.disabled=!0);try{let{data:o,partial:s}=await t.ai.json({prompt:Ck(n.task,i,n.lang,n.level,t.getNativeLang(),aA(r)),signal:a.signal,accept:_C(i)});if(a.signal.aborted||X!==n)return;n.rated!==i&&t.logStudy?.(),n.feedback=o,n.rated=i,gA(e,t,s),e.querySelector(`.pg-write-feedback`)?.scrollIntoView({behavior:`smooth`,block:`start`})}catch(e){if(a.signal.aborted)return;o&&N(o,M`<div class="pg-error-msg">${S(`wr.rateFail`,{msg:sA(e)})}</div>`)}finally{s&&iA===a&&(s.disabled=!1)}}function yA(e,t){let n=X?.feedback?.errors??[],r=e.wrongAnswers(),i=new Set(r.map(e=>e.question)),a=n.map(e=>({type:e.type===`vocabulary`?`vocab`:`grammar`,question:S(`wr.wrongQuestion`,{text:e.original}),options:[],answer:e.correction,explanation:e.explanation,savedAt:Date.now()})).filter(e=>!i.has(e.question));a.length&&e.saveWrongAnswers([...r,...a]),t.textContent=S(`qz.wrongSaved`),t.disabled=!0}function bA(e,t){let n=t.getLang(),r=Ek(bf()),i=e=>new Date(e).toLocaleDateString(ut(),{month:`short`,day:`numeric`});N(e,M`
        <div class="pg-write-bar">
            <span class="pg-write-title">${S(`wr.archive`)}</span>
            <span class="pg-wb-count-spacer"></span>
            <button class="pg-wb-row-btn" data-write="tasks">${S(`wr.backToTasks`)}</button>
        </div>
        ${r.length?r.map(e=>M`
        <div class="pg-quiz-card pg-check-card" data-id="${e.id}">
            <div class="pg-write-meta">${i(e.at)}</div>
            <div class="pg-check-original">${e.original}</div>
            <div class="pg-write-diff">${fA(e.original,e.grammar,n)}</div>
            ${e.natural&&e.natural!==e.grammar&&M`
                <div class="pg-check-natural"><span class="pg-write-type">${S(`wr.natural`)}</span> ${e.natural}</div>`}
            ${e.explanation&&M`<div class="pg-write-muted pg-check-why">${e.explanation}</div>`}
            ${e.note&&M`<div class="pg-check-note">${e.note}</div>`}
            <div class="pg-check-actions">
                <button class="pg-wb-row-btn" data-write="note">${S(`wr.note`)}</button>
                <button class="pg-wb-row-btn pg-wb-row-btn-danger" data-write="delete">${S(`wb.delete`)}</button>
            </div>
        </div>`):M`<div class="pg-empty-hint">${S(`wr.archiveEmpty`)}</div>`}`),e.onclick=async n=>{let i=n.target.closest(`[data-write]`),a=i?.closest(`[data-id]`)?.dataset.id,o=i?.dataset.write;if(o===`tasks`)mA(e,t);else if(a){if(o===`delete`&&function(e){iu({checks:vl().filter(t=>t.id!==e)})}(a),o===`note`){let e=await bt(S(`wr.note`),{initial:r.find(e=>e.id===a)?.note??``});if(e===null)return;eA(a,e)}bA(e,t)}}}function xA(e,t){X&&!X.text.trim()&&(X.lang!==t.getLang()||X.level!==t.getSettings().cefr_level)&&(X=null),X?gA(e,t):mA(e,t)}function SA(){iA?.abort(),iA=null}function CA(){if(!t5())return null;let e=x(),t=function(e){let t=(e.pron_azure_key??``).trim(),n=(e.pron_azure_region??``).trim().toLowerCase();return e.pron_engine===`azure`&&t&&e8.test(n)?{key:t,region:n}:null}(e);if(t)return{kind:`azure`,cfg:t};let n=h8(e);return n?{kind:`openai`,cfg:n}:null}function wA(e,t,n,r,i,a=T()){_x(),w0();let o=CA(),s=g8(x()),c=o?o5(e,a,o,t,n,r,s&&{cfg:s,studyLang:a,nativeLang:w()},i):Ex(e,a,t,n,r,i);return hx(c),c}var TA=()=>px()||!!CA();(function(e){xx=e})(function(e,t,n=Date.now()){t.length&&b9(e,[...new Set(t)],e=>({...e,w:(e.w??0)+1,at:n,box:0,due:n}),n)});function EA(e){let t=B(),n=cS(t,e);return n.length&&V(t),n.length}var ej=e=>{e&&y(S(`qz.relearned`,{n:e}),`info`,4e3)},tj=()=>H(x().quiz_chat_only?`chat`:`all`).filter(e=>io(e,bf())),nj={ai:_e,getContext:v,getSettings:x,getLang:T,getNativeLang:w,askConfirm:b,wrongAnswers:_l,saveWrongAnswers:e=>iu({wrongAnswers:os(e)}),getAllConjCache:e=>Cr(e),logStudy:()=>m9(),material:{words:()=>iS(tj()),grammar:()=>aS(tj()),verbs:()=>oS(tj()),relearn:e=>ej(EA(e))}},rj=[{id:`quick`,icon:`⚡`,title:`qz.modeQuick`,desc:`qz.modeQuickDesc`,run:e=>dk(e,nj,3,5)},{id:`full`,icon:`📝`,title:`qz.modeFull`,desc:`qz.modeFullDesc`,run:e=>dk(e,nj,6,20)},{id:`cloze`,icon:`✏️`,title:`qz.modeCloze`,desc:`qz.modeClozeDesc`,run:e=>function(e,t){let n=t.getSettings().cefr_level,r=t.material?.words()??[],i=r.length>=5;return uk(e,t,{prompt:mO(t.getLang(),n,t.getNativeLang(),i?r:[]),header:i?void 0:EO(n)})}(e,nj)},{id:`typed`,icon:`⌨️`,title:`qz.modeTyped`,desc:`qz.modeTypedDesc`,run:e=>bk(e,nj)},{id:`exam`,icon:`🎓`,title:`qz.modeExam`,desc:`qz.modeExamDesc`,run:e=>function(e,t){let{cefr_level:n}=t.getSettings();return uk(e,t,{prompt:function(e,t,n){return`You are an expert ${e} language examiner. Create a half-length mock reading exam for a CEFR ${t} learner whose native language is ${n}.

The exam must contain exactly 25 questions in two sections:

SECTION A — Vocabulary & Grammar (10 questions, type: "grammar" or "vocab")
  - Sentence-completion and error-correction items at CEFR ${t} difficulty.
  - Each item is a standalone sentence. Set "passage" to null for all Section A items.

SECTION B — Reading Comprehension (15 questions, type: "reading")
  - Write ONE original ${e} reading passage of 180-220 words at CEFR ${t} level.
  - Set "passage" to this text on EVERY Section B question (same string, repeated).
  - Questions test: main idea, specific detail, vocabulary in context, inference, author attitude.

All questions must be original — do NOT copy from real exams.
Pitch difficulty precisely at CEFR ${t}: not easier, not harder.

Rules:
- question: write in ${n} but keep ${e} quotes/terms as-is.
- options: four choices. Section B options may be full sentences in ${n}.
- answer: must match one option exactly.
- explanation: ${n}, 2 sentences explaining why the answer is correct.

Return ONLY valid JSON:
{
  "questions": [
    {
      "type": "grammar|vocab|reading",
      "passage": null,
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "answer": "correct option text",
      "explanation": "..."
    }
  ]
}

For Section B questions set "passage" to the reading text. For Section A set "passage" to null.`}(t.getLang(),n,t.getNativeLang()),skeleton:6,header:M`
            <div class="pg-exam-header">
                <span class="pg-exam-title">${S(`qz.examTitle`)}</span>
                <span class="pg-exam-level">${n}</span>
            </div>`})}(e,nj)},{id:`conj`,icon:`🔀`,title:`qz.modeConj`,desc:`qz.modeConjDesc`,run:e=>fk(e,nj)},{id:`targeted`,icon:`🎯`,title:`qz.modeTargeted`,desc:`qz.modeTargetedDesc`,run:e=>pk(e,nj),wide:!0}],ij=[{id:`flash`,icon:`🃏`,key:`pnl.learn.flash`,render:(e,t)=>hw(e,{ai:_e,getLang:T,getNativeLang:w,getSettings:x,speak:C0,hasSpeechRecog:TA,runPronunCheck:(e,t,n,r)=>wA(e,t,n,void 0,void 0,r),setActiveRecog:hx,getActiveRecog:gx},t.review)},{id:`quiz`,icon:`🎯`,key:`pnl.learn.quiz`,render:function(e){N(e,M`
        <div class="pg-quiz-modes">${rj.map(e=>e.wide?M`
            <button class="pg-quiz-mode-btn pg-quiz-mode-wide" data-quiz="${e.id}">
                <span class="pg-qmode-icon">${e.icon}</span>
                <span class="pg-qmode-text">
                    <span class="pg-qmode-title">${S(e.title)}</span>
                    <span class="pg-qmode-desc">${S(e.desc)}</span>
                </span>
                <span class="pg-qmode-count">${S(`qz.wrongCount`,{n:_l().length})}</span>
            </button>`:M`
            <button class="pg-quiz-mode-btn" data-quiz="${e.id}">
                <span class="pg-qmode-icon">${e.icon}</span>
                <span class="pg-qmode-title">${S(e.title)}</span>
                <span class="pg-qmode-desc">${S(e.desc)}</span>
            </button>`)}
        </div>
        <div id="pg-quiz-container" class="pg-quiz-container"></div>`);let t=e.querySelector(`.pg-quiz-container`);e.querySelector(`.pg-quiz-modes`)?.addEventListener(`click`,e=>{let n=e.target.closest(`[data-quiz]`)?.dataset.quiz,r=rj.find(e=>e.id===n);r&&t&&r.run(t)})}},{id:`write`,icon:`✍️`,key:`pnl.learn.write`,render:e=>xA(e,nj)},{id:`match`,icon:`🎮`,key:`pnl.learn.match`,render:e=>fO(e,{relearn:EA,sayRelearned:ej})},{id:`speak`,icon:`🎤`,key:`pnl.learn.speak`,render:(e,t)=>aO(e,{speak:C0,modelSound:x0,getLang:T,hasSpeechRecognition:TA,runPronunciationCheck:wA,logStudy:()=>m9(),logPractice:()=>h9(),hasBrowserRecognition:px,listenForWords:(e,t,n)=>{_x(),w0();let r=e5(e,t,n);return hx(r),r}},t.weak?`weak`:void 0)}],aj=class{actions;el=document.createElement(`div`);detail=document.createElement(`div`);mode=document.createElement(`div`);bar=document.createElement(`div`);current;unsubscribe;constructor(e,t){this.actions=t,this.el.className=`pg-box-pane pg-learn-tab`,this.detail.className=`pg-learn-detail-area`,this.mode.className=`pg-learn-mode-area`,this.bar.className=`pg-learn-bar`,this.mode.hidden=!0,N(this.bar,M`${ij.map(e=>M`
            <button class="pg-learn-mode-btn" data-mode="${e.id}" title="${S(e.key)}" aria-label="${S(e.key)}">${e.icon}</button>`)}`),this.bar.addEventListener(`click`,e=>{let t=e.target.closest(`[data-mode]`)?.dataset.mode;t&&this.enter(t)}),this.current=e,e?C5(this.detail,e,t):this.showRecord(),this.unsubscribe=Sl(()=>this.refresh()),this.el.append(this.detail,this.mode,this.bar)}refresh(){!this.current&&this.mode.hidden&&this.showRecord()}dispose(){this.unsubscribe()}showDetail(e){this.current=e,_x(),C5(this.detail,e,this.actions),this.exit()}replaceDetail(e,t){this.current===e&&(this.current=t,C5(this.detail,t,this.actions))}showRecord(){oC(this.detail,{review:()=>this.enter(`flash`,{review:!0}),reviewOthers:()=>this.enter(`flash`,{review:`others`}),weakSounds:()=>this.enter(`speak`,{weak:!0})})}enter(e,t={}){let n=ij.find(t=>t.id===e);if(!n)return;let r=Object.assign(document.createElement(`button`),{className:`pg-learn-back-btn pg-btn pg-btn-secondary`,textContent:S(`pnl.learn.back`),onclick:()=>this.exit()}),i=Object.assign(document.createElement(`div`),{className:`pg-learn-mode-inner`});_x(),SA(),this.mode.replaceChildren(r,i),this.setActive(e),n.render(i,t)}exit(){this.mode.hidden||(_x(),SA(),this.mode.replaceChildren(),this.setActive(null),this.current||this.showRecord())}setActive(e){this.detail.hidden=e!==null,this.mode.hidden=e===null,this.bar.querySelectorAll(`[data-mode]`).forEach(t=>t.classList.toggle(`active`,t.dataset.mode===e))}},oj=`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
    --ink:        #1a1a2e;
    --hairline:   #e8e8f0;
    --level:      #888;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

@page {
    size: A5 landscape;
    margin: 0;
}

body {
    font-family: 'Inter', 'Noto Sans', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', sans-serif;
    background: #f0f0f0;
    color: var(--ink);
}

.pg-card {
    width: 100vw;
    height: 100vh;
    page-break-after: always;
    display: flex;
    flex-direction: column;
    padding: 32px 40px 24px;
    position: relative;
    overflow: hidden;
}

.pg-front {
    background: #ffffff;
    border-bottom: 6px solid var(--hairline);
}

.pg-back {
    background: #fafafa;
    border-bottom: 6px solid var(--hairline);
}

.pg-card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 0;
}

.pg-level-badge {
    font-size: 11px;
    font-weight: 700;
    color: #fff;
    padding: 3px 10px;
    border-radius: 100px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    background: var(--level);
}

.pg-level-badge[data-level="A1"], .pg-level-badge[data-level="A2"] { --level: #4caf7d; }
.pg-level-badge[data-level="B1"], .pg-level-badge[data-level="B2"] { --level: #2196f3; }
.pg-level-badge[data-level="C1"], .pg-level-badge[data-level="C2"] { --level: #9c27b0; }
.pg-level-badge[data-level="grammar"]  { --level: #ff9800; }
.pg-level-badge[data-level="sentence"] { --level: #607d8b; }
.pg-level-badge[data-level="idiom"]    { --level: #e91e63; }

.pg-pos-badge {
    font-size: 11px;
    font-weight: 600;
    color: #666;
    background: #f0f0f4;
    padding: 3px 10px;
    border-radius: 100px;
    letter-spacing: 0.03em;
}

.pg-card-num {
    margin-left: auto;
    font-size: 11px;
    font-weight: 500;
    color: #bbb;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.04em;
}

.pg-word-sm {
    font-size: 13px;
    font-weight: 600;
    color: #555;
    margin-left: auto;
    font-style: italic;
}

.pg-card-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12px;
}

.pg-word {
    font-size: 52px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--ink);
    line-height: 1.1;
}

.pg-word rt {
    font-size: 0.38em;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--ink);
    opacity: 0.75;
}

.pg-ipa {
    font-size: 20px;
    color: #7a7a9a;
    font-style: italic;
    letter-spacing: 0.02em;
}

.pg-orig-form {
    font-size: 16px;
    color: #aaa;
    font-style: italic;
}

.pg-meaning {
    font-size: 32px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.25;
}

.pg-context-meaning {
    font-size: 16px;
    color: #888;
    font-style: italic;
    padding-left: 2px;
}

.pg-collocs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 4px;
}

.pg-colloc-chip {
    font-size: 12px;
    background: #eef0ff;
    color: #4455aa;
    padding: 3px 10px;
    border-radius: 100px;
    font-weight: 500;
}

.pg-example {
    font-size: 14px;
    color: #444;
    font-style: italic;
    border-left: 3px solid #dde;
    padding-left: 12px;
    line-height: 1.6;
}

.pg-example-trans {
    font-size: 12px;
    color: #888;
    margin-top: 4px;
    font-style: normal;
}

.pg-card-footer {
    text-align: center;
}

.pg-hint {
    font-size: 11px;
    color: #ccc;
    letter-spacing: 0.05em;
}

.pg-section-title {
    width: 100vw;
    height: 100vh;
    page-break-after: always;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--ink);
    color: #fff;
}
.pg-conj-section-title h2 {
    font-size: 48px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin-bottom: 12px;
}
.pg-conj-section-title p {
    font-size: 18px;
    color: rgba(255,255,255,0.55);
}

.pg-conj-page {
    width: 100vw;
    min-height: 100vh;
    page-break-after: always;
    padding: 32px 40px;
    background: #fff;
}

.pg-conj-header {
    display: flex;
    align-items: baseline;
    gap: 16px;
    margin-bottom: 24px;
    border-bottom: 2px solid var(--ink);
    padding-bottom: 12px;
}

.pg-conj-verb {
    font-size: 36px;
    font-weight: 700;
    color: var(--ink);
}

.pg-conj-trans {
    font-size: 18px;
    color: #888;
    font-style: italic;
}

.pg-conj-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
}

.pg-conj-tense {
    break-inside: avoid;
}

.pg-tense-name {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink);
    margin-bottom: 8px;
    display: flex;
    flex-direction: column;
    gap: 1px;
}

.pg-tense-native {
    font-size: 11px;
    color: #999;
    font-weight: 400;
    text-transform: none;
    letter-spacing: 0;
}

.pg-conj-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
}

.pg-conj-table tr {
    border-bottom: 1px solid #f0f0f0;
}

.pg-person {
    color: #999;
    padding: 4px 8px 4px 0;
    font-size: 12px;
    white-space: nowrap;
}

.pg-form {
    font-weight: 600;
    color: var(--ink);
    padding: 4px 0;
}

@media screen {
    body { padding: 20px; }
    .pg-card {
        width: 148mm;
        height: 105mm;
        border-radius: 12px;
        box-shadow: 0 4px 24px rgba(0,0,0,0.12);
        margin: 12px auto;
        page-break-after: unset;
    }
    .pg-conj-page {
        width: 148mm;
        border-radius: 12px;
        box-shadow: 0 4px 24px rgba(0,0,0,0.10);
        margin: 12px auto;
        page-break-after: unset;
        min-height: unset;
    }
    .pg-section-title {
        width: 148mm;
        height: 60px;
        border-radius: 12px;
        margin: 12px auto;
        page-break-after: unset;
    }
}
`,sj,cj=4,lj=e=>(e??``).normalize(`NFKC`).toLowerCase().trim();function uj(e,t){let n=new Map;for(let t of e)for(let e of new Set([lj(t.word),lj(t.base_form)]))e&&n.set(e,[...n.get(e)??[],t]);return t.filter(e=>n.get(lj(e.word))?.some(t=>io(t,l(e.lang))))}function dj(e,t){let n=e.level??``;return M`
    <div class="pg-card-header">
        <span class="pg-level-badge" data-level="${n}">${n||`?`}</span>
        ${e.pos&&M`<span class="pg-pos-badge">${e.pos}</span>`}
        ${t}
    </div>`}function fj(e,t,n){let r=e.original_form&&e.original_form!==e.word;return M`
<section class="pg-card pg-front">
    ${dj(e,M`<span class="pg-card-num">${t+1} / ${n}</span>`)}
    <div class="pg-card-body">
        <div class="pg-word">${hv(e.word,mv(e))}</div>
        ${e.ipa&&!mv(e)&&M`<div class="pg-ipa">${e.ipa}</div>`}
        ${r&&M`<div class="pg-orig-form">${e.original_form}</div>`}
    </div>
    <div class="pg-card-footer">
        <span class="pg-hint">${S(`pdf.flip`)}</span>
    </div>
</section>`}function pj(e){let t=(e.collocations??[]).slice(0,cj),n=e.context_meaning&&e.context_meaning!==e.meaning;return M`
<section class="pg-card pg-back">
    ${dj(e,M`<div class="pg-word-sm">${e.word}</div>`)}
    <div class="pg-card-body">
        <div class="pg-meaning">${e.meaning}</div>
        ${n&&M`<div class="pg-context-meaning">${e.context_meaning}</div>`}
        ${t.length>0&&M`
        <div class="pg-collocs">${t.map(e=>M`<span class="pg-colloc-chip">${e}</span>`)}</div>`}
        ${e.example&&M`
        <div class="pg-example">"${e.example}"${e.example_translation&&M`<div class="pg-example-trans">${e.example_translation}</div>`}</div>`}
    </div>
</section>`}function mj(e){return M`
        <div class="pg-conj-tense">
            <div class="pg-tense-name">${e.name}<span class="pg-tense-native">${e.name_native}</span></div>
            <table class="pg-conj-table">${(e.rows??[]).map(e=>M`
                <tr><td class="pg-person">${e.person}</td><td class="pg-form">${e.form}</td></tr>`)}
            </table>
        </div>`}function hj({word:e,data:t}){return M`
<section class="pg-conj-page">
    <div class="pg-conj-header">
        <span class="pg-conj-verb">${e}</span>
        ${t.translation&&M`<span class="pg-conj-trans">${t.translation}</span>`}
    </div>
    <div class="pg-conj-grid">${(t.tenses??[]).map(mj)}</div>
</section>`}function gj(e,t=[]){let n=e.length;return M(sj||=function(e,t){return t||=e.slice(0),Object.freeze(Object.defineProperties(e,{raw:{value:Object.freeze(t)}}))}([`<!DOCTYPE html>
<html lang="`,`">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>`,`</title>
    <style>`,`</style>
</head>
<body>
`,`
`,`
<script>
    window.addEventListener('load', () => setTimeout(() => window.print(), 400));
<\/script>
</body>
</html>`]),ut(),S(`pdf.title`,{n}),dr(oj),e.map((e,t)=>[fj(e,t,n),pj(e)]),t.length?M`
<section class="pg-section-title pg-conj-section-title">
    <h2>${S(`pdf.conj`)}</h2>
    <p>${S(`pdf.verbs`,{n:t.length})}</p>
</section>
${t.map(hj)}`:dr(``)).value}var _j=6e4;function vj(e,t=[]){if(!e.length){y(S(`wb.noExport`),`warn`);return}let n=new Blob([gj(e,t)],{type:`text/html;charset=utf-8`}),r=URL.createObjectURL(n);window.open(r,`_blank`,`width=900,height=700`)?setTimeout(()=>URL.revokeObjectURL(r),_j):(URL.revokeObjectURL(r),y(S(`wb.pdfPopupBlocked`),`err`,4e3))}var yj=4096,bj=4061,xj=1002,Sj=489,Cj=13,wj=5,Tj=10,Ej=2,eM=new TextEncoder;function tM(e){if(!Number.isSafeInteger(e)||e<0)throw RangeError(`varint: ${e}`);let t=[e%128];for(let n=Math.floor(e/128);n>0;n=Math.floor(n/128))t.unshift(n%128|128);if(t.length>8)throw RangeError(`varint: ${e}`);return t}function nM(e){if(e===null)return[0,new Uint8Array];if(typeof e==`string`){let t=eM.encode(e);return[t.length*2+13,t]}if(!Number.isInteger(e)){let t=new Uint8Array(8);return new DataView(t.buffer).setFloat64(0,e),[7,t]}if(e===0)return[8,new Uint8Array];if(e===1)return[9,new Uint8Array];for(let[t,n]of[[1,1],[2,2],[3,3],[4,4],[5,6],[6,8]]){let r=BigInt(n*8),i=BigInt(e);if(i>=-(1n<<r-1n)&&i<1n<<r-1n){let e=BigInt.asUintN(n*8,i),r=new Uint8Array(n);for(let t=n-1;t>=0;t--)r[t]=Number(e&255n),e>>=8n;return[t,r]}}throw RangeError(`integer out of range: ${e}`)}function rM(e){let t=e.map(nM),n=t.flatMap(([e])=>tM(e)),r=n.length+1;for(;tM(r).length+n.length!==r;)r=tM(r).length+n.length;let i=[Uint8Array.from([...tM(r),...n]),...t.map(([,e])=>e)],a=new Uint8Array(i.reduce((e,t)=>e+t.length,0)),o=0;for(let e of i)a.set(e,o),o+=e.length;return a}function iM(e,t){let n=e=>e===null?0:typeof e==`number`?1:2;if(n(e)!==n(t))return n(e)-n(t);if(typeof e==`number`&&typeof t==`number`)return e-t;if(typeof e==`string`&&typeof t==`string`){let n=eM.encode(e),r=eM.encode(t);for(let e=0;e<Math.min(n.length,r.length);e++)if(n[e]!==r[e])return n[e]-r[e];return n.length-r.length}return 0}var aM=class{pages=[];next=2;alloc(){return this.next++}set(e,t){this.pages[e-1]=t}get count(){return this.next-1}file(){let e=new Uint8Array(this.count*yj);return this.pages.forEach((t,n)=>{t&&e.set(t,n*yj)}),e}};function oM(e,t,n){let r=e.length;if(r<=t)return e;let i=Sj+(r-Sj)%4092,a=i<=t?i:Sj,o=4092,s=[];for(let e=a;e<r;e+=o)s.push(n.alloc());s.forEach((t,r)=>{let i=new Uint8Array(yj);new DataView(i.buffer).setUint32(0,s[r+1]??0),i.set(e.subarray(a+r*o,a+(r+1)*o),4),n.set(t,i)});let c=new Uint8Array(a+4);return c.set(e.subarray(0,a)),new DataView(c.buffer).setUint32(a,s[0]),c}var sM=(...e)=>{let t=new Uint8Array(e.reduce((e,t)=>e+t.length,0)),n=0;for(let r of e)t.set(r,n),n+=r.length;return t};function cM(e,t,n,r){let i=new Uint8Array(yj),a=new DataView(i.buffer),o=r?100:0,s=n===null?8:12,c=yj;return t.forEach((e,t)=>{c-=e.length,i.set(e,c),a.setUint16(o+s+t*2,c)}),i[o]=e,a.setUint16(o+3,t.length),a.setUint16(o+5,c),n!==null&&a.setUint32(o+8,n),i}var lM=(e,t)=>yj-(t?100:0)-(e?12:8),uM=(e,t,n)=>e.reduce((e,t)=>e+t.length+2,0)<=lM(t,n);function dM(e,t){let n=[],r=[];for(let i of e)r.length&&!t([...r,i])&&(n.push(r),r=[]),r.push(i);n.push(r);let i=n[n.length-1],a=n[n.length-2];return i.length===1&&a?.length>2&&t([a[a.length-1],...i])&&i.unshift(a.pop()),n.length===1&&r.length>1?[r.slice(0,r.length>>1),r.slice(r.length>>1)]:n}function fM(e,t,n){let r=[...e].sort((e,t)=>e.rowid-t.rowid),i=n===1,a=r.map(e=>({cell:sM(tM(e.payload.length),tM(e.rowid),oM(e.payload,bj,t)),key:e.rowid}));if(uM(a.map(e=>e.cell),!1,i)){let e=n??t.alloc();return t.set(e,cM(Cj,a.map(e=>e.cell),null,i)),e}let o=dM(a,e=>uM(e.map(e=>e.cell),!1,!1)).map(e=>{let n=t.alloc();return t.set(n,cM(Cj,e.map(e=>e.cell),null,!1)),{no:n,maxKey:e[e.length-1].key}});for(;;){let e=e=>{let t=sM([0,0,0,0],tM(e.maxKey));return new DataView(t.buffer).setUint32(0,e.no),t},r=t=>t.slice(0,-1).map(e);if(uM(r(o),!0,i)&&o.length>1){let e=n??t.alloc();return t.set(e,cM(wj,r(o),o[o.length-1].no,i)),e}o=dM(o,e=>uM(r(e),!0,!1)).map(e=>{let n=t.alloc();return t.set(n,cM(wj,r(e),e[e.length-1].no,!1)),{no:n,maxKey:e[e.length-1].maxKey}})}}function pM(e,t){let n=[...e].sort((e,t)=>{for(let n=0;n<e.length;n++){let r=iM(e[n],t[n]);if(r)return r}return 0}).map(e=>{let n=rM(e);return sM(tM(n.length),oM(n,xj,t))}),r=null;for(;;){let e=r!==null,i=(e,t)=>{let n=sM([0,0,0,0],e);return new DataView(n.buffer).setUint32(0,t),n},a=[],o=[],s=[],c=0;for(let t=0;t<n.length;t++){let l=e?i(n[t],r[t]):n[t];if(s.length&&!uM([...s,l],e,!1)){if(t===n.length-1)o.push(n[t-1]),s.pop(),a.push({cells:s,first:c}),s=[],c=t;else{a.push({cells:s,first:c}),o.push(n[t]),s=[],c=t+1;continue}}s.push(l)}a.push({cells:s,first:c});let l=e?Ej:Tj,u=t=>e?r[t.first+t.cells.length]:null;if(a.length===1){let e=t.alloc();return t.set(e,cM(l,a[0].cells,u(a[0]),!1)),e}let d=a.map(e=>{let n=t.alloc();return t.set(n,cM(l,e.cells,u(e),!1)),n});n=o,r=d}}function mM(e){let t=new aM,n=[];for(let r of e){let e=fM(r.rows.map(e=>({rowid:e.rowid,payload:rM(e.values)})),t);n.push({rowid:n.length+1,payload:rM([`table`,r.name,r.name,e,r.sql])});for(let e of r.indexes??[]){let i=pM(r.rows.map(t=>[...e.columns.map(e=>t.values[e]),t.rowid]),t);n.push({rowid:n.length+1,payload:rM([`index`,e.name,r.name,i,e.sql])})}}fM(n,t,1);let r=t.file(),i=new DataView(r.buffer);return r.set(eM.encode(`SQLite format 3\0`),0),i.setUint16(16,yj),r[18]=1,r[19]=1,r[20]=0,r[21]=64,r[22]=32,r[23]=32,i.setUint32(24,1),i.setUint32(28,t.count),i.setUint32(40,1),i.setUint32(44,4),i.setUint32(56,1),i.setUint32(92,1),i.setUint32(96,3045001),r}function hM(e){let t=new TextEncoder().encode(e),n=(t.length+8>>6)+1<<6,r=new Uint8Array(n);r.set(t),r[t.length]=128;let i=new DataView(r.buffer);i.setUint32(n-8,Math.floor(t.length/536870912)),i.setUint32(n-4,t.length*8>>>0);let a=0x67452301,o=0xefcdab89,s=0x98badcfe,c=271733878,l=0xc3d2e1f0,u=new Uint32Array(80),d=(e,t)=>e<<t|e>>>32-t;for(let e=0;e<n;e+=64){for(let t=0;t<16;t++)u[t]=i.getUint32(e+t*4);for(let e=16;e<80;e++)u[e]=d(u[e-3]^u[e-8]^u[e-14]^u[e-16],1);let t=a,n=o,r=s,f=c,p=l;for(let e=0;e<80;e++){let[i,a]=e<20?[n&r|~n&f,0x5a827999]:e<40?[n^r^f,0x6ed9eba1]:e<60?[n&r|n&f|r&f,0x8f1bbcdc]:[n^r^f,0xca62c1d6],o=d(t,5)+i+p+a+u[e]>>>0;p=f,f=r,r=d(n,30)>>>0,n=t,t=o}a=a+t>>>0,o=o+n>>>0,s=s+r>>>0,c=c+f>>>0,l=l+p>>>0}return[a,o,s,c,l].map(e=>e.toString(16).padStart(8,`0`)).join(``)}var gM=0x196c1507e7b,_M=`<div class="pg-word">{{Word}}</div>
{{#Pronunciation}}<div class="pg-pron">{{Pronunciation}}</div>{{/Pronunciation}}
{{Audio}}`,vM=`{{FrontSide}}
<hr id="answer">
<div class="pg-meaning">{{Meaning}}</div>
{{#Context}}<div class="pg-sub">{{Context}}</div>{{/Context}}
{{#BaseForm}}<div class="pg-sub">{{BaseForm}}</div>{{/BaseForm}}
{{#PartOfSpeech}}<div class="pg-pos">{{PartOfSpeech}}</div>{{/PartOfSpeech}}
{{#Image}}<div class="pg-img">{{Image}}</div>{{/Image}}
{{#Example}}<div class="pg-example">{{Example}}</div>{{/Example}}
{{#ExampleTranslation}}<div class="pg-sub">{{ExampleTranslation}}</div>{{/ExampleTranslation}}
{{#Notes}}<div class="pg-notes">{{Notes}}</div>{{/Notes}}`,yM=`.card { font-family: sans-serif; font-size: 20px; text-align: center; }
.pg-word { font-size: 1.8em; font-weight: 600; }
.pg-pron, .pg-sub, .pg-pos { opacity: 0.6; font-size: 0.85em; }
.pg-pos { font-style: italic; }
.pg-meaning { font-size: 1.2em; margin-bottom: 0.3em; }
.pg-example { margin-top: 0.8em; }
.pg-notes { margin-top: 0.8em; font-size: 0.85em; opacity: 0.8; }
.pg-img img { max-width: 100%; max-height: 260px; margin-top: 0.6em; }`,bM=`\\documentclass[12pt]{article}
\\special{papersize=3in,5in}
\\usepackage[utf8]{inputenc}
\\usepackage{amssymb,amsmath}
\\pagestyle{empty}
\\setlength{\\parindent}{0in}
\\begin{document}
`,xM={col:`CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null)`,notes:`CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null)`,cards:`CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null)`,revlog:`CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor integer not null, time integer not null, type integer not null)`,graves:`CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null)`},SM={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},CM=e=>(e??``).replace(/[&<>"']/g,e=>SM[e]).replace(/\r?\n/g,`<br>`).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,``),wM=e=>e.trim().replace(/\s+/g,`_`);function TM(e,t){let n=[`Polyglot`,`Polyglot::Level::${wM(e.level||`grammar`)}`];for(let t of e.langs??[])n.push(`Polyglot::Lang::${wM(t)}`);for(let r of e.setIds??[]){let e=t.get(r);e&&n.push(`Polyglot::Set::${wM(e)}`)}return W(e)&&n.push(`Polyglot::${{new:`New`,learning:`Learning`,known:`Known`}[e1(e)]}`),t1(e)&&n.push(`Polyglot::Missed`),[...new Set(n)]}function EM(e,t){return[CM(e.word),CM(e.reading||e.ipa),CM(e.meaning),e.context_meaning&&e.context_meaning!==e.meaning?CM(e.context_meaning):``,e.base_form&&e.base_form!==e.word?CM(e.base_form):``,CM(e.pos_info),function(e){let t=nw(e);return t?t.parts.map(CM).join(`<b>${CM(t.answer)}</b>`):CM(e.example)}(e)+(e.example_audio&&t.has(e.example_audio)?` [sound:${e.example_audio}]`:``),CM(e.example_translation),CM(e.notes),e.audio&&t.has(e.audio)?`[sound:${e.audio}]`:``,e.image&&t.has(e.image)?`<img src="${CM(e.image)}">`:``]}var eN=e=>`pg${hM(`${(e.langs??[]).join(`,`)}${e.word}`).slice(0,14)}`,tN=e=>parseInt(hM(e).slice(0,8),16),nN=e=>17471e8+parseInt(hM(e).slice(0,7),16)%1e8;function rN({entries:e,sets:t,deckName:n,media:r,now:i=Date.now()}){let a=Math.floor(i/1e3),o=nN(n),s=new Map(t.map(e=>[e.id,e.name])),c=new Set(r.keys()),l={id:gM,name:S3,type:0,mod:a,usn:-1,sortf:0,did:o,tmpls:[{name:`Card 1`,ord:0,qfmt:_M,afmt:vM,did:null,bqfmt:``,bafmt:``}],flds:C3.map((e,t)=>({name:e,ord:t,sticky:!1,rtl:!1,font:`Arial`,size:20,media:[]})),css:yM,latexPre:bM,latexPost:`\\end{document}`,latexsvg:!1,req:[[0,`any`,[0]]],tags:[],vers:[]},u=(e,t)=>({id:e,name:t,desc:``,mod:a,usn:-1,collapsed:!1,browserCollapsed:!1,dyn:0,conf:1,extendNew:0,extendRev:50,newToday:[0,0],revToday:[0,0],lrnToday:[0,0],timeToday:[0,0]}),d={id:1,name:`Default`,mod:0,usn:0,maxTaken:60,autoplay:!0,timer:0,replayq:!0,dyn:!1,new:{bury:!1,delays:[1,10],initialFactor:2500,ints:[1,4,0],order:1,perDay:20},rev:{bury:!1,ease4:1.3,ivlFct:1,maxIvl:36500,perDay:200,hardFactor:1.2},lapse:{delays:[10],leechAction:1,leechFails:8,minInt:1,mult:0}},f={activeDecks:[1],curDeck:1,newSpread:0,collapseTime:1200,timeLim:0,estTimes:!0,dueCounts:!0,curModel:String(gM),nextPos:e.length+1,sortType:`noteFld`,sortBackwards:!1,addToCur:!0},p=e.map((t,n)=>{let r=i-e.length+n,o=EM(t,c),l=TM(t,s);return{rowid:r,values:[null,eN(t),gM,a,-1,` ${l.join(` `)} `,o.join(``),t.word,tN(t.word),0,``]}}),m=p.map((e,t)=>({rowid:e.rowid,values:[null,e.rowid,o,0,a,-1,0,0,t+1,0,0,0,0,0,0,0,0,``]}));return[{name:`col`,sql:xM.col,rows:[{rowid:1,values:[null,Math.floor(a/86400)*86400,i,i,11,0,0,0,JSON.stringify(f),JSON.stringify({[gM]:l}),JSON.stringify({1:u(1,`Default`),[o]:u(o,n)}),JSON.stringify({1:d}),`{}`]}]},{name:`notes`,sql:xM.notes,rows:p,indexes:[{name:`ix_notes_usn`,sql:`CREATE INDEX ix_notes_usn on notes (usn)`,columns:[4]},{name:`ix_notes_csum`,sql:`CREATE INDEX ix_notes_csum on notes (csum)`,columns:[8]}]},{name:`cards`,sql:xM.cards,rows:m,indexes:[{name:`ix_cards_usn`,sql:`CREATE INDEX ix_cards_usn on cards (usn)`,columns:[5]},{name:`ix_cards_nid`,sql:`CREATE INDEX ix_cards_nid on cards (nid)`,columns:[1]},{name:`ix_cards_sched`,sql:`CREATE INDEX ix_cards_sched on cards (did, queue, due)`,columns:[2,7,8]}]},{name:`revlog`,sql:xM.revlog,rows:[],indexes:[{name:`ix_revlog_usn`,sql:`CREATE INDEX ix_revlog_usn on revlog (usn)`,columns:[2]},{name:`ix_revlog_cid`,sql:`CREATE INDEX ix_revlog_cid on revlog (cid)`,columns:[1]}]},{name:`graves`,sql:xM.graves,rows:[]}]}function iN(e){let t=[...e.media.keys()];return g2([{name:`collection.anki2`,data:mM(rN(e))},{name:`media`,data:new TextEncoder().encode(JSON.stringify(Object.fromEntries(t.map((e,t)=>[String(t),e]))))},...t.map((t,n)=>({name:String(n),data:e.media.get(t)}))])}var aN=4;async function oN(e,t,n,r){let i=R()===`file`?[...ci(e)]:[],a=new Map,o=0;r?.(0,i.length),await di(i,aN,async e=>{let t=await lt(e);t&&a.set(e,t),r?.(++o,i.length)});let s=n.trim()||`Words`;return nd(iN({entries:e,sets:t,deckName:`Polyglot::${s}`,media:a}),`Polyglot_${s.replace(/[^\p{L}\p{N}_-]+/gu,`_`)}_${new Date().toISOString().slice(0,10)}.apkg`),{words:e.length,media:a.size,missing:i.length-a.size}}function sN(e){let t=e.get(),n=v().chat?.length,r=t&&typeof n==`number`&&f(t,ar(),n);r&&e.set(r)}var cN=[`grammar`,`natural`,`explanation`];function lN(e,t,n,r){return`You are a ${t} language tutor for CEFR ${n} learners.
The user wants to express something in ${t}.

Instructions:
- Detect the language of the input text.
- If the input IS already in ${t}:
  - "grammar": fix ONLY grammar and spelling mistakes. Do not change the wording, word choice or style; leave what is correct exactly as it is.
  - "natural": the same message as people who speak ${t} from birth would put it, at CEFR ${n} level.
- If the input is in ANY OTHER language:
  - "grammar": a faithful translation into ${t} that keeps the original wording where it can.
  - "natural": a natural ${t} way to say it at CEFR ${n} level.
- Both must always be in ${t}. When the text needs no change, both equal the input.

Return ONLY valid JSON (no markdown, no extra text):
{ "grammar": "...", "natural": "...", "explanation": "..." }

- "explanation": brief explanation in ${r} — if translated, say which language was detected; list the grammar fixes, then what makes the natural version more natural; if nothing changed, say "no change"

Text:
<text>${e}</text>`}function uN(e,t,n,r,i=[],a=[]){let o=Tt(t),s=Et(t,`the BASE FORM`);return`You are a meticulous language tutor. Analyze the following ${t} text for a CEFR ${n} learner.
IMPORTANT: Analyze the ENTIRE text. Identify AT LEAST 30 items if the text is long enough.
Study only the story: narration and dialogue. Skip status windows, stat blocks, trackers, UI panels,
time/location headers and other metadata, however they are formatted.

Task 1: Words/verbs/adjectives/phrases harder than or equal to ${n}.
- "word": exact word/phrase as it appears in text
- "base_form": ${o}
- "pos_info": tense/gender/number/form info in ${r}
- "meaning": dictionary meaning of the BASE FORM in ${r}
- "context_meaning": meaning of THIS SPECIFIC WORD as used in this sentence in ${r}
- "level": A1-C2
${(i.length?`- Do not list these names or words; they are not vocabulary: ${i.join(`, `)}
`:``)+(a.length?`- The learner already knows these words; do not list them: ${a.join(`, `)}
`:``)}${s[0]}
Task 2: Key grammar patterns.
- "pattern": exact substring
- "meaning": meaning in ${r}
- "structure": grammar rule explanation in ${r}
- "words_used": breakdown

Task 3: Idioms, fixed expressions, and notable collocations.
Identify multi-word expressions that a learner should memorise as a whole unit.
- "phrase": exact phrase as it appears in text (2+ words)
- "base_form": canonical/dictionary form of the phrase
- "meaning": meaning of the whole expression in ${r}
- "context_meaning": how it is used in this specific context in ${r}
Include: idioms (e.g. "estar en las nubes"), verb+preposition units (e.g. "depender de"),
         fixed collocations (e.g. "hacer una pregunta"), and discourse markers.
Exclude single words already covered in Task 1.

Return ONLY:
{
  "hard_words": [{ "word":"","base_form":"","pos_info":"","meaning":"","context_meaning":"","level":""${s[1]} }],
  "grammar_patterns": [{ "pattern":"","meaning":"","structure":"","words_used":"" }],
  "idioms": [{ "phrase":"","base_form":"","meaning":"","context_meaning":"" }]
}
Text:
<text>${e}</text>`}function dN(e,t,n,r={}){let i=[[r.charName&&`Character: ${r.charName}`,r.userName&&`User: ${r.userName}`].filter(Boolean).join(`
`),r.before?.length?`<previous_messages>
${r.before.join(`

`)}
</previous_messages>`:``,r.lastTranslation?.trim()?`<last_translation>
${r.lastTranslation.trim()}
</last_translation>`:``].filter(Boolean).join(`
`),a=`You translate ${t} chat messages into ${n} for a ${n} speaker who is learning ${t}.

## How the translation is used
The messages are a story the reader writes together with an AI. Each paragraph's translation is shown under it: the reader works through the ${t} and looks down when they get stuck, then back up. Inside a paragraph, sentences may take whatever shape ${n} needs; between paragraphs nothing moves.

## What the reader needs from it
- To find the ${t} in it. Whatever part of the ${t} they look up must be there in the ${n}, and nothing should be there that the ${t} leaves unsaid.
- To trust its tone. Learners read how a line feels from its translation, so the translation has to carry that feeling as it is: any shift would teach them the wrong thing about the ${t}. That includes what a line means without saying it (a tease, a jab, a double meaning): it should stay implied in the translation too.
- To learn what the words really say. The reader is studying the ${t}, so crude, explicit or sexual words get their real meaning in the translation; a cleaned-up rendering would teach them a meaning the words do not have.
- To know who is talking to whom. When ${n} has to choose between levels of politeness or forms of "you", choose from the characters' relationship as the background shows it, keep that choice, and change it only where the ${t} changes its own. Characters call each other what the ${t} has them call each other: a name stays a name, and no address word that exists only in ${n}${/korean|한국어/i.test(n)?` (언니, 오빠, 형, 누나, 선배 and the like)`:/japanese|日本語/i.test(n)?` (先輩, お兄ちゃん, -さん, -くん and the like)`:``} is brought in for them.
- To stay in the story's world. Everything in the story keeps its own identity, and each name keeps one spelling, the one ${n} normally uses for names from that language.
- To read it without effort. It should read as ${n} prose in its own right: ${n} word order, punctuation and quotation marks, set phrases rendered by meaning.

## Notes
Add a note (in ${n}, one or two sentences) only where someone reading the translation alone would misunderstand the ${t} line. Most paragraphs have none.${r.wishes?.trim()?`

## The reader's wishes
Where they differ from the guidelines above, these win; the answer format stays as given.
${r.wishes.trim()}`:``}`,o=e.map((e,t)=>`<p i="${t}">${e}</p>`).join(`
`);return{system:a,user:`${i?`Background for the scene (read it, leave it untranslated):
${i}

`:``}The message: ${e.length} paragraph${e.length===1?``:`s`}. The <p> blocks are the message to translate.
${o}

Answer with one <t> per paragraph, in order, with the same i, and a <n> only when a note is needed. Nothing else:
<t i="0">translation</t>
<n i="0">note</n>`}}var fN=[`dialogue`,`annotation`,`saved`,`furigana`,`voice`,`translation`],pN=`pg-decor`,mN=20,hN=new Map,gN={childList:!0,subtree:!0};function _N(e,t,n,r){t.observer.disconnect(),t.frame!==null&&cancelAnimationFrame(t.frame),r(),t.drawn=n.firstChild,t.frame=requestAnimationFrame(()=>{t.frame=null,hN.get(e)===t&&(t.observer.observe(n,gN),n.firstChild!==t.drawn&&bN(e,t,n))})}function vN(e,t){for(let n of fN)e.layers[n]?.draw(t)}function yN(e,t){let n=hN.get(e);if(n)return n;let r={layers:{},observer:new MutationObserver(()=>bN(e,r,t)),frame:null,redraws:0,drawn:null};return hN.set(e,r),r.observer.observe(t,gN),r}function bN(e,t,n){n.querySelector(`.pg-decor, .pg-tap-bubble`)||(++t.redraws>mN?(xN(e),console.warn(`[Polyglot] message decorations: redraw limit reached for message`,e)):_N(e,t,n,()=>vN(t,n)))}function xN(e){let t=hN.get(e);t&&(t.observer.disconnect(),t.frame!==null&&cancelAnimationFrame(t.frame),hN.delete(e))}function Z(e,t,n){let r=O(e);if(!r){n||SN(e,t);return}let i=yN(e,r),a=i.layers[t];_N(e,i,r,()=>{for(let e of[...fN].reverse())(e===t?a:i.layers[e])?.strip(r);n?i.layers[t]=n:delete i.layers[t],vN(i,r)}),Object.keys(i.layers).length||xN(e)}function SN(e,t){let n=hN.get(e);n&&(delete n.layers[t],Object.keys(n.layers).length||xN(e))}var CN=(e,t)=>!!hN.get(e)?.layers[t],wN=e=>[...hN.entries()].filter(([,t])=>t.layers[e]).map(([e])=>e);function TN(e){for(let t of[...hN.keys()])e?SN(t,e):xN(t)}function EN(){for(let e of[...hN.keys()])O(e)||xN(e)}var eP=new Map;function tP(e,t,n){let r=new Set(t);if(!r.size)return;let i=(eP.get(e)??0)+1;eP.set(e,i);let a=performance.now()+ot.restoreDeadline,o=()=>{if(eP.get(e)!==i)return;let t=!1;for(let e of r)O(e)&&(r.delete(e),t=!0);t&&n(),r.size&&performance.now()<a&&setTimeout(o,ot.animFrame)};setTimeout(o,ot.animFrame)}function nP(e){eP.set(e,(eP.get(e)??0)+1)}var rP=`pg-dlg`;function iP(e){let t=lf(e);if(!t.length)return;let n=0;for(let r of tr(e)){let e=n,i=n+r.data.length;if(n=i,r.parentElement?.closest(`code, pre`)||!t.some(t=>t.start<i&&t.end>e))continue;let a=[...new Set([e,i,...t.flatMap(e=>[e.start,e.end]).filter(t=>t>e&&t<i)])].sort((e,t)=>e-t),o=(e,n)=>t.some(t=>e>=t.start&&n<=t.end),s=document.createDocumentFragment();for(let t=0;t<a.length-1;t++){let[n,i]=[a[t],a[t+1]],c=r.data.slice(n-e,i-e);if(o(n,i)){let e=document.createElement(`span`);e.className=`${rP} ${pN}`,e.textContent=c,s.append(e)}else s.append(c)}r.replaceWith(s)}}function aP(e){e.querySelectorAll(`.${rP}`).forEach(e=>e.replaceWith(...e.childNodes)),e.normalize()}function oP(e){if(!C(e)||!Array.isArray(e.passages))return null;let t=e.passages.filter(e=>C(e)&&Number.isInteger(e.i)).map(e=>({i:e.i,words:Cn(e.words)}));return t.length?t:null}async function sP(e,t,n,r){let i=r?r.filter(t=>gn(e.slice(t.start,t.end))):wn(e),a=[];if(i.length){let{data:r}=await t.json({prompt:function(e){return`You add furigana to Japanese text. For each passage, list EVERY word that contains kanji, in the order the words appear.

Rules:
- Write each word as surface=reading, separated by single spaces, all in one string.
- surface: the word exactly as written, with its okurigana (食べた, 取り扱い, 対する, 分かり).
- reading: hiragana for the whole surface, as read IN THIS CONTEXT (今日=きょう or 今日=こんにち).
- Repeat a word each time it appears. Skip words without kanji. Names: most likely reading.
- Every kanji must be inside some surface — none may be left out.

Return ONLY:
{ "passages": [ { "i": 0, "words": "暗闇=くらやみ 中=なか 放たれる=はなたれる" } ] }

${e.map(e=>`<passage i="${e.i}">${e.text}</passage>`).join(`
`)}`}(i.map((t,n)=>({i:n,text:e.slice(t.start,t.end)}))),signal:n,accept:oP,merge:h(e=>String(e.i))});for(let t of r){let n=i[t.i];n&&a.push(...xn(e,t.words,n.start,n.end))}a.sort((e,t)=>e[0]-t[0])}return{spans:a,uncovered:(r??[{start:0,end:e.length}]).flatMap(t=>Sn(e,a,t.start,t.end)).map(t=>e.slice(t.start,t.end))}}var cP=`pg-ruby`;function lP(e,t,n){let r=document.createElement(`ruby`);r.className=`${cP} ${pN}`,r.dataset.pgSpan=String(n);let i=document.createElement(`rt`);return i.textContent=t,r.append(e,Object.assign(document.createElement(`rp`),{textContent:`(`}),i,Object.assign(document.createElement(`rp`),{textContent:`)`})),r}function uP(e,t){let n=0,r=0;for(let i of tr(e)){let e=r,a=r+i.data.length;for(r=a;n<t.length&&t[n][0]<e;)n++;if(n>=t.length)break;if(t[n][0]>=a||i.parentElement?.closest(`code, pre, ruby`))continue;let o=document.createDocumentFragment(),s=e;for(;n<t.length&&t[n][1]<=a;n++){let[r,a,c]=t[n];r<s||(r>s&&o.append(i.data.slice(s-e,r-e)),o.append(lP(i.data.slice(r-e,a-e),c,n)),s=a)}s!==e&&(s<a&&o.append(i.data.slice(s-e)),i.replaceWith(o))}}function dP(e){let t=e.querySelectorAll(`ruby.${cP}`);t.length&&(t.forEach(e=>{e.querySelectorAll(`rt, rp`).forEach(e=>e.remove()),e.replaceWith(...e.childNodes)}),e.normalize())}var fP=Er(E.furigana),pP=6,mP=new Map,hP=()=>ae(T())&&x().furigana_enabled!==!1,gP=e=>wt(fP.get()?.[e]);function _P(e){let t=O(e);if(!t)return;let n=A(j(t));return gP(e).find(e=>e.h===n)}function vP(e,t){fP.set({...fP.get(),[e]:ce(gP(e),t,pP)},!0)}function yP(e,t,n=!1){let r=A(t);return gP(e).find(e=>e.h===r&&!!e.d===n)}function bP(e,t){Z(e,`furigana`,{draw:e=>{A(j(e))===t.h&&uP(e,t.s)},strip:dP})}var xP=e=>Z(e,`furigana`,null);async function SP(e,t,n,r,i=[]){let a=P(),o=new AbortController;mP.set(e,o);let s=r??(i.length?Cd(wn(wd(t,i)),i):void 0);try{let{spans:i,uncovered:c}=await sP(t,_e,o.signal,s);if(o.signal.aborted||a!==P())return;let l=O(e);if(!l||j(l)!==t)return;let u={h:A(t),s:i,...r&&{d:!0}};vP(e,u),bP(e,u),!n&&c.length&&y(S(`furi.partial`,{n:c.length}),`warn`,4e3)}catch(e){if(o.signal.aborted)return;console.error(`[Polyglot] furigana error:`,e),y(S(`furi.error`,{msg:e instanceof Error?e.message:String(e)}),`err`,4e3)}finally{mP.get(e)===o&&mP.delete(e)}}async function CP(e,t){if(!hP()||mP.has(e))return;let n=O(e);if(!n)return;let r=j(n);if(!gn(t?t.map(e=>r.slice(e.start,e.end)).join(``):r))return;let i=yP(e,r,!!t);i?(vP(e,{...i,hidden:!1}),bP(e,i)):await SP(e,r,!1,t,sf(n))}function wP(e){mP.get(e)?.abort(),mP.delete(e),xP(e);let t=_P(e);t&&!t.hidden&&vP(e,{...t,hidden:!0})}async function TP(e){let t=k(e),n=Number(e.dataset.pgSpan),r=t?_P(t):void 0,i=r?.s[n];if(!t||!r||!i)return;let a=e.firstChild?.textContent??``,o=await bt(S(`furi.editTitle`,{word:a}),{initial:i[2],hint:S(`furi.editHint`)});if(o===null)return;let s=vn(o.replace(/\s+/g,``));if(s&&!_n(s)){y(S(`furi.editKana`),`warn`,3e3);return}let c=_P(t);if(!c||c.h!==r.h||!c.s[n])return;let l=s?c.s.map((e,t)=>t===n?[e[0],e[1],s]:e):c.s.filter((e,t)=>t!==n),u={...c,s:l};vP(t,u),CN(t,`furigana`)&&bP(t,u)}function EP(){if(hP())for(let e of Object.keys(fP.get()??{})){if(CN(e,`furigana`))continue;let t=_P(e);t&&!t.hidden&&bP(e,t)}}var eF=()=>sN(fP);function tF(){tP(`furigana`,Object.keys(fP.get()??{}),EP)}var nF=Promise.resolve(),rF=0;function iF(e){if(!hP()||!x().furigana_auto||_P(e)?.hidden||mP.has(e))return;let t=rF;nF=nF.then(async()=>{if(t!==rF)return;let n=O(e);if(!n||!n.closest(D.aiMes))return;let r=j(n);if(!gn(r)||mP.has(e))return;let i=yP(e,r);i?CN(e,`furigana`)||bP(e,i):await SP(e,r,!0,void 0,sf(n))})}function aF(){nP(`furigana`),mP.forEach(e=>e.abort()),mP.clear(),TN(`furigana`),rF++,nF=Promise.resolve()}function oF(){let e=x();document.body.classList.toggle(`pg-furi-hover`,e.furigana_display===`hover`),document.body.classList.toggle(`pg-furi-off`,!hP()),document.body.style.setProperty(`--pg-furi-size`,`${e.furigana_size??.65}em`)}function sF(){let e=document.querySelector(`${D.mesText} ruby.pg-ruby rt`),t=e?.parentElement;if(!e||!t)return;let n=parseFloat(getComputedStyle(t).fontSize)*(x().furigana_size??.65),r=parseFloat(getComputedStyle(e).fontSize);r>n+.5&&y(S(`furi.sizeClamped`,{px:Math.round(r)}),`warn`,8e3)}var cF=new Map;function lF(){let e=new Set([...cF.values()].map(e=>e.label));return e.size===1?[...e][0]:S(`stop.busy`)}function uF(e,t,n=S(`ann.analysing`)){cF.set(e,{stop:t,label:n});let r=document.getElementById(`pg-snackbar`);if(r){fF(r);return}let i=Object.assign(document.createElement(`div`),{id:`pg-snackbar`,className:`pg-snackbar`});N(i,M`
        <span class="pg-snackbar-text"><i class="fa-solid fa-spinner fa-spin"></i>&nbsp; <span class="pg-snackbar-label">${lF()}</span></span>
        <button class="pg-snackbar-stop">${S(`ann.stop`)}</button>`),i.querySelector(`.pg-snackbar-stop`)?.addEventListener(`click`,()=>{let e=[...cF.values()].map(e=>e.stop);cF.clear(),e.forEach(e=>e()),pF()}),document.body.appendChild(i),i.offsetWidth,i.classList.add(`pg-snackbar-visible`)}function dF(e){cF.delete(e);let t=document.getElementById(`pg-snackbar`);cF.size?t&&fF(t):pF()}function fF(e){let t=e.querySelector(`.pg-snackbar-label`);t&&(t.textContent=lF())}function pF(){let e=document.getElementById(`pg-snackbar`);e&&(e.id=``,e.classList.remove(`pg-snackbar-visible`),setTimeout(()=>e.remove(),ot.snackbarFadeOut))}var mF=()=>{},hF=`pg-saved-mark`,gF=`pg-saved-word`,_F=new Set([`SCRIPT`,`STYLE`,`CODE`,`PRE`,`RUBY`,`RT`,`RP`]),vF=()=>x().mark_saved_words!==!1,yF=e=>(e??``).normalize(`NFKC`).toLowerCase().trim(),bF=null,xF=!0,SF=new Map,CF=null,wF=null;function TF(){xF=!0}function EF(){let e=T();if(wF||CF&&CF.version===gr()&&CF.lang===e)return;let t=gr();wF=Cr(e).then(n=>{SF=new Map(n.map(e=>[yF(e.word),e.data])),CF={version:t,lang:e}}).catch(()=>{CF={version:t,lang:e}}).finally(()=>{wF=null,xF=!0,cI()})}function eI(){if(bF&&!xF&&bF.key.startsWith(`${T()}|`))return bF;let e=H(`all`),t=fn(e.map(e=>[e.word,e.base_form,e.original_form,e.example_form,e.reading,...e.forms??[]].join(``)).join(``)),n=`${T()}|${CF?.version??-1}|${e.length}|${t}`,r=new Map(e.map(e=>[e.word,e]));return bF={key:n,forms:bF?.key===n?bF.forms:new la(e.map(e=>({word:e.word,forms:ca(e,SF.get(yF(e.base_form))??SF.get(yF(e.word)))}))),byWord:r},xF=!1,bF}var tI=(e,t)=>{let n=t?e.byWord.get(t):void 0;return n?e1(n):null};function nI(e,t){let n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&(_F.has(e.tagName)||e.classList.contains(`pg-clickable-word`)||er(e))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),r=[];for(let e=n.nextNode();e;e=n.nextNode())e instanceof Text&&!t.has(e)&&r.push(e);return r}function rI(e,t){let n=document.createElement(`span`);return n.className=`${hF} ${pN}`,n.textContent=e,n.dataset.word=t,n.addEventListener(`click`,()=>{let e=B().find(e=>e.word===t);e&&mF(`learn`,{type:`word`,data:{word:e.word,base_form:e.base_form,meaning:e.meaning,level:e.level,pos_info:e.pos_info??``,context_meaning:e.context_meaning??``,...e.reading&&{reading:e.reading}}})}),n}function iI(e,t,n){return e.forms.find(t).filter(r=>tI(e,r.word)===`learning`&&!n(t.slice(r.start,r.end),r.word))}var aI={draw:function(e){let t=eI(),n=_f();for(let r of nI(e,cf(e))){let e=r.data,i=iI(t,e,n);if(!i.length)continue;let a=document.createDocumentFragment(),o=0;for(let t of i)t.start>o&&a.append(e.slice(o,t.start)),a.append(rI(e.slice(t.start,t.end),t.word)),o=t.end;o<e.length&&a.append(e.slice(o)),r.replaceWith(a)}e.querySelectorAll(`.pg-clickable-word`).forEach(e=>{tI(t,t.forms.wordOf(e.textContent??``))===`learning`&&e.classList.add(gF)})},strip:function(e){e.querySelectorAll(`.${hF}`).forEach(e=>e.replaceWith(e.textContent??``)),e.querySelectorAll(`.${gF}`).forEach(e=>e.classList.remove(gF)),e.normalize()}},oI=new Map;function sI(e,t,n){let r=new Set;for(let i of nI(t,cf(t)))for(let t of iI(e,i.data,n))r.add(t.word);return t.querySelectorAll(`.pg-clickable-word`).forEach(t=>{let n=e.forms.wordOf(t.textContent??``);n&&tI(e,n)===`learning`&&r.add(`~${n}`)}),[...r].sort().join(``)}function cI(e){if(!vF()){lI();return}EF();let t=eI(),n=_f(),r=e??[...document.querySelectorAll(D.aiMes)].map(e=>k(e)).filter(e=>!!e);for(let e of r){let r=O(e);if(!r||r.closest(D.mes)?.getAttribute(`is_user`)===`true`)continue;let i=sI(t,r,n);(oI.get(e)!==i||!CN(e,`saved`)&&i)&&(oI.set(e,i),Z(e,`saved`,i?aI:null))}}function lI(){for(let e of wN(`saved`))Z(e,`saved`,null);oI.clear()}function uI(e,t=60){let n=eI(),r=new Set;for(let i of n.forms.find(e))if(tI(n,i.word)===`known`&&r.add(e.slice(i.start,i.end)),r.size>=t)break;return[...r]}var dI=(e=>(...t)=>{let n=eI();return t.some(t=>tI(n,n.forms.wordOf(t))===e)})(`known`);function fI(e){let t=eI(),n=B(),r=new Map(n.map(e=>[e.word,e])),i=!1;for(let{word:a,base_form:o}of e){if(!a?.trim())continue;let e=r.get(t.forms.wordOf(a)??``)??r.get(t.forms.wordOf(o)??``)??(yF(o)?n.find(e=>yF(e.base_form)===yF(o)):void 0);e&&!ca(e).includes(yF(a))&&(e.forms=ua(e.forms,a),i=!0)}i&&V(n,!0)}var pI=new Map;function mI(e){let t=O(e);if(!t||t.closest(D.mes)?.getAttribute(`is_user`)===`true`)return;let n=eI(),r=_f(),i=new Set(iI(n,j(t),r).map(e=>e.word)),a=pI.get(e)??new Set,o=[...i].filter(e=>!a.has(e));if(!o.length)return;o.forEach(e=>a.add(e)),pI.set(e,a);let s=B();for(let e of s)o.includes(e.word)&&(e.seen=(e.seen??0)+1);V(s,!0)}var hI=()=>{},gI=new Map,_I=new Map,vI=Er(E.annotations),yI=6,bI=!1,xI=e=>wt(vI.get()?.[e]);function SI(e,t){let n=xI(e),r=A(j(t));return n.find(e=>e.h===r)??n.find(e=>!e.h)}function CI(e,t){vI.set({...vI.get(),[e]:ce(xI(e),t,yI)},!0)}function wI(e,t){let n=vI.get();if(!n||!(e in n))return;let{[e]:r,...i}=n,a=wt(r).filter(e=>e.h!==t.h);vI.set(a.length?{...i,[e]:a}:i)}function TI(e){if(e.type===`idiom`)return`pg-hl-idiom`;if(e.type===`grammar`)return`pg-hl-grammar`;let t=ie(e.data.level);return t===`grammar`||t===`sentence`?`pg-hl-c`:`pg-hl-${t[0].toLowerCase()}`}function EI(e){let t=_f();return[...(e.hard_words??[]).filter(e=>!t(e.word,e.base_form)&&!dI(e.word,e.base_form)).map(e=>({type:`word`,text:e.word,data:e})),...(e.grammar_patterns??[]).map(e=>({type:`grammar`,text:e.pattern,data:e})),...(e.idioms??[]).filter(e=>!t(e.phrase,e.base_form)).map(e=>({type:`idiom`,text:e.phrase,data:e}))].filter(e=>typeof e.text==`string`&&e.text.length>0).sort((e,t)=>t.text.length-e.text.length)}function eL(e,t){let r=e.toLowerCase(),i=t.toLowerCase();if(r.length!==e.length)return null;let a=n(r,i);return a===-1?null:e.slice(a,a+i.length)}var tL=/(?:^|[.!?…]["”’»)*]*\s|["“„«¿¡(—–*])\s*$/;function nL(e,t){let r=t.charAt(0).toUpperCase()+t.slice(1);if(r===t||r.length!==t.length)return null;for(let t=n(e,r);t!==-1;t=n(e,r,t+1))if(tL.test(e.slice(0,t)))return r;return null}function rL(e,t){let r=t.map(e=>e.data),i=(e,t)=>{for(let n of r){let r=e(n,t);if(r)return r}};return e.flatMap(e=>{let t=r.some(t=>n(t,e.text)!==-1)?e.text:void 0,a=i(nL,e.text);return(t||a?[t,a]:[i(eL,e.text)]).flatMap(t=>t?[{...e,text:t}]:[])})}function iL(e,t){let r=null;for(let i of t){let t=n(e,i.text);t!==-1&&(!r||t<r.index)&&(r={index:t,token:i})}return r}function aL(e){let t=document.createElement(`span`);return t.className=`pg-clickable-word ${pN} ${TI(e)}`,t.textContent=e.text,t.addEventListener(`click`,()=>hI(`learn`,e)),t}function oL(e,t){let n=e.textContent??``;if(!n.trim())return;let r=document.createDocumentFragment(),i=!1;for(let e=iL(n,t);e;e=iL(n,t))e.index>0&&r.append(n.slice(0,e.index)),r.append(aL(e.token)),n=n.slice(e.index+e.token.text.length),i=!0;i&&(n&&r.append(n),e.replaceWith(r))}var sL=new Set([`SCRIPT`,`STYLE`,`CODE`,`PRE`,`RUBY`]);function cL(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:e=>e instanceof Element&&(sL.has(e.tagName)||e.classList.contains(`pg-clickable-word`)||er(e))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),n=[];for(let e=t.nextNode();e;e=t.nextNode())e instanceof Text&&n.push(e);return n}function lL(e){e.querySelectorAll(`.pg-clickable-word`).forEach(e=>e.replaceWith(e.textContent??``)),e.normalize()}function uL(e){return e.querySelector(`.pg-annotate-btn`)}function dL(e,t,n){e.querySelector(D.mesText)&&(gI.set(t,n),Z(t,`dialogue`,n.dialogue?{draw:iP,strip:aP}:null),Z(t,`annotation`,{draw:e=>function(e,t){let n=cf(e),r=cL(e).filter(e=>!n.has(e)&&(!t.dialogue||e.parentElement?.closest(`.pg-dlg`))),i=rL(EI(t),r);r.forEach(e=>oL(e,i))}(e,n),strip:lL}),uL(e)?.classList.add(`pg-btn-active`))}function fL(e){Z(e,`annotation`,null),Z(e,`dialogue`,null),gI.delete(e)}function pL(){document.querySelectorAll(`.pg-annotate-btn`).forEach(e=>{let t=k(e);e.classList.toggle(`pg-btn-active`,!!t&&gI.has(t))})}var mL=(e,t)=>!e.h||e.h===A(j(t));function hL(){if(function(){EN();for(let e of gI.keys())CN(e,`annotation`)||gI.delete(e)}(),bI||!x().enabled_annotator)pL();else{for(let[e,t]of gI){let n=O(e);n&&!mL(t,n)&&vL(e)}for(let e of Object.keys(vI.get()??{})){if(gI.has(e))continue;let t=document.querySelector(cn(e)),n=t?.querySelector(D.mesText),r=n&&SI(e,n);t&&r&&dL(t,e,r)}pL()}}var gL=()=>sN(vI);function _L(){nP(`annotation`),_I.forEach(e=>e.abort()),_I.clear(),TN(`annotation`),TN(`dialogue`),gI.clear()}function vL(e){_I.get(e)?.abort(),_I.delete(e),fL(e);let t=xI(e);if(t.some(e=>!e.h)){let{[e]:n,...r}=vI.get()??{},i=t.filter(e=>e.h);vI.set(i.length?{...r,[e]:i}:r)}(document.querySelector(cn(e))?.querySelector(`.pg-annotate-btn`))?.classList.remove(`pg-btn-active`,`pg-btn-busy`)}function yL(){bI=!0,wN(`annotation`).forEach(e=>Z(e,`annotation`,null)),wN(`dialogue`).forEach(e=>Z(e,`dialogue`,null)),_L(),vI.delete(),wN(`furigana`).forEach(xP),aF(),fP.delete(),document.querySelectorAll(`.pg-annotate-btn`).forEach(e=>e.classList.remove(`pg-btn-active`)),setTimeout(()=>{bI=!1},0)}function bL(e,t,n){let r=Object.assign(document.createElement(`div`),{className:`mes_button ${e} interactable`,title:t,tabIndex:0});return r.addEventListener(`click`,n),r}function xL(){x().enabled_annotator&&document.querySelectorAll(D.aiMes).forEach(e=>{let t=k(e),n=e.querySelector(D.extraMesButtons);t&&n&&!e.querySelector(`.pg-annotate-btn`)&&n.prepend(bL(`pg-annotate-btn fa-solid fa-book-open`,S(`ann.btnTitle`),()=>{let t=k(e);t&&tR(e,t)}),bL(`pg-open-btn fa-solid fa-earth-europe`,S(`ext.panelTitle`),()=>hI(`learn`,null)))})}function SL(e=[]){if(x().auto_save_idioms===!1)return 0;let t=_f(),n=e.filter(e=>e.phrase?.trim()&&e.meaning?.trim()&&!t(e.phrase,e.base_form)).map(e=>_p({word:e.phrase,base_form:e.base_form?.trim()||e.phrase.trim(),meaning:e.meaning,meaning_lang:w(),level:`idiom`,context_meaning:e.context_meaning},{quiet:!0}));return n.some(Boolean)&&m7(),n.filter(e=>e===`added`).length}var CL={hard_words:[`word`,`base_form`,`pos_info`,`meaning`,`context_meaning`,`level`],grammar_patterns:[`pattern`,`meaning`,`structure`,`words_used`],idioms:[`phrase`,`base_form`,`meaning`,`context_meaning`]};function wL(e){if(!C(e)||!Object.keys(CL).some(t=>Array.isArray(e[t])))return null;let t=(e,t)=>(Array.isArray(e)?e:[]).filter(e=>C(e)&&typeof e[t[0]]==`string`&&e[t[0]].trim()).map(e=>ee(e,t));return{hard_words:t(e.hard_words,CL.hard_words),grammar_patterns:t(e.grammar_patterns,CL.grammar_patterns),idioms:t(e.idioms,CL.idioms)}}function TL(e,t){let n=(e,t,n)=>h(n)(e??[],t??[]);return{hard_words:n(e.hard_words,t.hard_words,e=>e.word),grammar_patterns:n(e.grammar_patterns,t.grammar_patterns,e=>e.pattern),idioms:n(e.idioms,t.idioms,e=>e.phrase)}}function EL(){for(let[e,t]of gI){let n=document.querySelector(cn(e));n&&dL(n,e,t)}}var eR=e=>gI.has(e);async function tR(e,t){if(!x().enabled_annotator||_I.has(t))return;if(gI.has(t)){(function(e,t){let n=gI.get(t);wP(t),fL(t),uL(e)?.classList.remove(`pg-btn-active`),n&&wI(t,n)})(e,t);return}let n=e.querySelector(D.mesText);if(!n)return;let r=!!x().dialogue_only,{text:i,plain:a,lines:o}=uf(n,r);if(o&&!o.length){y(S(`dlg.none`),`info`,3e3);return}if(!i.trim()){y(S(`ann.allSkipped`),`info`,3e3);return}let s=P(),c=A(a),l=uL(e),u=new AbortController;_I.set(t,u),l?.classList.add(`pg-btn-busy`),uF(u,()=>{u.abort(),wP(t)});let d=CP(t,o);try{let{data:e}=await _e.json({prompt:uN(i,T(),x().cefr_level,w(),hf(),uI(i)),signal:u.signal,accept:wL,merge:TL});if(u.signal.aborted||s!==P())return;let n=O(t),a=n?.closest(D.mes);if(!n||!a||A(j(n))!==c||!e.hard_words?.length&&!e.grammar_patterns?.length&&!e.idioms?.length&&(y(S(`ann.nothing`),`info`,3e3),await d,u.signal.aborted||!CN(t,`furigana`)))return;let o={...e,h:c,...r&&{dialogue:!0}};dL(a,t,o),CI(t,o),fI(e.hard_words??[]);let l=SL(e.idioms);l&&y(S(`ann.idiomsAdded`,{n:l}),`info`,2500),await d}catch(e){if(u.signal.aborted)return;console.error(`[Polyglot] Annotation error:`,e),y(S(`ann.error`,{msg:e instanceof Error?e.message:String(e)}),`err`,3e3)}finally{l?.classList.remove(`pg-btn-busy`),_I.get(t)===u&&_I.delete(t),dF(u)}}var nR=`pg-learning-panel`,rR=`pg-box-${nR}`;function iR(){return document.getElementById(`pg-box-pg-learning-panel`)??document.querySelector(`.pg-sidebar`)}var aR=()=>window.matchMedia(`(pointer: coarse) and (max-width: 600px)`).matches,oR=!1;function sR(){let{panel_theme:e,panel_bg_image:t}=x(),n=e===`app`?_.theme:null;document.documentElement.toggleAttribute(`data-pg-app`,!!n),n&&!oR&&(oR=!0,n.watch(sR));let r=iR();if(!r)return;let i=n?n.mode():e;i&&i!==`dark`?r.dataset.pgTheme=i:delete r.dataset.pgTheme;let a=t?.replace(/"/g,`%22`)??``;a?r.style.setProperty(`--pg-panel-bg-image`,`url("${a}")`):r.style.removeProperty(`--pg-panel-bg-image`),r.toggleAttribute(`data-has-bg`,!!a)}var cR=[`top`,`left`,`right`,`bottom`];function lR(e,t){if(!t){e.classList.remove(`pg-sidebar-floating`),cR.forEach(t=>e.style.removeProperty(t));return}if(e.classList.contains(`pg-sidebar-floating`))return;let{top:n,left:r}=e.getBoundingClientRect();e.classList.add(`pg-sidebar-floating`),e.style.setProperty(`right`,`auto`,`important`),e.style.setProperty(`bottom`,`auto`,`important`),e.style.setProperty(`top`,`${n}px`,`important`),e.style.setProperty(`left`,`${r}px`,`important`),dR(e)}var uR=new WeakSet;function dR(e){if(uR.has(e))return;uR.add(e);let t=e.querySelector(`.pg-box-title`)??e,n=null;t.addEventListener(`pointerdown`,r=>{if(!e.classList.contains(`pg-sidebar-floating`))return;let i=r.target;if(i.closest(`button, input, select, a`)||t===e&&i.closest(`.pg-nav-view, .pg-box-pane`))return;let a=e.getBoundingClientRect();n={x:r.clientX-a.left,y:r.clientY-a.top},e.setPointerCapture(r.pointerId),r.preventDefault()}),e.addEventListener(`pointermove`,t=>{if(!n)return;let r=(e,t)=>Math.max(0,Math.min(e,t)),i=r(t.clientX-n.x,window.innerWidth-e.offsetWidth),a=r(t.clientY-n.y,window.innerHeight-e.offsetHeight);e.style.setProperty(`left`,`${i}px`,`important`),e.style.setProperty(`top`,`${a}px`,`important`)});let r=()=>{n=null};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r)}function fR(e){let t=np(),n=P();N(e,M`
        <div class="pg-chats-head">
            <span class="pg-pset-label">${S(`pnl.set.chats`)}</span>
        </div>
        ${t.length?M`
        <ul class="pg-chats-list">${t.map(e=>M`
            <li>
                <label class="pg-chats-row ${e.chatId===n&&`pg-chats-current`}" title="${e.chatId||S(`pnl.set.unsorted`)}">
                    <input type="checkbox" class="pg-chats-check" value="${e.chatId}">
                    <span class="pg-chats-name">${e.chatId||S(`pnl.set.unsorted`)}</span>
                    ${e.chatId===n&&M`<span class="pg-chats-badge">${S(`pnl.set.thisChat`)}</span>`}
                    <span class="pg-chats-count">${e.count}</span>
                </label>
            </li>`)}
        </ul>
        <div class="pg-chats-actions" hidden>
            <button class="pg-btn pg-btn-secondary" data-chats="move">${S(`pnl.set.moveHere`)}</button>
            <button class="pg-btn pg-btn-secondary pg-btn-danger" data-chats="delete">${S(`pnl.set.deleteChats`)}</button>
        </div>`:M`<div class="pg-pset-hint">${S(`pnl.set.chatsEmpty`)}</div>`}`)}var pR=e=>[...e.querySelectorAll(`.pg-chats-check:checked`)].map(e=>e.value);async function mR(e,t){let n=pR(e);if(n.length){if(t===`move`){if(!P()){y(S(`pnl.set.noChatOpen`),`warn`);return}y(S(`pnl.set.moved`,{n:ip(n)}),`ok`)}else{if(!await b(S(`pnl.set.deleteChatsConfirm`,{n:n.length}),{yes:S(`wb.delSetBtn`),no:S(`confirmNo`)}))return;y(S(`pnl.set.chatsDeleted`,{n:function(e){let{wordbook:t,deleted:n}=To(B(),e);return V(t),wf(n),n.length}(n)}),`ok`)}fR(e),p7()}}function hR(e){fR(e),e.addEventListener(`change`,()=>{let t=e.querySelector(`.pg-chats-actions`);t&&(t.hidden=pR(e).length===0)}),e.addEventListener(`click`,t=>{let n=t.target.closest(`[data-chats]`)?.dataset.chats;n&&mR(e,n)})}var gR=[{value:`browser`,key:`tts.pBrowser`},{value:`host`,key:`tts.pHost`},{value:`st`,key:`tts.pSt`},{value:`timbre`,name:`Timbre`},{value:`elevenlabs`,name:`ElevenLabs`},{value:`google`,name:`Google Cloud`},{value:`openai`,key:`tts.pOpenai`},{value:`fish`,name:`Fish Audio`}].filter(e=>(_.stVoice||e.value!==`st`)&&(_.ai||e.value!==`host`)),_R=e=>gR.filter(t=>t.value!==`timbre`||t.value===e||oh()),vR={"0.75":`tts.speedSlow`,"0.9":`tts.speedLittle`,1:`tts.speedNormal`},yR=(e,t,n,r=``)=>M`
    <label class="pg-pset-field">
        <span class="pg-pset-label">${t}</span>
        <input type="text" class="text_pole" data-setting="${e}" value="${n}" placeholder="${r}"
               autocomplete="off" spellcheck="false">
    </label>`,bR=e=>M`
    <label class="pg-pset-field">
        <span class="pg-pset-label">${S(`tts.key`)}</span>
        <input type="password" class="text_pole" data-setting="${e}" data-key-field autocomplete="new-password" spellcheck="false">
    </label>`;function xR(e){let t=x();e.querySelectorAll(`input[data-key-field]`).forEach(e=>{e.value=String(t[e.dataset.setting??``]??``)})}var SR=(e,t,n,r)=>M`
    <div class="pg-pset-field">
        <span class="pg-pset-label">${S(`tts.voice`)}</span>
        <div class="pg-voice-pick">
            <input type="text" class="text_pole" data-setting="${e}" value="${t}" placeholder="${n}"
                   autocomplete="off" spellcheck="false" list="pg-voice-list" aria-label="${S(`tts.voice`)}">
            ${r&&M`<button class="pg-btn pg-btn-secondary pg-btn-compact" data-voice="list">${S(`tts.voiceList`)}</button>`}
        </div>
        <datalist id="pg-voice-list"></datalist>
    </div>`;function CR(e){let t=e.voice_provider??`browser`,n={browser:M`<span class="pg-pset-hint">${S(`tts.hintBrowser`)}</span>`,host:M`
            ${SR(`voice_host_voice`,e.voice_host_voice??``,S(`tts.hostVoicePh`),!0)}
            <span class="pg-pset-hint">${S(`tts.hintHost`,{name:_.ai?.name??``})}</span>`,st:M`
            ${yR(`voice_st_voice`,S(`tts.stVoice`),e.voice_st_voice??``,S(`tts.stVoicePh`))}
            <span class="pg-pset-hint">${S(`tts.hintSt`)}</span>`,timbre:M`<span class="pg-pset-hint">${S(`tts.hintTimbre`)}</span>`,elevenlabs:M`
            ${bR(`voice_el_key`)}
            ${SR(`voice_el_voice`,e.voice_el_voice??``,S(`tts.voiceIdPh`),!0)}
            ${yR(`voice_el_model`,S(`tts.model`),e.voice_el_model??``,mh.elevenlabsModel)}`,google:M`
            ${bR(`voice_gg_key`)}
            ${SR(`voice_gg_voice`,e.voice_gg_voice??``,S(`tts.voiceDefaultPh`),!0)}`,openai:SR(`voice_oa_voice`,e.voice_oa_voice??``,mh.openaiVoice,!1),fish:M`
            ${bR(`voice_fish_key`)}
            ${SR(`voice_fish_voice`,e.voice_fish_voice??``,S(`tts.fishVoicePh`),!1)}
            ${yR(`voice_fish_model`,S(`tts.model`),e.voice_fish_model??``,mh.fishModel)}`},r=dh.includes(t);return M`
        ${n[t]??n.browser}
        ${r&&M`
        ${!fh(t)&&M`<label class="pg-pset-row">
            <span class="pg-pset-label">${S(`tts.speed`)}</span>
            <select class="text_pole pg-pset-select" data-setting="voice_speed">${hh.map(t=>M`
                <option value="${t}" ${t===(e.voice_speed??`0.9`)&&M`selected`}>${S(vR[t])}</option>`)}
            </select>
        </label>`}
        <label class="pg-pset-row">
            <span class="pg-pset-label">${S(`tts.save`)}</span>
            <input type="checkbox" class="pg-pset-check" data-setting="voice_save" ${e.voice_save!==!1&&M`checked`}>
        </label>
        ${_.stVoice&&!fh(t)&&M`<label class="pg-pset-row">
            <span class="pg-pset-label">${S(`tts.proxy`)}</span>
            <input type="checkbox" class="pg-pset-check" data-setting="voice_proxy" ${!!e.voice_proxy&&M`checked`}>
        </label>
        <span class="pg-pset-hint">${S(`tts.hintProxy`)}</span>`}`}
        ${t!==`timbre`&&M`<details class="pg-voice-cast">
            <summary>${S(`cast.title`)}</summary>
            <div class="pg-voice-cast-rows"></div>
        </details>`}
        <button class="pg-btn pg-btn-secondary pg-btn-block" data-voice="try">🔊 ${S(`tts.try`)}</button>`}function wR(e){let t=e.voice_provider??`browser`;if(t===`st`)return M`<span class="pg-pset-hint">${S(`cast.hintSt`)}</span>`;let n=[...new Set([...l0(),...c0(t)])],r=t===`browser`?`pg-cast-voices`:`pg-voice-list`;return M`
        ${n.length?n.map(e=>M`
        <label class="pg-pset-field">
            <span class="pg-pset-label">${e}</span>
            <input type="text" class="text_pole" data-cast="${e}" value="${s0(t,e)}" placeholder="${S(`cast.default`)}"
                   autocomplete="off" spellcheck="false" list="${r}">
        </label>`):M`<span class="pg-pset-hint">${S(`cast.none`)}</span>`}
        ${t===`browser`&&M`<datalist id="pg-cast-voices">${a0(eh(T())).map(e=>M`<option value="${e}"></option>`)}</datalist>`}
        <span class="pg-pset-hint">${S(`cast.hint`)}</span>`}var TR=[{value:`browser`,key:`pron.engineBrowser`},{value:`azure`,key:`pron.engineAzure`},{value:`openai`,key:`pron.engineOpenai`}],ER=(e,t,n,r)=>M`
    <label class="pg-pset-row">
        <span class="pg-pset-label">${t}</span>
        <select class="text_pole pg-pset-select" data-setting="${e}">${r.map(e=>M`
            <option value="${e.value}" ${e.value===n&&M`selected`}>${e.label}</option>`)}
        </select>
    </label>`,ez=(e,t,n)=>M`
    <label class="pg-pset-row">
        <span class="pg-pset-label">${t}</span>
        <input type="checkbox" class="pg-pset-check" data-setting="${e}" ${n&&M`checked`}>
    </label>`;function tz(e){let t=e.pron_engine??`browser`,n=e.voice_provider===`openai`,r=t===`openai`,i=!!e.pron_advice,a=r||i,o=yR(`voice_oa_url`,S(`tts.url`),e.voice_oa_url??``,n?`http://localhost:8880/v1`:d8),s=_.stConnection&&!(e.voice_oa_key??``).trim()&&!(e.voice_oa_url??``).trim()&&!re[we.OPENAI];return M`
        ${i&&t===`browser`&&M`<span class="pg-pset-hint">${S(`pron.adviceNeedsRec`)}</span>`}
        ${(n||a)&&M`
        <div class="pg-voice-conn-block">
            <span class="pg-pset-label pg-voice-conn-title">${a?`OpenAI`:S(`tts.pOpenai`)}</span>
            ${n&&o}
            ${bR(`voice_oa_key`)}
            ${a&&M`<span class="pg-pset-hint">${S(_.stConnection?`voice.keyFallbackSt`:`voice.keyFallback`)}</span>`}
            ${a&&s&&M`<span class="pg-pset-hint">${S(`voice.useStNone`)}</span>`}
            <details class="pg-voice-adv">
                <summary>${S(`voice.advanced`)}</summary>
                ${!n&&o}
                ${n&&yR(`voice_oa_model`,S(`voice.ttsModel`),e.voice_oa_model??``,mh.openaiModel)}
                ${r&&yR(`pron_stt_model`,S(`pron.sttModel`),e.pron_stt_model??``,`gpt-transcribe`)}
                ${i&&yR(`pron_advice_model`,S(`pron.adviceModel`),e.pron_advice_model??``,`gpt-audio-1.5`)}
                ${a&&M`<span class="pg-pset-hint">${S(`pron.hintOpenai`)}</span>`}
            </details>
        </div>`}
        ${t===`azure`&&M`
        <div class="pg-voice-conn-block">
            <span class="pg-pset-label pg-voice-conn-title">Azure</span>
            ${bR(`pron_azure_key`)}
            ${yR(`pron_azure_region`,S(`pron.region`),e.pron_azure_region??``,S(`pron.regionPh`))}
            <span class="pg-pset-hint">${S(`pron.hint`)}</span>
        </div>`}`}function nz(e){return M`
        ${ER(`voice_provider`,S(`tts.service`),e.voice_provider??`browser`,_R(e.voice_provider).map(e=>({value:e.value,label:`key`in e?S(e.key,{name:_.ai?.name??``}):e.name})))}
        <div class="pg-voice-rows">${CR(e)}</div>
        ${ER(`pron_engine`,S(`pron.engine`),e.pron_engine??`browser`,TR.map(e=>({value:e.value,label:S(e.key)})))}
        ${ez(`pron_advice`,S(`pron.adviceToggle`),!!e.pron_advice)}
        <div class="pg-voice-conn">${tz(e)}</div>
        ${!1}`}async function rz(e){let t=pE(Em(T())??``);if(!t){N(e,M`<span class="pg-pset-label">${S(`pron.data`)}</span><span class="pg-pset-hint">${S(`pron.dataNone`)}</span>`);return}let[n,r]=await Promise.all([eD(t),lD(t).catch(()=>[])]);N(e,M`
        <span class="pg-pset-label">${S(`pron.data`)}</span>
        <span class="pg-pset-hint">${S(`pron.dataHint`,{lang:T(),size:mE(t)})}</span>
        <div class="pg-pron-data-row">
            ${n&&M`<span class="pg-pron-data-have">${S(`pron.dataHave`,{n:n.words.toLocaleString(ut()),date:new Date(n.savedAt).toLocaleDateString(ut())})}</span>`}
            <button type="button" class="pg-btn pg-btn-secondary" data-pron-data="${n?`remove`:`get`}">${S(n?`pron.dataRemove`:`pron.dataGet`)}</button>
        </div>
        ${r.length>0&&M`
        <div class="pg-pron-data-row">
            <span class="pg-pron-data-have">${S(`pron.hidden`,{n:r.length})}</span>
            <button type="button" class="pg-btn pg-btn-secondary" data-pron-data="copy">${S(`pron.hiddenCopy`)}</button>
            <button type="button" class="pg-btn pg-btn-secondary" data-pron-data="show">${S(`pron.hiddenShow`)}</button>
        </div>`}`)}async function iz(e){let t=(await lD(e)).map(t=>[e,t.word,t.pron??``].join(`	`).trimEnd());await navigator.clipboard.writeText(t.join(`
`)),y(S(`pron.hiddenCopied`),`info`,5e3)}async function az(e,t){let n=pE(Em(T())??``);if(n){t.disabled=!0;try{let e=t.dataset.pronData;e===`remove`?await iD(n):e===`copy`?await iz(n):e===`show`?await uD(n):(t.textContent=S(`pron.dataBusy`),await rD(n,T()))}catch(e){y(S(`pron.dataFail`,{msg:String(e.message??e)}),`err`,6e3)}await rz(e)}}async function oz(e,t){let n=e.querySelector(`#pg-voice-list`);if(n){t.disabled=!0;try{let t=await nv(T());N(n,M`${t.map(e=>M`<option value="${e.id}">${e.label}</option>`)}`),y(S(`tts.voicesFound`,{n:t.length}),`info`,3e3),e.querySelector(`.pg-voice-pick input`)?.focus()}catch(e){h0(e)}finally{t.disabled=!1}}}function sz(e){let t=new Set([`voice_provider`,`pron_engine`,`pron_advice`]);e.addEventListener(`change`,n=>{let r=n.target.dataset?.setting??``;if(r===`voice_provider`){let t=e.querySelector(`.pg-voice-rows`);t&&(N(t,CR(x())),xR(t))}if(t.has(r)){let t=e.querySelector(`.pg-voice-conn`);t&&(N(t,tz(x())),xR(t))}}),xR(e),e.addEventListener(`toggle`,e=>{let t=e.target;if(!t.matches?.(`.pg-voice-cast`)||!t.open)return;let n=t.querySelector(`.pg-voice-cast-rows`);n&&N(n,wR(x()))},!0),e.addEventListener(`change`,e=>{let t=e.target;t.dataset?.cast!==void 0&&function(e,t,n){let r=x(),i={...o0(e)};n.trim()?i[t]=n.trim():delete i[t],r.voice_cast={...r.voice_cast??{},[e]:i},ue()}(x().voice_provider??`browser`,t.dataset.cast,t.value)});let n=e.querySelector(`.pg-pron-data`);n&&rz(n),e.addEventListener(`click`,t=>{let r=t.target.closest(`button[data-pron-data]`);if(r&&n){az(n,r);return}let i=t.target.closest(`button[data-voice]`);i&&(i.dataset.voice===`try`?function(e){C0(rv[eh(e).slice(0,2)]??rv.en,e)}(T()):oz(e,i))})}var cz=e=>e.trim().replace(/^\||\|$/g,``).split(`|`).map(e=>e.trim());function lz(e){let t=r(`div`,{className:`pg-licenses`}),n=e.replace(/\r/g,``).split(`
`),i=[],a=()=>{let e=i.join(`
`).trim();e&&t.append(r(`pre`,{className:`pg-licenses-text`,textContent:e})),i=[]};for(let e=0;e<n.length;e++){let o=n[e],s=/^(#{1,3})\s+(.*)$/.exec(o);if(s)a(),t.append(r(s[1].length===1?`h3`:`h4`,{textContent:s[2]}));else if(o.startsWith(`|`)){a();let i=[];for(;e<n.length&&n[e].startsWith(`|`);e++)/^\|[\s|:-]+\|$/.test(n[e].trim())||i.push(cz(n[e]));e--;let[o,...s]=i;t.append(r(`table`,{className:`pg-licenses-table`},[r(`thead`,{},[r(`tr`,{},o.map(e=>r(`th`,{textContent:e})))]),r(`tbody`,{},s.map(e=>r(`tr`,{},e.map(e=>r(`td`,{textContent:e})))))]))}else i.push(o.replace(/`/g,``))}return a(),t}async function uz(){try{a(S(`lic.title`),lz(await _.notices()))}catch(e){y(S(`lic.failed`,{msg:e instanceof Error?e.message:String(e)}),`err`,4e3)}}async function dz(){try{return await _.version()}catch{return`?`}}async function fz(){let e=x();return{Polyglot:await dz(),Connection:e.provider===`st`||e.provider===`profile`||!e.model?e.provider:`${e.provider} (${e.model})`,Storage:R(),"Study language":T(),Browser:navigator.userAgent,Time:new Date().toISOString()}}async function pz(){let e=s(await fz());try{await navigator.clipboard.writeText(e),y(S(`diag.copied`),`ok`,4e3)}catch{a(S(`diag.title`),r(`pre`,{className:`pg-licenses-text`,textContent:e}))}}var mz=[{action:`import`,icon:`fa-file-import`,title:`pnl.set.import`},{action:`csv`,icon:`fa-file-csv`,title:`pnl.set.export`},{action:`apkg`,icon:`fa-layer-group`,title:`pnl.set.exportApkg`},{action:`pdf`,icon:`fa-file-pdf`,title:`pnl.set.exportPdf`},{action:`backup`,icon:`fa-box-archive`,title:`pnl.set.backup`}],hz={file:`data.whereFile`,offline:`data.whereOffline`,loading:`data.whereLoading`,chat:`data.whereChat`},gz=[{value:`show`,label:`furi.show`},{value:`hover`,label:`furi.hover`}],_z=[{value:`0.5`,label:`furi.small`},{value:`0.65`,label:`furi.medium`},{value:`0.8`,label:`furi.large`}],vz=[{value:`dark`,label:`set.themeDark`},{value:`light`,label:`set.themeLight`},{value:`breeze`,label:`set.themeBreeze`},{value:`milk`,label:`set.themeMilk`}],yz=e=>e.value===`app`?S(`set.themeApp`,{app:_.theme?.name??``}):S(e.label),bz=(e,t)=>M`
    <section class="pg-pset-section">
        <h3 class="pg-pset-section-title">${e}</h3>
        ${t}
    </section>`,xz=(e,t,n)=>M`
    <label class="pg-pset-row">
        <span class="pg-pset-label">${t}</span>
        <input type="checkbox" class="pg-pset-check" data-setting="${e}" ${n&&M`checked`}>
    </label>`,Sz=(e,t,n,r)=>M`
    <label class="pg-pset-row">
        <span class="pg-pset-label">${t}</span>
        <select class="text_pole pg-pset-select" data-setting="${e}">${r.map(e=>M`
            <option value="${e.value}" ${e.value===n&&M`selected`}>${S(e.label)}</option>`)}
        </select>
    </label>`,Cz=(e,t,n,r,i)=>M`
    <label class="pg-pset-field">
        <span class="pg-pset-label">${t}</span>
        <input type="text" class="text_pole" data-setting="${e}" value="${n}"
               placeholder="${r}" autocomplete="off" spellcheck="false">
        ${i&&M`<span class="pg-pset-hint">${i}</span>`}
    </label>`,wz=(e,t,n)=>M`
    <label class="pg-pset-row">
        <span class="pg-pset-label">${t}</span>
        <input type="number" class="text_pole pg-pset-number" data-setting="${e}" value="${n}" min="0" max="999" step="1">
    </label>`,Tz=(e,t)=>M`
    <button class="pg-btn pg-btn-secondary pg-btn-block pg-btn-danger" data-action="${e}">${t}</button>`;function Ez(e){let t=e.panel_theme??`dark`;return M`
    <div class="pg-pset">
        ${bz(S(`tab.wordbook`),M`
            <div class="pg-pset-icon-row">${mz.map(e=>M`
                <button class="pg-pset-icon-btn" data-action="${e.action}" title="${S(e.title)}" aria-label="${S(e.title)}">
                    <i class="fa-solid ${e.icon}"></i>
                </button>`)}
            </div>
            <div class="pg-pset-hint pg-io-progress" aria-live="polite" hidden></div>
            <button class="pg-btn pg-btn-secondary pg-btn-block" data-action="reanalyse" title="${S(`wb.reanalyseTip`)}">
                ✨ ${S(`wb.reanalyse`)}
            </button>
            <div class="pg-run-bar pg-reanalysis-bar" hidden></div>
            ${yf()&&M`
            <label class="pg-pset-row">
                <span class="pg-pset-label">${S(`pnl.set.chatOnly`)}</span>
                <input type="checkbox" class="pg-pset-check pg-scope-check" ${vf()===`chat`&&M`checked`}>
            </label>`}
            ${xz(`wordbook_lang_only`,S(`pnl.set.langOnly`,{lang:T()}),e.wordbook_lang_only!==!1)}
            ${xz(`wordbook_hide_known`,S(`pnl.set.hideKnown`),e.wordbook_hide_known!==!1)}
            ${Sf()>0&&M`
            <button class="pg-btn pg-btn-secondary pg-btn-block" data-action="adopt-lang">
                ${S(`pnl.set.adoptLang`,{n:Sf(),lang:T()})}
            </button>`}
            ${yf()&&M`<div class="pg-pset-chats"></div>`}
            <div class="pg-pset-hint pg-pset-store">${S(`data.where`)}: ${S(R()===`file`&&rt()?`data.whereBrowser`:hz[R()])}</div>`)}

        ${bz(S(`tab.learn`),M`
            ${xz(`auto_save_idioms`,S(`pnl.set.autoIdioms`),e.auto_save_idioms!==!1)}
            ${xz(`auto_save_checks`,S(`pnl.set.autoChecks`),!!e.auto_save_checks)}
            ${yf()&&xz(`quiz_chat_only`,S(`pnl.set.quizChatOnly`),!!e.quiz_chat_only)}
            ${wz(`srs_new_per_day`,S(`pnl.set.newPerDay`),e.srs_new_per_day??20)}
            ${Tz(`reset-srs`,S(`pnl.set.resetSrs`))}
            ${Tz(`clear-conj`,S(`pnl.set.clearConj`))}
            ${Tz(`clear-chat`,S(`pnl.set.clearChat`))}
            ${Cz(`dict_url_custom`,S(`pnl.set.dictUrl`),e.dict_url_custom??``,S(`pnl.set.dictUrlPh`),S(`pnl.set.dictUrlDesc`))}`)}

        ${bz(S(`tts.section`),nz(e))}

        ${hP()&&bz(S(`furi.section`),M`
            ${Sz(`furigana_display`,S(`furi.display`),e.furigana_display??`show`,gz)}
            ${Sz(`furigana_size`,S(`furi.size`),String(e.furigana_size??.65),_z)}
            ${xz(`furigana_auto`,S(`furi.auto`),!!e.furigana_auto)}
            <span class="pg-pset-hint">${S(`furi.autoHint`)}</span>`)}

        ${bz(S(`set.panelSection`),M`
            <label class="pg-pset-row">
                <span class="pg-pset-label">${S(`pnl.set.theme`)}</span>
                <select class="text_pole pg-pset-select" data-setting="panel_theme">${(_.theme?[{value:`app`,label:`set.themeApp`},...vz]:vz).map(e=>M`
                    <option value="${e.value}" ${e.value===t&&M`selected`}>${yz(e)}</option>`)}
                </select>
            </label>
            ${xz(`panel_floating`,S(`pnl.set.floating`),!!e.panel_floating)}
            ${Cz(`panel_bg_image`,S(`pnl.set.bgUrl`),e.panel_bg_image??``,S(`pnl.set.bgUrlPh`))}`)}

        <footer class="pg-pset-footer">
            <button class="pg-link-btn" data-action="licenses">${S(`lic.link`)}</button>
            <button class="pg-link-btn" data-action="diagnostics">${S(`diag.link`)}</button>
        </footer>
    </div>`}async function eB(e,t,n){await b(e)&&(await n(),y(`${t} ✓`))}async function tB(e,t){let n=e.innerHTML;e.disabled=!0,e.setAttribute(`aria-busy`,`true`),e.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i>`;let r=e.closest(`.pg-pset`)?.querySelector(`.pg-io-progress`),i=(e,t)=>{r&&t&&(r.textContent=S(`pnl.set.mediaProgress`,{done:e.toLocaleString(),total:t.toLocaleString()}),r.hidden=!1)};try{await t(i)}catch(e){console.error(`[Polyglot] export failed`,e),y(S(`pnl.set.exportFailed`,{err:e instanceof Error?e.message:String(e)}),`err`,8e3)}finally{r&&(r.hidden=!0),e.disabled=!1,e.removeAttribute(`aria-busy`),e.innerHTML=n}}function nB(){let e=new Set(H().map(e=>e.word)),t=B();for(let n of t)if(e.has(n.word)){for(let e of ho)delete n[e];delete n.known,n.srs_reset_at=Date.now()}V(t)}var rB=1e3;async function iB(e){let t=H();t.length?t.length>rB&&!await b(S(`pnl.set.pdfLarge`,{n:t.length,pages:t.length*2}))||await tB(e,async()=>vj(t,uj(t,await Sr()))):y(S(`wb.noExport`),`warn`)}async function aB(e){let t=H();t.length?await tB(e,async e=>{let n=await oN(t,fp(),T(),e);y([S(`pnl.set.apkgDone`,{n:n.words,m:n.media}),n.missing?S(`pnl.set.apkgMissing`,{n:n.missing}):``].filter(Boolean).join(` `),n.missing?`warn`:`info`,4e3)}):y(S(`wb.noExport`),`warn`)}var oB={import:()=>g7(),csv:()=>function(e){e.length?td(vp(e),`Polyglot_Wordbook.csv`):y(S(`wb.noExport`),`warn`)}(H()),backup:(e,t)=>tB(t,async e=>{await o4(!1,e)}),pdf:(e,t)=>iB(t),apkg:(e,t)=>aB(t),reanalyse:function(e,t){let n=e.querySelector(`.pg-reanalysis-bar`);n&&function(e,t){return wm({bar:e,onBusy:t,onDone:m7})}(n,e=>{t.textContent=e?S(`wb.reanalysing`):`✨ ${S(`wb.reanalyse`)}`})},licenses:()=>uz(),diagnostics:()=>pz(),"reset-srs":()=>eB(S(`pnl.set.resetSrsConfirm`),S(`pnl.set.resetSrs`),nB),"clear-conj":()=>eB(S(`pnl.set.clearConjConfirm`),S(`pnl.set.clearConj`),dp),"clear-chat":()=>eB(S(`pnl.set.clearChatConfirm`),S(`pnl.set.clearChat`),yL),"adopt-lang":async(e,t)=>{let n=Sf();await b(S(`pnl.set.adoptLangConfirm`,{n,lang:T()}),{yes:S(`pnl.set.adoptLangYes`),no:S(`wb.editCancel`)})&&(y(S(`pnl.set.adoptLangDone`,{n:function(){let e=bf(),t=B(),n=t.filter(t=>!ro(t).length&&co(t,e)).length;return n&&V(t),n}(),lang:T()}),`info`,3e3),t.remove(),p7())}},sB={panel_theme:sR,furigana_display:oF,furigana_size:()=>{oF(),sF()},panel_bg_image:sR,panel_floating:e=>{let t=iR();t&&lR(t,!!e)},wordbook_lang_only:()=>p7(),wordbook_hide_known:()=>p7(),voice_provider:()=>document.dispatchEvent(new CustomEvent(`pg:line-voice-toggle`,{detail:{on:x().line_voice!==!1}}))};function cB(e){if(e instanceof HTMLInputElement&&e.type===`checkbox`)return e.checked;if(e.dataset.setting===`furigana_size`)return Number(e.value);if(e instanceof HTMLInputElement&&e.type===`number`){let t=e.value.trim()===``?NaN:Math.round(Number(e.value));return Number.isFinite(t)?Math.min(Math.max(t,0),999):20}return e.dataset.setting===`panel_bg_image`?e.value.trim():e.value}function lB(){let e=document.createElement(`div`);e.className=`pg-box-pane`,N(e,Ez(x()));let t=e.querySelector(`.pg-pset-chats`);t&&hR(t),e.addEventListener(`click`,t=>{let n=t.target.closest(`button[data-action]`);n&&oB[n.dataset.action??``]?.(e,n)});let n=e=>{let t=e.target.closest(`[data-setting]`),n=t?.dataset.setting;if(!t||!n)return;let r=cB(t);gt({[n]:r}),sB[n]?.(r)},r=e=>[`text`,`password`].includes(e.target.type);return e.addEventListener(`input`,e=>{r(e)&&n(e)}),e.addEventListener(`change`,e=>{r(e)||n(e)}),sz(e),e.querySelector(`.pg-scope-check`)?.addEventListener(`change`,e=>{gt({wordbook_scope:e.target.checked?`chat`:`all`}),p7()}),e}var uB=[`wordbook`,`learn`,`settings`],dB=null,fB=null;function pB(e,t){let n=e.querySelector(`.pg-nav-tab[data-tab-id="${t}"]`);n&&!n.classList.contains(`active`)&&n.click()}function mB(e=`learn`,t=null){let n=document.getElementById(rR);if(n){if(!t){pB(n,e);return}dB?dB.showDetail(t):fB=t,e===`learn`&&pB(n,`learn`);return}fB=t;let r=ne([{name:S(`tab.wordbook`),id:`wordbook`,render:()=>{let e=Object.assign(document.createElement(`div`),{className:`pg-box-pane`});return d7(e),e},onShow:h7},{name:S(`tab.learn`),id:`learn`,render:()=>(dB?.dispose(),dB=new aj(fB,{lookup:e=>_B(e),save:_7,ignore:e=>{tp(e),p7()}}),fB=null,dB.el),onShow:()=>dB?.refresh(),onHide:_x},{name:S(`tab.settings`),id:`settings`,render:lB}],t?`learn`:e);o(r,{panelId:nR,extra:`pg-sidebar`,onDismiss:()=>{vB(),_x(),J=null,dB?.dispose(),fB=dB=null}}),sR(),requestAnimationFrame(sR),setTimeout(sR,80),aR()||requestAnimationFrame(()=>{let e=iR();e&&x().panel_floating&&lR(e,!0)})}var hB=null;function gB(e,t){fB===e&&(fB=t),dB?.replaceDetail(e,t)}async function _B(e,n=``){hB?.abort();let r=new AbortController;hB=r;let i={type:`loading`,word:e};mB(`learn`,i);try{let a=tn(T()),{data:o}=await _e.json({prompt:nn(e,n,T(),x().cefr_level,w()),signal:r.signal,accept:t,missing:e=>[...m(e,a),...Array.isArray(e.word_family)?[]:[`word_family`]]}),s=ee(o,a);s.word_family=(Array.isArray(o.word_family)?o.word_family:[]).filter(e=>typeof e?.form==`string`&&e.form.trim()),r.signal.aborted||gB(i,{type:`word`,data:{...s,word:s.word||e}})}catch(t){r.signal.aborted||gB(i,{type:`error`,word:e,message:t instanceof Error?t.message:String(t)})}finally{hB===r&&(hB=null)}}function vB(){hB?.abort(),hB=null}var yB=200,bB={above:44,below:8,margin:4},xB=null;function SB(){xB?.remove(),xB=null}function CB(e){let t=e.getRangeAt(0),n=dn(t.startContainer);if(!n)return``;let r=j(n),i=sr(e).trim(),a=or(n,t.startContainer,t.startOffset);return a<0&&(a=r.indexOf(i)),a<0?r.slice(0,yB):un(r,a,a+i.length)}function wB(e,t,n){let r=e.offsetWidth,i=t.left+scrollX+t.width/2;e.style.left=`${Math.max(bB.margin+scrollX,Math.min(i-r/2,scrollX+innerWidth-r-bB.margin))}px`;let a=t.top+scrollY-bB.above,o=t.bottom+scrollY+bB.below;e.style.top=`${n||a<scrollY+bB.margin?o:a}px`}function TB(e,t,n){let r=sr(e).trim(),i=CB(e),a=e.getRangeAt(0).cloneRange(),o=a.getBoundingClientRect();SB(),xB=Object.assign(document.createElement(`div`),{className:`pg-sel-tooltip`}),N(xB,M`
        <button class="pg-sel-btn" data-sel="lookup"><i class="fa-solid fa-magnifying-glass"></i> ${S(`tap.lookUp`)}</button>
        ${t&&n.canTranslate(a)&&M`
        <button class="pg-sel-btn" data-sel="translate"><i class="fa-solid fa-language"></i> ${S(`tap.translate`)}</button>`}`),xB.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sel]`)?.dataset.sel;t&&(e.stopPropagation(),SB(),getSelection()?.removeAllRanges(),t===`translate`?n.translate(a):_B(r,i))}),document.body.appendChild(xB);let s=xB;requestAnimationFrame(()=>wB(s,o,t))}function EB(e){let t=t=>{xB?.contains(t.target)||(document.querySelector(D.chat)?.contains(t.target)?setTimeout(()=>{let n=getSelection(),r=n?sr(n).trim():``;!n?.rangeCount||!r||r.length>yB?SB():TB(n,t.type===`touchend`,e)},ot.tooltipShow):SB())},n=e=>{xB&&!xB.contains(e.target)&&SB()};document.addEventListener(`mouseup`,t),document.addEventListener(`mousedown`,n),document.addEventListener(`touchend`,t,{passive:!0}),document.addEventListener(`touchstart`,n,{passive:!0});let r=!1,i=()=>{let e=document.querySelector(D.chat);e&&!r&&(e.addEventListener(`scroll`,SB,{passive:!0}),r=!0)};i(),setTimeout(i,ot.menuReattach)}var eV=3,tV=800,nV=new Map;function rV(e,t){let n=null,r=0;if(document.caretRangeFromPoint){let i=document.caretRangeFromPoint(e,t);i&&(n=i.startContainer,r=i.startOffset)}else if(document.caretPositionFromPoint){let i=document.caretPositionFromPoint(e,t);i&&(n=i.offsetNode,r=i.offset)}let i=n instanceof Element?n:n?.parentElement,a=i?.closest(D.aiMes);return!n||!a||i?.closest(`.pg-clickable-word, .pg-tap-bubble, .pg-para-trans`)?null:{node:n,offset:r,mesId:k(a)??``}}function iV({node:e,offset:t}){let n=dn(e);if(!n)return null;let r=j(n),i=or(n,e,t),a=n.querySelector(`.pg-dlg`)?lf(n,r).find(e=>i>=e.start&&i<e.end):void 0,o=a?r.slice(a.start,a.end).trim():un(r,Math.max(0,i));if(o.length<eV)return null;let s=e;for(;s&&s.parentNode!==n;)s=s.parentNode;return{textEl:n,anchorEl:s instanceof HTMLElement?s:null,sentence:o}}var aV=e=>typeof e==`string`?e:``,oV=e=>(Array.isArray(e)?e:[]).filter(e=>C(e)&&typeof e.form==`string`&&!!e.form.trim()).map(e=>({form:e.form,base:aV(e.base)||e.form,meaning:aV(e.meaning),...typeof e.level==`string`&&{level:e.level},...typeof e.reading==`string`&&{reading:e.reading}})),sV=e=>C(e)&&typeof e.translation==`string`?{translation:e.translation,...typeof e.literal==`string`&&{literal:e.literal},key_verbs:oV(e.key_verbs)}:null,cV=new Map,lV=300;async function uV(e,t){let n=`${T()} ${w()} ${e.sentence}`;if(nV.get(t)?.abort(),!d9(e,{kind:`loading`}))return;let r=cV.get(n);if(r){d9(e,{kind:`result`,result:r});return}let i=new AbortController;nV.set(t,i);try{let{data:t}=await _e.json({prompt:rn(e.sentence,T(),w()),signal:i.signal,accept:sV});cV.size>=lV&&cV.delete(cV.keys().next().value),cV.set(n,t),i.signal.aborted||d9(e,{kind:`result`,result:t})}catch(t){i.signal.aborted||d9(e,{kind:`error`,message:t instanceof Error?t.message:String(t)})}finally{nV.get(t)===i&&nV.delete(t)}}async function dV(e){let t=iV(e);t&&await uV(t,e.mesId)}var fV=e=>!!document.querySelector(D.chat)?.contains(e),pV=-1/0;function mV(e){if(performance.now()-pV<tV||!fV(e.target))return;let t=rV(e.clientX,e.clientY);t&&(getSelection()?.removeAllRanges(),SB(),dV(t))}function hV(e){e.target.closest(`.pg-tap-bubble, #pg-box-pg-learning-panel, .pg-conj-overlay`)||vV()}function gV(e){let t=(e.startContainer instanceof Element?e.startContainer:e.startContainer.parentElement)?.closest(D.aiMes);t&&dV({node:e.startContainer,offset:e.startOffset,mesId:k(t)??``})}function _V(){document.addEventListener(`touchstart`,()=>{pV=performance.now()},{passive:!0,capture:!0}),document.addEventListener(`dblclick`,mV),document.addEventListener(`click`,hV);let e=e=>!!(e instanceof Element?e:e.parentElement)?.closest(En);EB({translate:gV,canTranslate:t=>!e(t.startContainer)&&!!dn(t.startContainer)?.closest(D.aiMes)})}function vV(e=null){e?nV.get(e)?.abort():yV();let t=e?`${cn(e)} `:``;document.querySelectorAll(`${t}.pg-tap-bubble`).forEach(u9)}function yV(){nV.forEach(e=>e.abort()),nV.clear()}var bV=new Set([`PRE`,`TABLE`,`HR`,`SCRIPT`,`STYLE`,`TEMPLATE`,`IFRAME`,`svg`]),xV=new Set([`P`,`H1`,`H2`,`H3`,`H4`,`H5`,`H6`,`DT`,`SUMMARY`]);function SV(e,t){let n=``,r=e=>{e instanceof Text?t.has(e)||(n+=e.data):e instanceof Element&&!er(e)&&(e.tagName===`BR`?n+=`
`:e.childNodes.forEach(r))};return e.forEach(r),n.replace(/[ \t\u00a0]+/g,` `).replace(/ *\n */g,`
`).trim()}var CV=e=>e instanceof Element&&e.tagName===`BR`,wV=e=>e instanceof Text&&!e.data.trim();function TV(e){let t=e.nextSibling;for(;t&&wV(t);)t=t.nextSibling;return t}function EV(e,t=new Set){let n=[],r=i=>{let a=[],o=[],s=!1,c=()=>{let e=o.length?SV(o,t):``;if(e){let t={text:e,key:A(e),place:()=>{}};a.push({paragraph:t,nodes:o}),n.push(t)}o=[]};for(let e of[...i.childNodes]){if(e instanceof Element){if(er(e)||bV.has(e.tagName)){c();continue}if(nr.has(e.tagName)||e.querySelector(rr)){c(),s=!0,r(e);continue}if(CV(e)&&CV(TV(e))){c();continue}}o.push(e)}c();let l=a.length===1&&!s&&i!==e&&xV.has(i.tagName);for(let{paragraph:e,nodes:t}of a){let n=[...t].reverse().find(e=>!CV(e)&&!wV(e))??t[t.length-1];e.place=e=>{l?i.after(e):n.parentNode?.insertBefore(e,n.nextSibling)}}};return r(e),n}var eH=`pg-para-trans`,tH=`pg-para-btn`,nH=Er(E.translations),rH=6,iH=new Map,Q=new Map,aH=new Map,oH=()=>(x().para_translate??`button`)!==`off`;function sH(e){let t=Object.assign(document.createElement(`span`),{className:`pg-para-redo fa-solid fa-rotate-right`,title:S(`para.redo`),role:`button`,tabIndex:0});return t.addEventListener(`click`,n=>{n.stopPropagation(),e(t)}),t.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t.click())}),t}function cH(e,t,n){let r=EV(e,cf(e)),i=new Map(t.p.map(e=>[e.k,e])),a=r.length===t.p.length,o=null;r.forEach((e,n)=>{let r=i.get(e.key)??(a?t.p[n]:void 0);r?.t&&(o=function(e){let t=Object.assign(document.createElement(`div`),{className:`${eH} ${pN}`});return e.t.split(`
`).forEach((e,n)=>{n&&t.append(document.createElement(`br`)),t.append(e)}),e.n&&t.append(Object.assign(document.createElement(`div`),{className:`pg-para-note`,textContent:e.n})),t}(r),e.place(o))}),o&&n&&o.append(sH(n))}function lH(e){e.querySelectorAll(`.${eH}`).forEach(e=>e.remove())}var uH=e=>C(e)&&typeof e.k==`string`&&typeof e.t==`string`&&(e.n===void 0||typeof e.n==`string`),dH=e=>C(e)&&typeof e.h==`string`&&Array.isArray(e.p)&&e.p.every(uH),fH=e=>wt(nH.get()?.[e]).filter(dH);function pH(e,t){let n=A(j(t));return fH(e).find(e=>e.h===n)}function mH(e,t){nH.set({...nH.get(),[e]:ce(fH(e),t,rH)},!0)}var hH=e=>document.querySelector(cn(e))?.querySelector(`.${tH}`);function gH(e,t){iH.set(e,t),Z(e,`translation`,{draw:e=>cH(e,t,TH),strip:lH}),hH(e)?.classList.add(`pg-btn-active`)}function _H(e){Z(e,`translation`,null),iH.delete(e),hH(e)?.classList.remove(`pg-btn-active`)}function vH(){document.querySelectorAll(`.${tH}`).forEach(e=>{let t=k(e);e.classList.toggle(`pg-btn-active`,!!t&&iH.has(t))})}var yH=/<([tn])\s+i\s*=\s*["']?(\d+)["']?[^>]*>([\s\S]*?)<\/\1\s*>/g;function bH(e,t){let n=new Map,r=new Map;for(let[,i,a,o]of e.matchAll(yH)){let e=Number(a),s=o.trim(),c=i===`t`?n:r;e<t&&s&&!c.has(e)&&c.set(e,s)}return[...n].sort(([e],[t])=>e-t).map(([e,t])=>({i:e,text:t,note:r.get(e)??``}))}var xH=2;function SH(e){let t=v(),n=Number(e),r=t.chat??[],i=e=>r[e]?.name||(r[e]?.is_user?t.name1:t.name2)||`?`,a=[];for(let e=n-1;e>=0&&a.length<xH;e--){let t=r[e],n=t&&!t.is_system&&typeof t.mes==`string`?df(t.mes,x()):``;n&&a.unshift(`${i(e)}: ${n}`)}let o=``;for(let e=n-1;e>=0&&!o;e--){let t=fH(String(e)),n=t.length?O(String(e)):null,r=n?t.find(e=>e.h===A(j(n))):t.at(-1);r?.p.length&&(o=`${i(e)}: ${r.p.map(e=>e.t).join(`

`)}`)}return{charName:t.name2,userName:t.name1,before:a,lastTranslation:o,wishes:x().para_translate_wishes}}async function CH(e,t){let n=O(e);if(!n||Q.has(e))return;let r=EV(n,cf(n));if(!r.length){t||y(S(`para.nothing`),`info`,3e3);return}let i=P(),a=A(j(n)),o=new AbortController;Q.set(e,o),aH.set(o,a);let s=()=>[...Q].find(([,e])=>e===o)?.[0]??e;hH(s())?.classList.add(`pg-btn-busy`),uF(o,()=>o.abort(),S(`para.translating`));try{let{system:t,user:n}=dN(r.map(e=>e.text),T(),w(),SH(e)),c=await be(t,n,o.signal),l=bH(c.text,r.length);if(!l.length)throw p(`ai`,`Paragraph translation: no <t> tags${c.truncated?` (cut off)`:``}. Reply: ${c.text.slice(0,300)}`),Error(S(c.truncated?`para.cut`:`para.unreadable`));if(o.signal.aborted||i!==P())return;let u=wH(a,s());if(!u){y(S(`para.changed`),`info`,3500);return}let d=new Map(l.map(e=>[e.i,e])),f={h:a,p:r.flatMap((e,t)=>{let n=d.get(t);return n?[{k:e.key,t:n.text,...n.note&&{n:n.note}}]:[]})};gH(u,f),mH(u,f),f.p.length<r.length&&y(S(c.truncated?`para.cut`:`para.partial`),`warn`,5e3)}catch(e){if(o.signal.aborted)return;console.error(`[Polyglot] Paragraph translation error:`,e),y(S(`para.error`,{msg:e instanceof Error?e.message:String(e)}),`err`,3500)}finally{let e=s();Q.get(e)===o&&Q.delete(e),aH.delete(o),Q.has(e)||hH(e)?.classList.remove(`pg-btn-busy`),dF(o)}}function wH(e,t){let n=O(t);if(n&&A(j(n))===e)return t;for(let[t,n]of ar())if(n===e&&O(t)?.closest(D.aiMes))return t;return null}function TH(e){let t=k(e);t&&!Q.has(t)&&CH(t,!1)}function EH(e){if(!oH())return;let t=Q.get(e);if(t){t.abort();return}let n=O(e);if(!n)return;let r=iH.get(e);if(r){_H(e),mH(e,{...r,hidden:!0});return}let i=pH(e,n);if(i){let t={h:i.h,p:i.p};gH(e,t),mH(e,t)}else CH(e,!1)}function eU(e,t){if(x().para_translate!==`auto`||t===`history`||Q.has(e))return;let n=O(e),r=v().chat??[];n&&n.closest(D.aiMes)&&Number(e)===r.length-1&&(pH(e,n)||CH(e,!0))}function tU(){oH()?document.querySelectorAll(D.aiMes).forEach(e=>{let t=e.querySelector(D.extraMesButtons);if(!t||e.querySelector(`.${tH}`))return;let n=Object.assign(document.createElement(`div`),{className:`mes_button ${tH} fa-solid fa-language interactable`,title:S(`para.button`),tabIndex:0});n.addEventListener(`click`,()=>{let t=k(e);t&&EH(t)});let r=t.querySelector(`.pg-annotate-btn`);r?r.after(n):t.prepend(n);let i=k(e);i&&iH.has(i)&&n.classList.add(`pg-btn-active`)}):document.querySelectorAll(`.${tH}`).forEach(e=>e.remove())}function nU(){EN();for(let e of[...iH.keys()])CN(e,`translation`)||iH.delete(e);if(!oH())vH();else{for(let[e,t]of iH){let n=O(e);n&&t.h!==A(j(n))&&_H(e)}for(let e of Object.keys(nH.get()??{})){if(iH.has(e))continue;let t=O(e),n=t&&pH(e,t);n&&!n.hidden&&gH(e,n)}vH()}}function rU(){tP(`translation`,Object.keys(nH.get()??{}),nU)}function iU(){TN(`translation`),iH.clear(),document.querySelectorAll(`.${eH}`).forEach(e=>e.remove()),sN(nH);let e=ar(),t=[...Q].sort(([t,n],[r,i])=>Number(e.get(r)===aH.get(i))-Number(e.get(t)===aH.get(n)));Q.clear();for(let[n,r]of t){let t=aH.get(r),i=e.get(n)===t?n:[...e].find(([e,n])=>n===t&&!Q.has(e)&&O(e)?.closest(D.aiMes))?.[0];i===void 0||Q.has(i)?r.abort():Q.set(i,r)}}var aU={min:500,max:1e5,step:500,fallback:4e3},oU=`__custom__`,sU=[[`English`,`🇺🇸`,`en`],[`Spanish`,`🇪🇸`,`es`],[`Japanese`,`🇯🇵`,`ja`],[`Italian`,`🇮🇹`,`it`],[`French`,`🇫🇷`,`fr`],[`German`,`🇩🇪`,`de`],[`Chinese`,`🇨🇳`,`zh`],[`Korean`,`🇰🇷`,`ko`]],cU=[[`en`,`🇺🇸`,`en`],[`es`,`🇪🇸`,`es`],[`it`,`🇮🇹`,`it`],[`ko`,`🇰🇷`,`ko`]];function lU(e,t){let n=new Intl.DisplayNames([ut()],{type:`language`}),r=e=>{let t=n.of(e)??e;return t[0].toUpperCase()+t.slice(1)};return[...e.map(([e,t,n])=>[e,`${t} ${r(n)}`]),[t,`✏️ ${S(`set.custom`)}`]]}var uU=[..._.ai?[[`host`,``]]:[],..._.stConnection?[[`st`,``],[`profile`,``]]:[],...e.filter(e=>_.stConnection||e.id!==`vertexai`).map(e=>[e.id,e.label]),[`custom`,``]],dU=(e,t)=>M`${e.map(([e,n])=>M`<option value="${e}" ${e===t&&M`selected`}>${n}</option>`)}`,$=(e,t)=>M`
    <div class="flex-container flexGap5 pg-set-field"><label>${e}</label>${t}</div>`,fU=(e,t,n,r)=>M`
    <input type="text" class="text_pole" data-setting="${e}" data-trim value="${t}" placeholder="${n}" autocomplete="off" spellcheck="false" ${r}>`,pU=(e,t,n,r)=>M`
    <label class="checkbox_label" title="${r}"><input type="checkbox" data-setting="${e}" ${t&&M`checked`}><span>${n}</span></label>`;function mU(e){return M`
        <div class="pg-set-field"><b>${S(`set.skipHead`)}</b></div>
        <div class="flex-container flexGap5 pg-set-field">
            ${pU(`skip_names`,e.skip_names,S(`set.skipNames`),S(`set.skipNamesHint`))}
            ${pU(`skip_blocks`,e.skip_blocks,S(`set.skipBlocks`),S(`set.skipBlocksHint`))}
            ${pU(`skip_brackets`,e.skip_brackets,S(`set.skipBrackets`),S(`set.skipBracketsHint`))}
        </div>
        ${$(S(`set.skipTags`),fU(`skip_tags`,e.skip_tags,`status, info`,M`title="${S(`set.skipTagsHint`)}"`))}
        ${$(S(`set.skipWords`),fU(`skip_words`,e.skip_words,S(`set.skipWordsPh`)))}
        <div class="pg-set-field">
            <div class="menu_button pg-skip-preview-btn">${S(`set.skipPreview`)}</div>
        </div>
        <div class="pg-skip-preview" hidden></div>`}function hU(e){let t=e.querySelector(`.pg-skip-preview`);if(!t)return;t.hidden=!1;let n=[...document.querySelectorAll(`${D.aiMes} ${D.mesText}`)].pop(),r=hf(),i=r.length?M`<div class="pg-skip-preview-names">${S(`set.skipPreviewNames`,{list:r.join(`, `)})}</div>`:M``;if(!n){N(t,M`<div>${S(`set.skipPreviewNone`)}</div>${i}`);return}let a=uf(n,!!x().dialogue_only);N(t,M`
        <div>${S(`set.skipPreviewCount`,{n:a.skipped.length})}</div>
        <div class="pg-skip-preview-text">${a.text}</div>
        ${i}`)}function gU(e){let t=!!(e.route_chat_source||e.route_model);return M`
        <div class="pg-st-info-box">
            <span class="pg-st-info-icon">🔗</span>
            <span class="pg-st-info-text pg-st-live"></span>
        </div>
        <label class="pg-set-override-toggle">
            <input type="checkbox" class="pg-st-override" ${t&&M`checked`}> ${S(`set.stAdvanced`)}
        </label>
        <div class="pg-st-override-rows" ${!t&&M`hidden`}>
            ${$(S(`set.source`),fU(`route_chat_source`,e.route_chat_source,S(`set.sourcePh`)))}
            ${$(S(`set.model`),fU(`route_model`,e.route_model,S(`set.stModelPh`)))}
        </div>`}function _U(e){let t=pt();return M`
        ${!t.some(t=>t.id===e)&&M`<option value="" selected disabled>${S(`set.profilePick`)}</option>`}
        ${dU(t.map(e=>[e.id,it(e)]),e)}`}async function vU(e){let t=await _.ai?.connections().catch(()=>[])??[],n=x().host_connection;N(e,M`
        <option value="">${S(`set.hostCurrent`)}</option>
        ${n&&!t.some(e=>e.id===n)&&M`<option value="${n}">${S(`set.hostGone`)}</option>`}
        ${dU(t.map(e=>[e.id,e.label]),n)}`),e.value=n}function yU(e){let t=ye(e.provider)?.models??[],n=!!e.model&&!t.includes(e.model);return M`
        ${_.ownKeys&&$(S(`set.apiKey`),M`<input type="password" class="text_pole pg-api-key pg-own-key" placeholder="${S(`set.ownKeyPh`)}" autocomplete="off">`)}
        ${$(S(`set.model`),M`
            <select class="text_pole pg-model-select">
                ${dU(t.map(e=>[e,e]),n?oU:e.model)}
                <option value="${oU}" ${n&&M`selected`}>${S(`set.modelManual`)}</option>
            </select>`)}
        <div class="pg-model-manual" ${!n&&M`hidden`}>
            ${fU(`model`,n?e.model:``,S(`set.modelPh`),M`data-remember-model`)}
        </div>`}var bU=e=>e===`host`?S(`set.hostOption`,{name:_.ai?.name??``}):e===`custom`?`⚙️ ${S(`set.custom`)}`:S(e===`profile`?`set.profileOption`:`set.stDefault`);function xU(e){return e.provider===`host`?M`
        ${$(S(`set.hostConnection`),M`
            <select class="text_pole pg-host-select" data-setting="host_connection">
                <option value="" ${!e.host_connection&&M`selected`}>${S(`set.hostCurrent`)}</option>
                ${e.host_connection&&M`<option value="${e.host_connection}" selected>${e.host_connection}</option>`}
            </select>`)}`:e.provider===`st`?gU(e):e.provider===`profile`?function(e){return pt().length?M`
        ${$(S(`set.profile`),M`<select class="text_pole pg-profile-select" data-setting="profile_id">${_U(e.profile_id)}</select>`)}`:M`
            <div class="pg-st-info-box">
                <span class="pg-st-info-icon">🔌</span>
                <span class="pg-st-info-text">${S(`set.profileNone`)}</span>
            </div>
            <div class="pg-set-field"><div class="menu_button pg-profile-recheck">${S(`set.profileRecheck`)}</div></div>`}(e):e.provider===`custom`?M`
        ${$(`Base URL`,fU(`ext_base_url`,e.ext_base_url,`https://...`))}
        ${$(S(`set.apiKey`),M`<input type="password" class="text_pole pg-api-key" data-setting="ext_api_key" data-trim placeholder="sk-..." autocomplete="off">`)}
        ${$(S(`set.model`),fU(`model`,e.model,S(`set.modelName`)))}`:ye(e.provider)?yU(e):M``}function SU(e){let t=e.querySelector(`.pg-st-live`);if(!t)return;let n=x(),r=v().chatCompletionSettings??{},i=r.chat_completion_source||S(`set.none`),a=r[le.get(i)||`model`]||r.model||``;N(t,n.route_chat_source||n.route_model?M`${S(`set.active`)}: <b>${n.route_chat_source||i}</b> / <b>${n.route_model||a||S(`set.default`)}</b>
               <span class="pg-st-override-note">${S(`set.advOverrideActive`)}</span>`:M`${S(`set.stLive`)}: <b>${i}</b>${a&&M` / <b>${a}</b>`}`)}function CU(e){let t=e.querySelector(`.pg-provider-detail`);if(!t)return;N(t,xU(x()));let n=t.querySelector(`.pg-api-key`);n&&(n.value=n.matches(`.pg-own-key`)?x().own_keys?.[x().provider]??``:x().ext_api_key);let r=t.querySelector(`.pg-host-select`);r&&vU(r),SU(e)}function wU(e){return M`
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>🌐 Polyglot</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content" style="display:none;">
                <div class="flex-container flexGap5 pg-set-field">
                    <label class="checkbox_label"><input type="checkbox" data-setting="enabled_checker" ${e.enabled_checker&&M`checked`}><span>${S(`set.checker`)}</span></label>
                    <label class="checkbox_label"><input type="checkbox" data-setting="enabled_annotator" ${e.enabled_annotator&&M`checked`}><span>${S(`set.aiStudy`)}</span></label>
                    <label class="checkbox_label" title="${S(`set.dialogueOnlyHint`)}"><input type="checkbox" data-setting="dialogue_only" ${e.dialogue_only&&M`checked`}><span>${S(`set.dialogueOnly`)}</span></label>
                    <label class="checkbox_label" title="${S(`set.markSavedHint`)}"><input type="checkbox" data-setting="mark_saved_words" ${e.mark_saved_words!==!1&&M`checked`}><span>${S(`set.markSaved`)}</span></label>
                    <label class="checkbox_label" title="${S(`set.lineVoiceHint`)}"><input type="checkbox" data-setting="line_voice" ${e.line_voice!==!1&&M`checked`}><span>${S(`set.lineVoice`)}</span></label>
                </div>

                ${$(S(`set.targetLang`),M`<select class="text_pole" data-setting="language">${dU(lU(sU,`Custom`),e.language)}</select>`)}
                <div class="pg-set-field pg-lang-custom" ${e.language!==`Custom`&&M`hidden`}>
                    <input type="text" class="text_pole" data-setting="language_custom" value="${e.language_custom}" placeholder="${S(`set.langCustomPh`)}">
                </div>
                <div class="pg-set-field pg-furi-toggle" ${!ae(T())&&M`hidden`}>
                    <label class="checkbox_label" title="${S(`set.furiganaHint`)}">
                        <input type="checkbox" data-setting="furigana_enabled" ${e.furigana_enabled!==!1&&M`checked`}>
                        <span>${S(`set.furigana`)}</span>
                    </label>
                </div>

                ${$(S(`set.explainLang`),M`<select class="text_pole" data-setting="native_lang">${dU(lU(cU,`custom`),e.native_lang)}</select>`)}
                <div class="pg-set-field pg-native-custom" ${e.native_lang!==`custom`&&M`hidden`}>
                    <input type="text" class="text_pole" data-setting="native_lang_custom" value="${e.native_lang_custom??``}" placeholder="${S(`set.nativeLangPh`)}">
                </div>

                ${$(S(`set.cefrLevel`),M`<select class="text_pole" data-setting="cefr_level">${dU(pe.map(e=>[e,e]),e.cefr_level)}</select>`)}

                <hr class="pg-set-divider">
                ${$(S(`set.paraTranslate`),M`<select class="text_pole" data-setting="para_translate" title="${S(`set.paraTranslateHint`)}">${dU([[`off`,S(`set.paraOff`)],[`button`,S(`set.paraButton`)],[`auto`,S(`set.paraAuto`)]],e.para_translate??`button`)}</select>`)}
                <div class="pg-set-field pg-para-wishes" ${e.para_translate===`off`&&M`hidden`}>
                    <label>${S(`set.paraWishes`)}</label>
                    <textarea class="text_pole" rows="3" data-setting="para_translate_wishes" placeholder="${S(`set.paraWishesPh`)}">${e.para_translate_wishes??``}</textarea>
                </div>

                <hr class="pg-set-divider">
                ${mU(e)}

                <hr class="pg-set-divider">
                ${$(S(`set.aiProvider`),M`
                    <select class="text_pole pg-provider-select">${dU(uU.map(([e,t])=>[e,t||bU(e)]),e.provider)}</select>`)}
                <div class="pg-provider-detail"></div>

                <hr class="pg-set-divider">
                <div class="pg-set-field">
                    <label>${S(`set.maxTokens`)} <b class="pg-tokens-display">${e.max_tokens}</b></label>
                    <div class="flex-container flexGap5 pg-tokens-row">
                        <input type="range"  class="pg-tokens" min="${aU.min}" max="${aU.max}" step="${aU.step}" value="${e.max_tokens}">
                        <input type="number" class="text_pole pg-tokens" min="${aU.min}" max="${aU.max}" step="${aU.step}" value="${e.max_tokens}">
                    </div>
                </div>
            </div>
        </div>`}var TU=(e,t,n)=>{let r=e.querySelector(t);r&&(r.hidden=!n)};function EU(e){TU(e,`.pg-furi-toggle`,ae(T())),document.dispatchEvent(new CustomEvent(`pg:language-change`))}var eW;function tW(){clearTimeout(eW),eW=setTimeout(()=>document.dispatchEvent(new CustomEvent(`pg:study-scope-change`)),400)}var nW={enabled_checker:(e,t)=>document.dispatchEvent(new CustomEvent(`pg:checker-toggle`,{detail:{on:t}})),enabled_annotator:(e,t)=>document.dispatchEvent(new CustomEvent(`pg:annotator-toggle`,{detail:{on:t}})),mark_saved_words:(e,t)=>document.dispatchEvent(new CustomEvent(`pg:saved-marks-toggle`,{detail:{on:t}})),line_voice:(e,t)=>document.dispatchEvent(new CustomEvent(`pg:line-voice-toggle`,{detail:{on:t}})),para_translate:(e,t)=>{TU(e,`.pg-para-wishes`,t!==`off`),document.dispatchEvent(new CustomEvent(`pg:para-translate-change`))},language:(e,t,n)=>{TU(e,`.pg-lang-custom`,t===`Custom`),EU(e),t!==n&&dp().then(()=>y(S(`set.langChanged`),`info`,3e3))},language_custom:e=>EU(e),furigana_enabled:()=>document.dispatchEvent(new CustomEvent(`pg:language-change`)),native_lang:(e,t)=>TU(e,`.pg-native-custom`,t===`custom`),skip_names:tW,skip_words:tW,skip_tags:tW,skip_blocks:tW,skip_brackets:tW,route_chat_source:e=>SU(e),route_model:e=>SU(e)};function rW(e){ye(e.provider)&&(e._model_history[e.provider]=e.model)}function iW(e,t){let n=x();ye(n.provider)&&n.model&&(n._model_history[n.provider]=n.model),n.provider=t;let r=ye(t);r&&(n.model=n._model_history[t]||r.defaultModel,rW(n)),ue(),CU(e)}function aW(e,t){let n=t===oU;if(TU(e,`.pg-model-manual`,n),n){e.querySelector(`.pg-model-manual input`)?.focus();return}let r=x();r.model=t,rW(r),ue()}function oW(e,t){let n=Math.max(aU.min,Math.min(aU.max,parseInt(t,10)||aU.fallback));e.querySelectorAll(`.pg-tokens`).forEach(e=>{e.value=String(n)});let r=e.querySelector(`.pg-tokens-display`);r&&(r.textContent=String(n)),x().max_tokens=n,ue()}function sW(e){let t=t=>{let n=t.target;n.dataset.setting?function(e,t){let n=t.dataset.setting,r=x(),i=r[n],a=t instanceof HTMLInputElement&&t.type===`checkbox`?t.checked:`trim`in t.dataset?t.value.trim():t.value;r[n]=a,`rememberModel`in t.dataset&&rW(r),ue(),nW[n]?.(e,a,i)}(e,n):n.matches(`.pg-provider-select`)?iW(e,n.value):n.matches(`.pg-model-select`)?aW(e,n.value):n.matches(`.pg-own-key`)?function(e){let t=x();t.own_keys={...t.own_keys,[t.provider]:e.trim()},ue()}(n.value):n.matches(`.pg-st-override`)&&function(e,t){TU(e,`.pg-st-override-rows`,t),t||(Object.assign(x(),{route_chat_source:``,route_model:``}),ue(),e.querySelectorAll(`.pg-st-override-rows input`).forEach(e=>{e.value=``}),SU(e))}(e,n.checked)};e.addEventListener(`input`,n=>{let r=n.target;r.matches(`.pg-tokens[type="range"]`)?oW(e,r.value):(r.type===`text`||r.type===`password`||r.type===`textarea`)&&t(n)}),e.querySelector(`.pg-skip-preview-btn`)?.addEventListener(`click`,()=>hU(e)),e.addEventListener(`click`,t=>{t.target.closest(`.pg-profile-recheck`)&&CU(e)}),e.addEventListener(`focusin`,e=>{let t=e.target;t.matches(`.pg-profile-select`)&&function(e){N(e,_U(x().profile_id))}(t)}),e.addEventListener(`change`,n=>{let r=n.target;r.matches(`.pg-tokens[type="number"]`)?oW(e,r.value):r.type!==`text`&&r.type!==`password`&&r.type!==`textarea`&&t(n)})}function cW(e,t,n){let r=t.trim()||n.trim(),i=n.trim();return!r||r===e&&(!i||i===e)?null:i&&i!==r?`${r}
---
${i}`:r}var lW=null;async function uW(e){let n=e.getSettings();if(!n.enabled_checker)return;let r=document.querySelector(D.sendTextarea);if(!(r instanceof HTMLTextAreaElement))return;let i=r.value.trim();if(!i)return;lW?.abort();let a=new AbortController;lW=a,e.setWandBusy(!0);try{let{data:o}=await e.ai.json({prompt:lN(i,e.getLang(),n.cefr_level,e.getNativeLang()),signal:a.signal,accept:t,missing:e=>m(e,cN)});if(a.signal.aborted)return;let s=e=>typeof e==`string`?e.trim():``,c=s(o.grammar),l=s(o.natural);if(!c&&!l)return;let u=cW(i,c,l);if(!u){y(S(`chk.looksGood`),`ok`,2e3);return}e.archive({lang:e.langKey(),original:i,grammar:c||l,natural:l,explanation:s(o.explanation)}),r.value.trim()===i?(r.value=u,r.dispatchEvent(new Event(`input`,{bubbles:!0}))):y(S(`chk.changed`,{text:u}),`info`,1e4)}catch(e){if(a.signal.aborted)return;console.error(`[Polyglot] Checker error:`,e),y(`${S(`chk.error`)} (${u(e)})`,`err`,6e3)}finally{lW===a&&(lW=null,e.setWandBusy(!1))}}function dW(e,t){let n=e.replace(/[*_~`]+/g,``);return(typeof Intl.Segmenter==`function`?[...new Intl.Segmenter(t||void 0,{granularity:`sentence`}).segment(n)].map(e=>e.segment):n.split(/(?<=[.!?。！？…]\s*)|\n/)).map(e=>e.replace(/^[\s"“”„«»「」『』]+|[\s"“”„«»「」『』]+$/g,``)).filter(e=>/\p{L}/u.test(e))}var fW=`pg-lines-play-btn`,pW=`pg-line-tools`,mW=`pg-line-save`,hW=`pg-heard`,gW=`pg-playing`,_W=`pg-voice-timbre`,vW=()=>x().line_voice!==!1;function yW(e){let t=j(e);return lf(e,t).map(e=>({text:t.slice(e.start,e.end).trim(),after:e.after})).filter(e=>/\p{L}/u.test(e.text))}function bW(e){let t=e.closest(D.mes),n=k(t),r=n===null?void 0:v().chat?.[Number(n)]?.name;return typeof r==`string`&&r?r:t?.getAttribute(`ch_name`)??void 0}var xW=e=>e?.parentElement?.classList.add(hW),SW=e=>e.replace(/[^\p{L}\p{N}]/gu,``).toLowerCase();function CW(e){let t=dv(`${S(`line.play`)}: ${e}`,t=>{xW(t),uv(t,()=>C0(e,T(),{speaker:bW(t)}))});return t.title=S(`line.play`),t.classList.add(pN),t.addEventListener(`dblclick`,e=>e.stopPropagation()),t}function wW(e,t=!0){e.classList.contains(`pg-saved`)!==t&&(e.classList.toggle(`fa-regular`,!t),e.classList.toggle(`fa-solid`,t),e.classList.toggle(`pg-saved`,t),e.title=S(t?`line.saved`:`line.save`),e.setAttribute(`aria-label`,e.title))}var TW=()=>new Set(B().filter(e=>e.level===`sentence`).map(e=>e.word));function EW(){let e=document.querySelectorAll(`.${mW}`);if(!e.length)return;let t=TW();e.forEach(e=>wW(e,t.has((e.dataset.line??``).slice(0,300))))}function eG(e,t){let n=dv(S(`line.save`),()=>{if(n.classList.contains(`pg-saved`))return;let t=bW(n);_p({word:e.slice(0,300),base_form:``,meaning:``,level:`sentence`,...t&&{speaker:t}},{quiet:!0}),m7(),document.querySelectorAll(`.${mW}`).forEach(t=>{t.dataset.line===e&&wW(t)}),y(S(`line.savedNote`),`info`,3e3)});return n.className=`${mW} fa-regular fa-bookmark`,n.dataset.line=e,t&&wW(n),n.addEventListener(`dblclick`,e=>e.stopPropagation()),n}async function tG(e,t){if(t.classList.contains(gW)){w0();return}let n=k(e),r=n===null?null:O(n);if(!r)return;let i=bW(r),a=yW(r).map(e=>({text:e.text,speaker:i}));t.classList.add(gW);let o=null;try{await tv(Number(n),a,T(),e=>{e>=0?(lv(o=r.querySelectorAll(`.pg-line-play`)[e]??null),xW(o)):cv(o)&&lv(null)})}finally{t.classList.remove(gW)}}function nG(e,t){let n=e?.querySelector(D.extraMesButtons),r=e?.querySelector(`.${fW}`);if(!t){r?.remove();return}if(!n||r)return;let i=Object.assign(document.createElement(`div`),{className:`mes_button ${fW} fa-solid fa-headphones interactable`,title:S(`line.playAll`),tabIndex:0});i.addEventListener(`click`,()=>{e&&tG(e,i)}),n.prepend(i)}var rG={draw:function(e){e.querySelectorAll(`.${pW}`).forEach(e=>e.remove());let t=yW(e);if(!t.length)return;let n=[],r=0;for(let t of tr(e))n.push({node:t,start:r}),r+=t.data.length;let i=TW();for(let e of[...t].reverse()){let t=e.after-1,r=n.find(e=>t>=e.start&&t<e.start+e.node.data.length);if(!r)continue;let a=e.after-r.start;a<r.node.data.length&&r.node.splitText(a);let o=document.createElement(`span`);o.className=`${pW} ${pN}`,o.append(CW(e.text),eG(e.text,i.has(e.text.slice(0,300)))),r.node.after(o)}},strip:function(e){e.querySelectorAll(`.${pW}`).forEach(e=>e.remove()),e.normalize()}},iG=new Map;function aG(e){if(!vW()){oG();return}document.body.classList.toggle(_W,x().voice_provider===`timbre`);let t=e??[...document.querySelectorAll(D.aiMes)].map(e=>k(e)).filter(e=>!!e);for(let e of t){let t=O(e);if(!t||t.closest(D.mes)?.getAttribute(`is_user`)===`true`)continue;let n=yW(t).map(e=>e.text).join(``);nG(t.closest(D.mes),!!n),(iG.get(e)!==n||!CN(e,`voice`)&&n)&&(iG.set(e,n),Z(e,`voice`,n?rG:null))}}function oG(){for(let e of wN(`voice`))Z(e,`voice`,null);document.querySelectorAll(`.${fW}`).forEach(e=>e.remove()),iG.clear()}var sG=`<i class="fa-solid fa-earth-europe"></i>`,cG=`<i class="fa-solid fa-spinner fa-spin"></i>`,lG=()=>({ai:_e,getSettings:x,getLang:T,getNativeLang:w,setWandBusy:dG,langKey:bf,archive:e=>{if(Tk(e),m9(),!x().auto_save_checks)return;let t=function(e,t){return function(e,t,n){let r=dW(e,n),i=dW(t,n),a=r.length===i.length;return i.map((e,t)=>({text:e,...a&&{was:r[t]}})).filter(e=>!r.includes(e.text)&&e.text.length<=300)}(e,t,Em(T())??``).filter(({text:e,was:t})=>_p({word:e,base_form:``,meaning:``,level:`sentence`,...t&&{notes:S(`chk.wrote`,{text:t})}},{quiet:!0})).length}(e.original,e.grammar);t&&(y(S(`chk.saved`,{n:t}),`ok`,3e3),m7())}});function uG(){if(!x().enabled_checker||document.getElementById(`pg-wand-btn`))return;let e=document.querySelector(D.sendBtn);if(!e?.parentNode)return;let t=Object.assign(document.createElement(`div`),{id:`pg-wand-btn`,className:`pg-wand-btn interactable`,title:S(`chk.btnTitle`),tabIndex:0,innerHTML:sG});t.addEventListener(`click`,()=>uW(lG())),e.parentNode.insertBefore(t,e)}function dG(e){let t=document.getElementById(`pg-wand-btn`);t&&(t.innerHTML=e?cG:sG,t.classList.toggle(`pg-wand-busy`,e),t.setAttribute(`aria-busy`,String(e)))}function fG(){if(document.getElementById(`pg-ext-menu-btn`))return;let e=document.querySelector(D.extensionsMenu);if(!e)return;let t=Object.assign(document.createElement(`div`),{id:`pg-ext-menu-btn`,className:`list-group-item flex-container flexGap5 interactable`,title:S(`ext.panelTitle`)}),n=Object.assign(document.createElement(`div`),{className:`fa-solid fa-earth-europe extensionsMenuExtensionButton`}),r=Object.assign(document.createElement(`span`),{textContent:S(`ext.menuLabel`)});t.append(n,r),t.addEventListener(`click`,()=>{(function(){let e=window.$;e?e(D.extensionsMenu).hide():document.querySelector(D.extensionsMenu)?.setAttribute(`hidden`,``)})(),mB()}),e.appendChild(t)}function pG(){uG(),xL(),tU()}async function mG(){hG();let e=await up();e&&(y(S(`wb.migrated`,{n:e}),`info`,4e3),hG())}function hG(){p7(),dB?.refresh()}function gG(e){cI(e),aG(e)}function _G(){hL(),nU(),EP()}function vG(){gL(),iU(),eF()}function yG(e,t){document.addEventListener(e,e=>t(e.detail.on))}(function(e){hI=e})(mB),function(e){mF=e}(mB),function(e){return wl.add(e),()=>wl.delete(e)}(()=>{TF(),cI(),EW()}),function(){let e=document.querySelector(D.extensionsSettings);if(!e||document.getElementById(`pg-settings-panel`))return;let t=Object.assign(document.createElement(`div`),{id:`pg-settings-panel`,className:`extension_container`});N(t,wU(x())),e.appendChild(t),CU(t),sW(t)}(),Sl(m7),Ct.on(me.APP_READY,()=>{(Su??=Cu().finally(()=>{Su=null})).then(()=>{TF(),gG(),setTimeout(()=>gG(),ot.chatSwitch*3),R()===`file`&&mG()}),pG(),fG(),_V(),lr(),document.addEventListener(`click`,e=>{let t=(e.target?.closest?.(`rt`))?.closest(`ruby.pg-ruby[data-pg-span]`);t&&t.closest(D.mesText)&&(e.preventDefault(),e.stopPropagation(),TP(t))},{capture:!0}),oF(),sR(),tP(`annotation`,Object.keys(vI.get()??{}),hL),rU(),tF()}),Ct.on(me.CHARACTER_MESSAGE_RENDERED,(e,t)=>{xL(),tU(),_G(),e!==void 0&&(iF(String(e)),eU(String(e),t),gG([String(e)]),mI(String(e)))}),Ct.on(me.CHAT_CHANGED,function(){_L(),nP(`translation`),Q.forEach(e=>e.abort()),Q.clear(),TN(`translation`),iH.clear(),aF(),oI.clear(),TN(`saved`),iG.clear(),TN(`voice`),pI.clear(),vB(),yV(),vV(),setTimeout(()=>{pG(),hL(),rU(),tF(),gG(),mG()},ot.chatSwitch)}),me.CHAT_RENAMED&&Ct.on(me.CHAT_RENAMED,e=>{let{oldFileName:t,newFileName:n}=e??{};t&&n&&sp(t,n)&&hG()}),Ct.on(me.MESSAGE_SWIPED,e=>{pG(),vL(String(e)),function(e){Q.get(e)?.abort(),Q.delete(e),_H(e)}(String(e)),function(e){mP.get(e)?.abort(),mP.delete(e),xP(e)}(String(e)),_G(),gG([String(e)])}),me.MESSAGE_UPDATED&&Ct.on(me.MESSAGE_UPDATED,()=>{pG(),_G(),gG()}),me.MESSAGE_DELETED&&Ct.on(me.MESSAGE_DELETED,()=>{pG(),vG(),_G(),gG()}),me.MORE_MESSAGES_LOADED&&Ct.on(me.MORE_MESSAGES_LOADED,()=>{xL(),tU(),vG(),_G(),gG()}),pG(),fG(),yG(`pg:checker-toggle`,e=>{e?uG():document.getElementById(`pg-wand-btn`)?.remove()}),document.addEventListener(`pg:language-change`,function(){oF(),hP()?EP():wN(`furigana`).forEach(xP)}),document.addEventListener(`pg:language-change`,p7),document.addEventListener(`pg:study-scope-change`,()=>{EL(),gG()}),yG(`pg:saved-marks-toggle`,e=>e?cI():lI()),function(e){let t=()=>nh()?.on(`line`,e);nh()?t():window.addEventListener(`timbre:ready`,t,{once:!0})}(function({text:e,messageId:t}){let n=SW(e);if(!n||t===void 0)return;let r=[...O(String(t))?.querySelectorAll(`.${mW}`)??[]].map(e=>({el:e,line:SW(e.dataset.line??``)}));xW((r.find(e=>e.line===n)??r.find(e=>e.line.includes(n)))?.el??null)}),yG(`pg:line-voice-toggle`,e=>e?aG():oG()),document.addEventListener(`pg:para-translate-change`,()=>{tU(),x().para_translate===`off`?function(){Q.forEach(e=>e.abort());for(let e of[...iH.keys()])_H(e)}():nU()}),yG(`pg:annotator-toggle`,e=>{e?xL():document.querySelectorAll(`.pg-annotate-btn, .pg-open-btn`).forEach(e=>e.remove())}),_t.addCommandObject(Ce.fromProps({name:`pg-check`,callback:async(e,t)=>{if(!x().enabled_checker)return y(S(`chk.slashOff`),`warn`,4e3),`The input assistant is turned off.`;let n=document.querySelector(D.sendTextarea),r=t?.trim();return r&&n&&(n.value=r,n.dispatchEvent(new Event(`input`,{bubbles:!0}))),n?.value.trim()?(await uW(lG()),`Done.`):(y(S(`chk.slashEmpty`),`info`,4e3),`Nothing to check.`)},helpString:`Polyglot: check and translate a text (same as the 🌍 button), put back in the input box. Example: /pg-check Ciao, come stai? Without text it checks what is in the input box (for Quick Replies and scripts).`,unnamedArgumentList:[de.fromProps({name:`text`,description:`Text to check (defaults to the input box)`,typeList:[nt.STRING],isRequired:!1})]})),_t.addCommandObject(Ce.fromProps({name:`pg-annotate`,callback:async e=>{let t=v(),n=e.mesid?String(e.mesid):String((t.chat?.length??1)-1),r=document.querySelector(cn(n));return r?eR(n)?`Message #${n} is already annotated.`:(await tR(r,n),eR(n)?`Message #${n} annotated.`:`Message #${n} could not be annotated.`):`Message ID ${n} not found.`},helpString:`Polyglot: annotate a message for study. Omit mesid to annotate the last message.`,namedArgumentList:[de.fromProps({name:`mesid`,description:`ID of the message to annotate (defaults to the last message)`,typeList:[nt.NUMBER],isRequired:!1,defaultValue:`{{lastMessageId}}`})]})),_t.addCommandObject(Ce.fromProps({name:`pg-lookup`,callback:async(e,t)=>{let n=t?.trim();return n?(await _B(n),`"${n}" looked up.`):`Please provide a word. Example: /pg-lookup hablar`},helpString:`Polyglot: look up a word and open the learning panel. Example: /pg-lookup hablar`,unnamedArgumentList:[de.fromProps({name:`word`,description:`Word or phrase to look up`,typeList:[nt.STRING],isRequired:!0})]})),_t.addCommandObject(Ce.fromProps({name:`pg-panel`,callback:async e=>{let t=String(e.tab||`learn`);return mB(uB.includes(t)?t:`learn`),`Learning panel opened.`},helpString:`Polyglot: open the learning panel. tab: wordbook | learn | settings`,namedArgumentList:[de.fromProps({name:`tab`,description:`Tab to open (wordbook | learn | settings)`,typeList:[nt.STRING],isRequired:!1,defaultValue:`learn`})]}));