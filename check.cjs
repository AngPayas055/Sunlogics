const { chromium }=require('playwright'),sharp=require('sharp');
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await browser.newPage({viewport:{width:1440,height:900}})
p.on('response',r=>{if(r.status()>=400)console.log(r.url())});p.on('pageerror',e=>console.log(e.message))
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,130))})
await p.goto('http://localhost:3098',{waitUntil:'networkidle'})
async function snap(n,w){await p.waitForTimeout(1300);await sharp(await p.screenshot()).resize(w).png().toFile(n+'.png')}
await snap('desktop',640)
await p.locator('.switch').first().click()
await p.evaluate(()=>scrollTo(0,innerHeight*2))
await snap('tour',480)
await p.locator('#savings input').first().fill('10')
console.log(await p.locator('#savings .dark h2').innerText())
await p.locator('#projects .row').last().click()
for(const [i,v] of ['A','a@example.com','0412345678','4000','200'].entries())await p.locator('form input').nth(i).fill(v)
await p.locator('form button').click()
console.log(await p.locator('#quote').innerText())
await p.setViewportSize({width:390,height:844})
await p.goto('http://localhost:3098/#top')
await p.locator('.switch').first().click()
await snap('mobile',250)
}finally{await browser.close()}
})()

