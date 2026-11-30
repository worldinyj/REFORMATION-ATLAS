export function buildReviewModel(manifest, payloads, mode) {
 if(mode!=="review" || manifest.can_ship!==false || manifest.can_import_ai_studio!==false) throw Error("review only");
 const requireKey=k=>{if(!payloads[k])throw Error("missing "+k);return payloads[k];};
 const hist=requireKey("history"), vis=requireKey("visual"), learn=requireKey("learning"), routes=requireKey("routes"), source=requireKey("sources");
 const research=[...requireKey("research_early").entries,...requireKey("research_recent").entries,...requireKey("research_embedded").entries];
 const unique=(arr,key)=>{const map=new Map(arr.map(x=>[x[key],x]));if(map.size!==arr.length)throw Error("duplicate "+key);return map;};
 const chapters=unique(hist.units,"id"), visuals=unique(vis.chapters,"chapter_id"), modules=unique(learn.modules,"chapter_id"), researchMap=unique(research,"id"), sourceMap=unique(source.sources,"qualified_id"), assetMap=unique(manifest.records.filter(r=>r.kind==="svg"),"key");
 const levelMap=unique(learn.modules.flatMap(m=>m.level_units),"id");
 const routeMap=unique(routes.routes,"id");
 if(chapters.size!==24||researchMap.size!==170||levelMap.size!==72||assetMap.size!==23||routeMap.size!==8)throw Error("counts");
 function getChapter(id,level="intro") {
  if(!["intro","intermediate","advanced"].includes(level))throw Error("unknown level");
  const c=chapters.get(id);if(!c)return null;
  const v=visuals.get(id),m=modules.get(id);if(!v||!m)throw Error("missing chapter link");
  const related=c.related_research_ids.map(id=>{const r=researchMap.get(id);if(!r)throw Error("missing research "+id);return {id:r.id,title:r.title};});
  const sources=c.source_refs.map(x=>{const s=sourceMap.get(x.qualified_id);if(!s)throw Error("missing source");return s;});
  const map=assetMap.get(v.map_asset_id);if(!map)throw Error("missing map");
  return {id,title:c.title,period:c.period,level,learning:m.level_units.find(x=>x.level===level),bodyMarkdown:level==="intro"?null:c.bodyMarkdown,research:related,sources,visual:v,map_path:map.package_path,review_only:true};
 }
 function getRoute(id){const r=routeMap.get(id);return r?{id,title:r.title,lessons:r.lessons.map(x=>{const l=levelMap.get(x.level_unit_id);if(!l||!chapters.has(x.chapter_id))throw Error("route link");return {...x,level:l.level,title:chapters.get(x.chapter_id).title};})}:null;}
 function getResearch(id){return researchMap.get(id)||null;}
 return {getChapter,getRoute,getResearch,counts:{chapters:chapters.size,research:researchMap.size,levels:levelMap.size,routes:routeMap.size}};
}

export async function loadReviewPackage(baseUrl, mode) {
  if(mode !== 'review') throw Error('review only');
  const root = new URL(baseUrl, globalThis.location?.href ?? 'file:///');
  const read = async p => {const r=await fetch(new URL(p,root)); if(!r.ok) throw Error('missing '+p+' '+r.status); return r.json();};
  const manifest=await read('manifest.json');
  const pairs=await Promise.all(manifest.records.filter(r=>r.kind==='json').map(async r=>[r.key,await read(r.package_path)]));
  return buildReviewModel(manifest,Object.fromEntries(pairs),mode);
}
