const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('parent-notes/exeter-birthday-parties/index.html');
test('The birthday note is indexable and all researched providers have a unique static card',()=>{
 const cardIds=[...html.matchAll(/data-provider-id="([^"]+)"/g)].map(([,id])=>id);
 const sourceIds=JSON.parse(read('qa/birthday-sources-2026-10-20.json')).providers.map(p=>p.id);
 assert.equal(new Set(cardIds).size,cardIds.length);
 assert.deepEqual(cardIds.sort(),sourceIds.sort());
 assert.match(html,/<html lang="en-GB">/);
 assert.match(html,/<link rel="canonical" href="https:\/\/globeeuk.github.io\/parent-notes\/exeter-birthday-parties\/">/);
 assert.match(html,/<meta name="robots" content="index,follow">/);
 assert.equal((html.match(/<h1>/g)||[]).length,1);
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
 assert.equal(schema['@type'],'BlogPosting');assert.equal(schema.author.name,'Yewon');
 assert.doesNotMatch(html,/__PROVIDER_DATA__|bp-view-outline|bp-reviewbar|openai|Private design|data:image/);
 assert.match(read('sitemap.xml'),/https:\/\/globeeuk.github.io\/parent-notes\/exeter-birthday-parties\//);
});
test('The note retains compact hall limits, entertainment, savings and uncertainty',()=>{
 assert.equal((html.match(/data-hire-fact="Capacity"/g)||[]).length,5);
 assert.equal((html.match(/data-hire-fact="Min hire"/g)||[]).length,5);
 assert.equal((html.match(/data-hire-fact="Max hire"/g)||[]).length,5);
 for(const value of ['Ask venue','Ozzy D','Mr Phil','Devon Science','Miss Sparkles','Meraki','No Exeter children’s-party January voucher sale has been verified','50 seated / 70 standing'])assert(html.includes(value),value);
 assert.match(html,/Studio party prices are not a quote/);
 assert.match(html,/not a review of a party we’ve already held/);
});
test('Venue photographs carry credits and seven venues link to official galleries',()=>{
 assert.equal((html.match(/class="bp-venue-photo"/g)||[]).length,3);
 assert.equal((html.match(/Venue photos on official site/g)||[]).length,7);
 for(const id of ['iplay','wonderland','sidwells','parklife','wonford','longdown'])assert(!fs.existsSync(path.join(__dirname,'../assets/parent-notes',id+'.jpg')));
 for(const src of html.matchAll(/<img[^>]+src="([^"]+)"/g))assert(fs.existsSync(path.join(__dirname,'..',src[1])));
 assert.match(html,/CC BY-SA 2.0/);assert.match(html,/Sam Grozyan/);
 assert.match(html,/Example party set-up · Photo supplied to Globee/);
});
test('Exeter bowling is a verified party package with explicit unknown maximum capacity',()=>{
 const card=html.match(/<article class="bp-provider" data-provider-id="tenpin">[\s\S]*?<\/article>/)?.[0];
 assert(card,'Tenpin Exeter card');
 for(const value of ['Tenpin Exeter','£13.99 per child','4–13 years','2 hours','Saturdays &amp; Sundays','pizza and fries','unlimited squash','two adults aged 18+ per four children','staff cannot present it','not private hire of the whole venue','not a verified party capacity'])assert(card.includes(value),value);
 assert.match(card,/data-party-fact="Min children"><dt>Min children<\/dt><dd>6<\/dd>/);
 assert.match(card,/data-party-fact="Max guests"><dt>Max guests<\/dt><dd>Ask venue<\/dd>/);
 assert.match(card,/https:\/\/www\.instagram\.com\/tenpin_uk\//);
 assert.match(card,/Party terms ↗/);assert.doesNotMatch(card,/<img/);
 const source=JSON.parse(read('qa/birthday-sources-2026-10-20.json')).providers.find(p=>p.id==='tenpin');
 assert.equal(source.source_review.checked,'2026-10-20');assert.equal(source.source_review.sources.length,3);
});
test('Existing analytics scripts and settings remain, with no new tracking in article behaviour',()=>{
 assert.match(html,/basic-analytics.js\?v=basic2/);assert.match(html,/analytics.js\?v=consent4/);
 assert.match(html,/data-analytics-toggle/);
 assert.doesNotMatch(read('parent-notes/birthday.js'),/localStorage|document.cookie|fetch\(|gtag|sendBeacon/);
 assert.match(html,/href="\/classes.html"/);
});
test('Birthday planning has valid breadcrumbs and crawlable links from the Exeter guides',()=>{
 const graphs=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
 const breadcrumb=graphs.find(g=>g['@type']==='BreadcrumbList');
 assert.equal(breadcrumb.itemListElement.length,3);
 assert.deepEqual(breadcrumb.itemListElement.map(e=>e.position),[1,2,3]);
 assert.match(html,/href="\/exeter\/"/);
 for(const file of ['exeter/index.html','exeter/this-weekend/index.html','exeter/free-things-to-do/index.html','exeter/rainy-day/index.html'])assert.match(read(file),/href="\/parent-notes\/exeter-birthday-parties\/">Exeter birthday parties &amp; hall hire<\/a>/);
});
test('December farm, play-space and craft café additions keep unpublished details qualified',()=>{
 const card=id=>html.match(new RegExp(`<article class="bp-provider" data-provider-id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
 const drakes=card('drakes-farm'),custard=card('custard-town'),craft=card('craft-ventures');
 assert(drakes&&custard&&craft);
 for(const v of ['From £13.50 per child','£50 private hire fee','April to October','0–7 years','<dd>13</dd>','<dd>25</dd>','mailto:info@drakesfarm.net'])assert(drakes.includes(v),v);
 for(const v of ['From £125 for the group','£175','£200','54 incl. adults','nut-free','non-refundable','two addresses','No smaller open-play party price'])assert(custard.includes(v),v);
 for(const v of ['Ask for a quote','not published online','confirm the location','tel:+447470342465'])assert(craft.includes(v),v);
 assert.doesNotMatch(craft,/£\d/);
 for(const c of [drakes,custard,craft])assert.match(c,/class="bp-package-photo"/);
 const src=JSON.parse(read('qa/birthday-sources-2026-10-20.json')).providers;
 for(const id of ['drakes-farm','custard-town','craft-ventures'])assert.equal(src.find(p=>p.id===id).source_review.checked,'2026-12-10');
});
