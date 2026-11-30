const fs=require('node:fs/promises'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
async function verify(){
 const c=vm.createContext({});
 for(const f of ['verbal.js','mechanical-concepts.js','technical-scenarios.js','technical-advanced.js','bank.js'])vm.runInContext(await fs.readFile(path.join(__dirname,f),'utf8'),c);
 const {bank,technicalAdvanced}=JSON.parse(vm.runInContext('JSON.stringify({bank,technicalAdvanced})',c));
 const technical=bank.filter(q=>q.section==='technical');
 assert.equal(technical.filter(q=>q.level===1).length,80);
 assert.equal(technical.filter(q=>q.level===3).length,40);
 assert.equal(technicalAdvanced.length,10);
 for(const [,code,text,rows] of technicalAdvanced){
  const words=text.trim().split(/\s+/).length;
  assert(words>=180&&words<=300,code+' length '+words);
  assert.equal(rows.length,4);
  assert.equal(technical.filter(q=>q.group==='advanced-'+code).length,4);
  for(const q of technical.filter(q=>q.group==='advanced-'+code)){
   assert.equal(new Set(q.options).size,5);assert(q.explanation.length>80);
  }
 }
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE,headless:true});
 try{
  const page=await browser.newPage({viewport:{width:820,height:1180},hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
  await page.route('https://trainer.invalid/**',async route=>{
   const file=new URL(route.request().url()).pathname.split('/').pop()||'index.html';
   await route.fulfill({path:path.join(__dirname,file),contentType:file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.webp')?'image/webp':'text/html'});
  });
  const key='mb-trades-trainer-v1',vocab='mb-trades-vocabulary-v1';
  const saved=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const open=hash=>page.goto('https://trainer.invalid/index.html#'+hash);
  const action=name=>page.locator('[data-action="'+name+'"]');
  function contiguous(ids){const groups=ids.map(id=>technical.find(q=>q.id===id).group);const closed=new Set();let previous;for(const group of groups){if(group!==previous){if(previous)closed.add(previous);assert(!closed.has(group));previous=group;}}}
  await open('home');
  assert.match(await page.locator('.section-head').innerText(),/440 practice questions/);
  // A pre-upgrade active technical session and its exact answer order survive.
  const old=technical.find(q=>q.level===1);
  await page.evaluate(({key,vocab,old})=>{
   localStorage.setItem(key,JSON.stringify({answerOrderVersion:2,progress:{[old.id]:{section:'technical',topic:old.topic,attempts:4,correct:2,seconds:12,review:true,missed:true,wrongAnswer:old.options[(old.answer+1)%5]}},active:{mode:'practice',section:'technical',kind:'normal',count:1,level:3,ids:[old.id],pos:0,selected:null,checked:null,started:Date.now(),tries:0,right:0,requeued:[],history:[],choiceOrder:{[old.id]:{options:old.options,answer:old.answer}}},results:{mode:'practice',section:'technical',level:2},settings:{profile:'standard'}}));
   localStorage.setItem(vocab,JSON.stringify({progress:{reluctant:{unknown:true,views:3}}}));
  },{key,vocab,old});
  await page.reload();
  let state=await saved();assert.equal(state.active.level,1);assert.equal(state.results.level,1);
  assert.deepEqual(state.active.choiceOrder[old.id].options,old.options);
  assert.equal(state.progress[old.id].attempts,4);
  await open('session');await page.locator('#question').waitFor();
  await action('choose').nth(old.answer).click();await action('check').click();await action('next').click();
  await page.getByRole('heading',{name:'Practice complete',exact:true}).waitFor();
  await action('next-set').click();await page.locator('#question').waitFor();
  assert((await saved()).active.ids.every(id=>technical.find(q=>q.id===id).level===1));
  // New sets select the requested collection; mixed sets include both.
  for(const level of ['1','3','0']){
   await open('practice/technical');await page.locator('[name=level]').waitFor();
   assert.deepEqual(await page.locator('[name=level] option').allTextContents(),['Foundational','Advanced','Mixed practice']);
   await page.locator('[name=level]').selectOption(level);await page.locator('[name=count]').selectOption('10');
   await page.getByRole('button',{name:'Start practice',exact:true}).click();await page.locator('#question').waitFor();
   state=await saved();assert.equal(state.active.ids.length,10);contiguous(state.active.ids);
   const levels=state.active.ids.map(id=>technical.find(q=>q.id===id).level);
   if(level==='0'){assert.equal(levels.filter(x=>x===1).length,5);assert.equal(levels.filter(x=>x===3).length,5);}
   else assert(levels.every(x=>x===Number(level)));
   await page.reload();assert.deepEqual((await saved()).active.ids,state.active.ids);
  }
  // An Advanced mistake remains reviewable while Foundational is selected.
  await open('practice/technical');await page.locator('[name=level]').selectOption('3');
  await page.getByRole('button',{name:'Start practice',exact:true}).click();await page.locator('#question').waitFor();
  const currentId=(await saved()).active.ids[0];const q=technical.find(q=>q.id===currentId);
  await action('choose').nth((q.answer+1)%5).click();await action('check').click();
  await open('practice/technical');await page.locator('[name=level]').selectOption('1');await action('review').click();await page.locator('#question').waitFor();
  assert((await saved()).active.ids.includes(currentId));
  // Both exam collections and mixed capacity limits work independently of timing.
  for(const [level,count] of [['3',40],['1',80],['0',120]]){
   await open('exam');await page.locator('[name=technicalLevel]').waitFor();
   await page.locator('[name=technicalLevel]').selectOption(level);
   assert.equal(await page.locator('[name=technicalCount]').getAttribute('max'),String(count));
   await page.locator('[name=technicalCount]').fill(String(count));
   await page.getByRole('button',{name:'Set up simulation →',exact:true}).click();
   const plan=(await saved()).active.plan;const part=plan.find(p=>p.id==='technical');
   assert.equal(part.level,Number(level));assert.equal(part.ids.length,count);assert.equal(new Set(part.ids).size,count);contiguous(part.ids);
   if(level!=='0')assert(part.ids.every(id=>technical.find(q=>q.id===id).level===Number(level)));
   else {assert.equal(part.ids.filter(id=>technical.find(q=>q.id===id).level===3).length,40);assert.equal(part.ids.filter(id=>technical.find(q=>q.id===id).level===1).length,80);}
   // Advance directly to the technical pause to test its independent timer/navigation.
   await page.evaluate(key=>{const d=JSON.parse(localStorage.getItem(key));d.active.index=3;d.active.pos=0;d.active.deadline=null;d.active.entered=null;localStorage.setItem(key,JSON.stringify(d));},key);
   await page.reload();await action('activate').click();await page.locator('#question').waitFor();
   const first=(await saved()).active.plan[3].ids[0];
   await action('choose').nth(technical.find(q=>q.id===first).answer).click();await action('forward').click();await page.reload();
   assert.equal((await saved()).active.pos,1);assert.equal((await saved()).active.answers[first],technical.find(q=>q.id===first).answer);
   if(level==='3')for(const size of [{width:1180,height:820},{width:820,height:1180},{width:390,height:844}]){
    await page.setViewportSize(size);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(process.env.VOCAB_SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.VOCAB_SCREENSHOT_DIR,'advanced-technical-'+size.width+'.png'),fullPage:true});
   }
   await action('submit-section').click();await page.getByRole('heading',{name:'Simulation complete',exact:true}).waitFor();
   assert.equal((await saved()).lastExam.parts[0].level,Number(level));
  }
  await open('exam');await page.locator('[name=technicalCount]').fill('120');await page.locator('[name=technicalLevel]').selectOption('3');
  assert.equal(await page.locator('[name=technicalCount]').inputValue(),'40');
  assert.equal(await page.evaluate(vocab=>JSON.parse(localStorage.getItem(vocab)).progress.reluctant.views,vocab),3);
  assert.deepEqual(errors,[]);
 }finally{await browser.close();}
 console.log('Passed: 80 preserved Foundational items, 40 Advanced items, ten long passages, old-session compatibility, balanced mixed sets, grouped references, exam limits, navigation/reload, review and responsive layouts.');
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
