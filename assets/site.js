/* Comment letter tracker site. You should not need to edit this file:
   change site.json, data/classified_letters.csv, methods.md and codebook/ instead. */
var Tracker=(function(){
  function el(t,a,k){var e=document.createElement(t);a=a||{};for(var x in a){if(x==="text")e.textContent=a[x];else if(x==="class")e.className=a[x];else e.setAttribute(x,a[x])}(k||[]).forEach(function(c){e.append(c)});return e}
  function parseCSV(s){var rows=[],row=[],v="",q=false;s=s.replace(/^﻿/,"");
    for(var i=0;i<s.length;i++){var c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){v+='"';i++}else q=false}else v+=c}
      else if(c==='"')q=true;else if(c===","){row.push(v);v=""}else if(c==="\n"){row.push(v);rows.push(row);row=[];v=""}else if(c!=="\r")v+=c}
    if(v!==""||row.length){row.push(v);rows.push(row)}
    var head=(rows.shift()||[]).map(function(h){return h.trim()});
    return {head:head,rows:rows.filter(function(r){return r.some(function(x){return x.trim()!==""})}).map(function(r){var o={};head.forEach(function(h,i){o[h]=(r[i]||"").trim()});return o})}}
  function pretty(h){return h.replace(/_/g," ").replace(/^./,function(c){return c.toUpperCase()})}
  function fail(where,msg){where.replaceChildren(el("p",{class:"err",text:msg}))}
  function header(cfg){document.getElementById("title").textContent=cfg.title;document.title=cfg.title;
    document.getElementById("team").textContent=cfg.team+(cfg.members&&cfg.members.length?" · "+cfg.members.join(" and "):"");
    document.getElementById("foot").textContent="Built by "+cfg.team+" for AMIS 3100H. Letters are public comments on SEC File No. S7-2026-15; each links to its page on sec.gov."}
  function getJSON(u){return fetch(u,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error(u+" ("+r.status+")");return r.json()})}
  function getText(u){return fetch(u,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error(u+" ("+r.status+")");return r.text()})}
  function pct(p){var r=100*p;return((r>99&&r<100)||(r>0&&r<1)?r.toFixed(1):String(Math.round(r)))+"%"}
  function split(v){return v.split(/[;,|]/).map(function(x){return x.trim()}).filter(Boolean)}

  function results(){
    var main=document.querySelector("main");
    getJSON("site.json").then(function(cfg){header(cfg);return getText(cfg.data).then(function(t){draw(cfg,parseCSV(t))})})
      .catch(function(e){fail(main,"The site could not load "+e.message+". Check that site.json and your data file are in the repo and that the file names match.")});
  }
  function draw(cfg,d){
    var R=d.rows,wf=cfg.weight_field,useW=wf&&d.head.indexOf(wf)>=0&&R.every(function(r){return r[wf]!==""&&!isNaN(+r[wf])});
    function w(r){return useW?+r[wf]:1}
    var total=R.reduce(function(a,r){return a+w(r)},0);
    document.getElementById("basis").textContent=useW
      ?"Shares are weighted by the "+wf+" column, so they describe the whole docket, not just the letters in this sample."
      :"Shares are unweighted: they describe the letters in this sample only.";
    var k=[[R.length.toLocaleString(),"letters classified"]];
    if(d.head.indexOf("stance")>=0){var top={};R.forEach(function(r){if(r.stance)top[r.stance]=(top[r.stance]||0)+w(r)});
      var best=Object.keys(top).sort(function(a,b){return top[b]-top[a]})[0];if(best)k.push([pct(top[best]/total),best+(useW?" (weighted)":"")])}
    var mf=(cfg.multi_fields||[]).filter(function(f){return d.head.indexOf(f)>=0});
    if(mf[0]){var n=R.filter(function(r){return split(r[mf[0]]).length}).length;var avg=R.reduce(function(a,r){return a+split(r[mf[0]]).length},0)/Math.max(n,1);k.push([avg.toFixed(1),pretty(mf[0]).toLowerCase()+" per letter, on average"])}
    document.getElementById("kpis").replaceChildren.apply(document.getElementById("kpis"),k.map(function(x){return el("div",{class:"kpi"},[el("b",{text:x[0]}),el("span",{text:x[1]})])}));
    var charts=[];
    (cfg.summary_fields||[]).filter(function(f){return d.head.indexOf(f)>=0}).forEach(function(f){var c={};R.forEach(function(r){var v=r[f]||"(blank)";c[v]=(c[v]||0)+w(r)});charts.push(chart(pretty(f),c,total))});
    mf.forEach(function(f){var c={};R.forEach(function(r){split(r[f]).forEach(function(v){c[v]=(c[v]||0)+w(r)})});charts.push(chart(pretty(f)+" (share of letters making each)",c,total,10))});
    document.getElementById("charts").replaceChildren.apply(document.getElementById("charts"),charts);
    table(cfg,d);
  }
  function chart(title,c,total,max){var keys=Object.keys(c).sort(function(a,b){return c[b]-c[a]});if(max)keys=keys.slice(0,max);
    return el("div",{class:"chart"},[el("h3",{text:title})].concat(keys.map(function(key){var p=total?c[key]/total:0;
      return el("div",{class:"row"},[el("span",{class:"lab",text:key}),el("span",{class:"track"},[el("span",{class:"fill",style:"display:block;width:"+(100*p).toFixed(1)+"%"})]),el("span",{class:"pct",text:pct(p)})])})))}
  function table(cfg,d){
    var hide=["sec_url",cfg.weight_field||""];var cols=d.head.filter(function(h){return hide.indexOf(h)<0});
    var thead=document.querySelector("#tbl thead"),tb=document.querySelector("#tbl tbody");
    thead.replaceChildren(el("tr",{},cols.map(function(h){return el("th",{text:pretty(h)})})));
    var fsel=document.getElementById("f");
    if(d.head.indexOf("stance")>=0){Array.from(new Set(d.rows.map(function(r){return r.stance}).filter(Boolean))).sort().forEach(function(s){fsel.append(el("option",{value:s,text:s}))})}else document.getElementById("filterwrap").hidden=true;
    function render(){var q=document.getElementById("q").value.trim().toLowerCase(),f=fsel.value;
      var rows=d.rows.filter(function(r){return(!f||r.stance===f)&&(!q||cols.some(function(h){return(r[h]||"").toLowerCase().indexOf(q)>=0}))});
      document.getElementById("shown").textContent=rows.length+" of "+d.rows.length+" letters";
      tb.replaceChildren.apply(tb,rows.slice(0,1000).map(function(r){return el("tr",{},cols.map(function(h,i){var v=r[h]||"";
        if(i===0&&/^https:\/\//.test(r.sec_url||""))return el("td",{class:"id"},[el("a",{href:r.sec_url,target:"_blank",rel:"noopener",text:v,title:"Open this letter on sec.gov"})]);
        return el("td",{class:v.length>60?"long":"",text:v})}))}))}
    document.getElementById("q").addEventListener("input",render);fsel.addEventListener("change",render);render();
  }
  function doc(){
    var main=document.getElementById("doc"),f=new URLSearchParams(location.search).get("f")||"methods.md";
    if(!/^[A-Za-z0-9_\/.-]+\.md$/.test(f)||f.indexOf("..")>=0){fail(main,"That page name is not a Markdown file in this repo.");return}
    document.querySelectorAll("nav a").forEach(function(x){if(x.getAttribute("href")==="doc.html?f="+f)x.setAttribute("aria-current","page")});
    getJSON("site.json").then(function(cfg){header(cfg);return getText(f)}).then(function(md){
      if(window.marked)main.innerHTML=window.marked.parse(md);else main.replaceChildren(el("pre",{text:md}));
      var h=main.querySelector("h1");if(h)document.title=h.textContent;
      main.querySelectorAll("a[href]").forEach(function(x){var u=x.getAttribute("href");
        if(/^https?:/.test(u)){x.target="_blank";x.rel="noopener"}
        else if(/\.md(#.*)?$/.test(u)){var base=f.indexOf("/")>=0?f.slice(0,f.lastIndexOf("/")+1):"";x.setAttribute("href","doc.html?f="+base+u)}});
    }).catch(function(e){fail(main,"The site could not load "+e.message+".")});
  }
  return {results:results,doc:doc,parseCSV:parseCSV};
})();
