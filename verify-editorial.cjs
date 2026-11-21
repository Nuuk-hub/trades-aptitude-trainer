const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
async function verify(){
 const context=vm.createContext({});
 for(const file of ['verbal.js','vocabulary-data.js'])vm.runInContext(read(file),context);
 assert(vm.runInContext('vocabularyMeaningGroups.every(group=>group.every(word=>vocabularyEntries.has(word)))',context),'Unknown word in meaning exclusions');
 const source=read('vocabulary.js');
 // Run the actual generator with a seeded shuffle so failures reproduce.
 vm.runInContext(`const entries=vocabularyEntries;let seed=123456789;
 const shuffle=values=>{const a=[...values];for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=Math.floor(seed/4294967296*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};`+
 source.slice(source.indexOf('  function makeMeaningItem('),source.indexOf('  function makeRelationItem(')),context);
 const pairs=[['reluctant','hesitant'],['reluctant','hesitate'],['reduce','diminish'],['adjacent','adjoining'],['optional','permitted'],['watertight','impermeable']];
 for(const [word,near] of pairs){
  const items=vm.runInContext(`Array.from({length:300},()=>makeMeaningItem(${JSON.stringify(word)}))`,context);
  const excluded=vm.runInContext(`entries.get(${JSON.stringify(near)}).meaning`,context);
  for(const item of items){assert.equal(new Set(item.options).size,5);assert(item.options.includes(item.answer));assert(!item.options.includes(excluded),word+' / '+near);}
 }
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE,headless:true});
 try{
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://trainer.invalid/**',async route=>{
   const file=new URL(route.request().url()).pathname.split('/').pop()||'index.html';
   await route.fulfill({path:path.join(__dirname,file),contentType:file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.webp')?'image/webp':'text/html'});
  });
  for(const file of ['index.html','vocabulary.html'])for(const viewport of [{width:1180,height:820},{width:820,height:1180},{width:390,height:844}]){
   await page.setViewportSize(viewport);
   await page.goto('https://trainer.invalid/'+file);
   await page.locator('.reset-open').waitFor();
   const layout=await page.evaluate(()=>{
    const button=document.querySelector('.reset-open'),note=document.querySelector('.footer-note'),main=document.querySelector('main');
    return {button:button.getBoundingClientRect().toJSON(),note:note.getBoundingClientRect().toJSON(),main:main.getBoundingClientRect().toJSON(),font:parseFloat(getComputedStyle(note).fontSize),overflow:document.documentElement.scrollWidth>innerWidth};
   });
   assert(layout.button.bottom<=layout.note.top);
   assert(Math.abs(layout.button.left-layout.main.left)<1);
   assert(Math.abs(layout.note.left-layout.main.left)<1);
   assert(Math.abs(layout.font-13.6/1.5)<.05);
   assert(!layout.overflow);
   for(const property of ['og:title','og:description','og:url','og:type'])assert(await page.locator('meta[property="'+property+'"]').getAttribute('content'));
   if(process.env.VOCAB_SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.VOCAB_SCREENSHOT_DIR,'release-'+file+'-'+viewport.width+'.png'),fullPage:true});
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close();}
 console.log('Passed: 1,800 seeded meaning quizzes, close-sense exclusions, footer order/alignment, metadata and three viewport sizes on both pages.');
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
