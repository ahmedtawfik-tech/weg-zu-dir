/* Weg zu dir — verb table audit, 18 December 2026
   Source: German Wiktionary (de.wiktionary.org) verb inflection tables, via the kaikki.org
   German extract (dump 2026-10-30). Every form was compared against every variant Wiktionary
   lists for that slot; only forms Wiktionary does not list at all were changed.
   Load AFTER verbforms-data.js. */
(function(){
var F={
 2035:{"pret":{ihr:"überwiest"}},
 2038:{"pret":{ihr:"vergaßt"}},
 2209:{"pret":{ihr:"last"}},
 2211:{"pres":{ihr:"rechnet"}},
 2224:{"pret":{ihr:"schlosst"}},
 2232:{"pret":{ihr:"saßt"}},
 2319:{"pret":{ihr:"maßt"}},
 2339:{"pres":{ihr:"berechnet"}},
 2413:{"pret":{ihr:"wuchst"}},
 2506:{"pret":{ihr:"entschlosst"}},
 2605:{"pret":{ihr:"hinwiest"}},
 2615:{"pret":{ihr:"nachwiest"}},
 2806:{"pret":{ihr:"bewiest"}},
 2907:{"pret":{ihr:"abschlosst"}},
 3335:{"pres":{ich:"versöhne"}},
 7113:{"pret":{ihr:"beschlosst"}},
 7141:{"pret":{ihr:"genosst"}},
 7149:{"pret":{ihr:"hießt"}},
 7154:{"pret":{ihr:"ließt"}},
 7196:{"pret":{ihr:"verließt"}},
 7207:{"pres":{ihr:"zeichnet"}},
 7255:{"pret":{ihr:"verließt"}},
 9086:{"pp":"geregnet"}
};
var V=window.VERBS||{};
Object.keys(F).forEach(function(k){
  var v=V[k]; if(!v)return; var f=F[k];
  if(f.pres)Object.keys(f.pres).forEach(function(p){v.pres[p]=f.pres[p]});
  if(f.pret)Object.keys(f.pret).forEach(function(p){v.pret[p]=f.pret[p]});
  if(f.pp)v.pp=f.pp;
});
window.VERB_AUDIT_20261218=F;
})();
