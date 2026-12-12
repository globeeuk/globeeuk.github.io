/* Date-based seasonal/weekend selection and bounded list batches; no invented dates. */
(function(root){
  'use strict';
  const date=s=>new Date(s+'T12:00:00Z');
  // Match whole words and word beginnings, not "ice" inside "service"/"price".
  const searchWords=text=>String(text||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  function matchesQuery(place,query){
    const terms=searchWords(query);
    if(!terms.length)return !String(query||'').trim();
    const words=searchWords([place.name,place.description,place.address,place.type,place.category,...(place.keywords||[])].join(' '));
    return terms.every(term=>words.some(word=>word.startsWith(term)));
  }
  const SEASONAL_EDITS=[
    {id:'half-term',title:'October Half Term Edit',start:'2026-10-16',end:'2026-10-29',minPicks:1,subtitle:'Days out, shows and holiday clubs for the school break'},
    {id:'halloween',title:'Halloween plans',page:'halloween.html',start:'2026-09-13',end:'2026-10-31',home:false,minPicks:1,terms:/halloween|pumpkin|ghost|spook|trick or treat|monster|skeleton|tim burton|hocus pocus|nightmare before christmas/i,subtitle:'Halloween family plans'},
    {id:'christmas-book-ahead',title:'Christmas · book ahead',start:'2026-10-05',end:'2027-01-03',secondary:true,minPicks:1,terms:/./,subtitle:'Festive family events with booking links'},
    {id:'christmas',title:'The Christmas Edit',start:'2026-10-30',end:'2027-01-04',homeEnd:'2026-12-24',minPicks:1,showWhileChecking:true,terms:/christmas|festive|santa|father christmas|pantomime|polar express|nativity|lanterns, lights & .luminations/i,subtitle:'Christmas markets, trees, days out and shows'},
    {id:'winter-break',title:'Winter Break & New Year',start:'2026-12-25',end:'2027-01-02',home:false,minPicks:1,terms:/./,subtitle:'Shows, ice rinks, holiday camps and New Year family fun'},
    {id:'bristol',title:'The Bristol edit',page:'bristol/edit/',region:'Bristol',start:'2026-09-21',end:'2027-01-31',minPicks:1,terms:/./i,subtitle:'A growing set of checked Bristol family picks'}
  ];
  const HALF_TERM_FEATURED={
    Exeter:['The Truth About Trees – Exeter Phoenix','Brickfilm: Lego Animation – Exeter Phoenix','Tubers Academy Holiday Club – Exeter','Pennywell Pumpkin Festival','Mushroom Magic – Build a Woodland Dwelling – RAMM'],
    Bristol:['School’s Out Henleaze – October Holiday Club','Fun Science Bristol – October Holiday Club','Autumn Week at Blaise Museum','The Great Bristol Ball Run','Mini-museum hunt! 50 years of Aardman'],
    Nottingham:['October Half Term at Clumber Park','How To Train Your Dragon 2 – Film with Live Orchestra','October Half Term Family Activities – Nottingham Contemporary',"Let's Leap - Nottingham High School",'‘Creepy Crawlies’ Outdoor Trail – Wollaton Park']
  };
  // The edit covers the full October planning period, including the weekend
  // before some local school holidays. A listing need not mention half-term.
  function halfTermWindow(){return {start:'2026-10-16',end:'2026-11-01'};}
  function plusDays(s,n){const d=date(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
  function weekendRange(today){const day=date(today).getUTCDay(),start=day===0?today:plusDays(today,(6-day+7)%7);return {start,end:day===0?today:plusDays(start,1)};}
  // Twenty-eight local calendar dates, including today. Keep one card per show.
  function nextFourWeeksRange(today){return {start:today,end:plusDays(today,27)};}
  function nextFourWeeksPicks(places,today,limit=10){
    const range=nextFourWeeksRange(today),seen=new Set();
    const next=p=>(p.datePeriods||[]).filter(d=>d.start<=range.end&&d.end>=range.start).map(d=>d.start<today?today:d.start).sort()[0];
    return places.filter(p=>{if(seen.has(p.id)||!next(p))return false;seen.add(p.id);return true;}).sort((a,b)=>next(a).localeCompare(next(b))||a.name.localeCompare(b.name)).slice(0,limit);
  }
  function weekendPicks(places,today,limit=10){
    const range=weekendRange(today),seen=new Set();
    // Keep only confirmed overlapping dates, and one card per directory entry.
    const eligible=places.filter(p=>{if(seen.has(p.id))return false;seen.add(p.id);return (p.datePeriods||[]).some(d=>d.start<=range.end&&d.end>=range.start);});
    // A short dated outing comes before a long-running programme. Stable names
    // break ties; the selection never claims to rank quality or popularity.
    const span=p=>Math.min(...p.datePeriods.filter(d=>d.start<=range.end&&d.end>=range.start).map(d=>date(d.end)-date(d.start)));
    return eligible.sort((a,b)=>span(a)-span(b)||a.name.localeCompare(b.name)).slice(0,limit);
  }
  function seasonalDefinition(id,today){
    const edit=id?SEASONAL_EDITS.find(e=>e.id===id):SEASONAL_EDITS.find(e=>today>=e.start&&today<=e.end);
    return edit&&today>=edit.start&&today<=edit.end?edit:null;
  }
  function matchesSeasonal(p,today,id){
    const edit=seasonalDefinition(id,today);
    if(!edit)return false;
    if(edit.id==='half-term'){
      const window=halfTermWindow(p.region);
      return ['event','club'].includes(p.kind)&&(p.datePeriods||[]).some(d=>d.end>=today&&d.start<=window.end&&d.end>=window.start);
    }
    const text=[p.name,p.description,p.category,...(p.keywords||[])].join(' ');
    return (!edit.region||p.region===edit.region)&&(!edit.secondary||p.bookAhead===true)&&edit.terms.test(text)&&(p.datePeriods||[]).some(d=>d.end>=today&&d.start<=edit.end);
  }
  function seasonalPlaces(places,today,id){
    const edit=seasonalDefinition(id,today);
    if(!edit)return [];
    const seen=new Set(),nextDate=p=>(p.datePeriods||[]).filter(d=>d.end>=today&&d.start<=edit.end).map(d=>d.start<today?today:d.start).sort()[0]||'9999-12-31';
    return places.filter(p=>{if(seen.has(p.id))return false;seen.add(p.id);return matchesSeasonal(p,today,edit.id);}).sort((a,b)=>nextDate(a).localeCompare(nextDate(b))||a.name.localeCompare(b.name));
  }
  function seasonalEdit(places,today,limit=5){
    for(const candidate of SEASONAL_EDITS){
      if(candidate.secondary||candidate.home===false)continue;
      const edit=seasonalDefinition(candidate.id,today);
      if(!edit||edit.homeEnd&&today>edit.homeEnd)continue;
      const all=seasonalPlaces(places,today,edit.id);
      const names=edit.id==='half-term'?HALF_TERM_FEATURED[places[0]?.region]||[]:[];
      const picks=edit.id==='half-term'?[...all].sort((a,b)=>{
        const ai=names.indexOf(a.name),bi=names.indexOf(b.name);
        return (ai<0?999:ai)-(bi<0?999:bi);
      }).slice(0,limit):all.slice(0,limit);
      if(picks.length>=edit.minPicks||edit.showWhileChecking)return {...edit,total:all.length,picks};
    }
    return null;
  }
  function bookAheadEdit(places,today,limit=5){
    const edit=seasonalDefinition('christmas-book-ahead',today);
    if(!edit)return null;
    const all=seasonalPlaces(places,today,edit.id);
    return all.length?{...edit,total:all.length,picks:all.slice(0,limit)}:null;
  }
  function nextBatch(places,shown,size=12){return places.slice(Math.max(0,shown),Math.max(0,shown)+size);}
  function hasMapLocation(p){return Array.isArray(p.coords)&&p.coords.length===2&&p.coords.every(Number.isFinite)&&Math.abs(p.coords[0])<=90&&Math.abs(p.coords[1])<=180;}
  function initialMapSelection(places,previousId,random=Math.random){
    const located=places.filter(hasMapLocation);
    if(located.some(p=>p.id===previousId))return previousId;
    const recommended=located.filter(p=>(p.collections||[]).includes('best'));
    const pool=recommended.length?recommended:located;
    return pool.length?pool[Math.min(pool.length-1,Math.max(0,Math.floor(random()*pool.length)))].id:null;
  }
  function mapGroups(places,project,radius=65){
    const groups=[];
    for(const p of places.filter(hasMapLocation)){
      const point=project(p),key=p.coords.map(n=>n.toFixed(4)).join(',');
      const group=groups.find(g=>g.key===key||Math.hypot(g.point.x-point.x,g.point.y-point.y)<radius);
      if(group)group.places.push(p);else groups.push({key,point,places:[p]});
    }
    return groups;
  }
  const api={matchesQuery,SEASONAL_EDITS,halfTermWindow,weekendRange,weekendPicks,nextFourWeeksRange,nextFourWeeksPicks,seasonalDefinition,matchesSeasonal,seasonalPlaces,seasonalEdit,bookAheadEdit,nextBatch,hasMapLocation,initialMapSelection,mapGroups};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.GlobeeDiscovery=api;
})(typeof window!=='undefined'?window:globalThis);
