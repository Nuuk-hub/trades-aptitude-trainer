const fs=require('node:fs/promises');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const fixtures=require('./quality-legacy-fixtures.json');
async function verify(){
 const context=vm.createContext({});
 for(const file of ['verbal.js','mechanical-concepts.js','technical-scenarios.js','technical-advanced.js','bank.js'])
  vm.runInContext(await fs.readFile(path.join(__dirname,file),'utf8'),context);
 const current=vm.runInContext('bank',context);
 for(const old of fixtures){
  const q=current.find(q=>q.id===old.id);
  assert.equal(JSON.stringify(q.legacyOptions),JSON.stringify(old.options),old.id);
  assert.equal(q.options[q.answer],old.options[old.answer],old.id);
 }
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE,headless:true});
 try{
  const page=await browser.newPage({viewport:{width:820,height:1180}});
  page.on('dialog',d=>d.accept());
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://trainer.invalid/**',async route=>{
   const name=new URL(route.request().url()).pathname.split('/').pop();
   await route.fulfill({path:path.join(__dirname,name),contentType:name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':name.endsWith('.webp')?'image/webp':name.endsWith('.png')?'image/png':'text/html'});
  });
  const key='mb-trades-trainer-v1';
  const vocab='mb-trades-vocabulary-v1';
  const saved=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const open=hash=>page.goto('https://trainer.invalid/index.html#'+hash);
  await open('home');
  for(const old of fixtures){
   const wrong=(old.answer+1)%5;
   await page.evaluate(({key,vocab,old,wrong})=>{
    localStorage.setItem(vocab,JSON.stringify({progress:{abate:{unknown:true,hidden:true,views:3}}}));
    localStorage.setItem(key,JSON.stringify({
     progress:{[old.id]:{section:old.section,topic:old.topic,attempts:4,correct:2,seconds:10,review:true,missed:true,wrongAnswer:wrong}},
     results:{mode:'practice',section:old.section,correct:0,total:1,count:1,level:0,kind:'normal',history:[{id:old.id,selected:wrong,correct:false}]},
     lastExam:{mode:'exam',parts:[{section:old.section,count:1,correct:0,unanswered:0,review:[{id:old.id,selected:wrong}]}]},
     active:{mode:'practice',section:old.section,kind:'normal',count:1,level:0,ids:[old.id],pos:0,selected:wrong,checked:null,started:Date.now(),tries:0,right:0,requeued:[],history:[]}
    }));
   },{key,vocab,old,wrong});
   await page.reload();
   await open('session');
   const data=await saved();
   assert.equal(data.answerOrderVersion,2);
   assert.equal(data.progress[old.id].attempts,4);
   assert.equal(data.progress[old.id].correct,2);
   assert.equal(data.progress[old.id].wrongAnswer,old.options[wrong]);
   assert.equal(data.results.history[0].selected,old.options[wrong]);
   assert.equal(data.lastExam.parts[0].review[0].selected,old.options[wrong]);
   assert.deepEqual(data.active.choiceOrder[old.id].options,old.options);
   assert.equal(data.active.choiceOrder[old.id].answer,old.answer);
   assert.equal(data.active.selected,wrong);
   await page.locator('[data-action=choose]').nth(old.answer).click();
   await page.locator('[data-action=check]').click();
   assert.equal((await saved()).active.checked,true);
   await page.reload();
   assert.equal((await saved()).progress[old.id].correct,3);
   assert.equal((await saved()).progress[old.id].attempts,5);
   assert.equal((await saved()).active.history[0].selected,old.options[old.answer]);
   assert.equal(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).progress.abate.hidden,vocab),true);
  }
  // An old exam keeps its option positions and selected answers across reloads.
  const old=fixtures[0];
  await page.evaluate(({key,old})=>{
   localStorage.setItem(key,JSON.stringify({
    progress:{},active:{mode:'exam',index:0,pos:0,answers:{[old.id]:old.answer},spent:{},entered:Date.now(),deadline:Date.now()+60000,done:[],
     plan:[{id:old.section,count:1,minutes:1,ids:[old.id]}]}
   }));
  },{key,old});
  await page.reload();
  await open('session');
  assert.equal((await saved()).active.answers[old.id],old.answer);
  await page.locator('[data-action=submit-section]').click();
  assert.equal((await saved()).results.parts[0].correct,1);
  // Every passage group is contiguous in newly selected technical exam questions.
  await open('exam');
  await page.locator('[name=technicalCount]').fill('12');
  await page.locator('#exam-form button[type=submit]').click();
  const plan=(await saved()).active.plan.find(p=>p.id==='technical');
  const groups=await page.evaluate(ids=>ids.map(id=>byId[id].group),plan.ids);
  const closed=new Set();
  let previous;
  for(const group of groups){
   if(group!==previous){if(previous)closed.add(previous);assert(!closed.has(group));previous=group;}
  }
  assert.deepEqual(errors,[]);
  console.log('Passed: golden legacy options, all stored answer locations, unfinished practice and exam, idempotent migration, preserved vocabulary and grouped technical passages.');
 }finally{await browser.close();}
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
