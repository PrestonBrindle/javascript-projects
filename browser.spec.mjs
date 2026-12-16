import {test,expect} from '@playwright/test';
const url=process.env.DEMO_URL||'http://127.0.0.1:8000/';
test('tasks persist and text analysis updates',async ({page})=>{
 await page.goto(url);
 await page.getByLabel('New task').fill('Write documentation');
 await page.getByRole('button',{name:'Add task'}).click();
 await expect(page.locator('#task-summary')).toHaveText('1 open / 1 total');
 await page.reload(); await expect(page.getByRole('checkbox',{name:'Write documentation',exact:true})).toBeVisible();
 await page.getByRole('checkbox',{name:'Write documentation',exact:true}).check();
 await expect(page.locator('#task-summary')).toHaveText('0 open / 1 total');
 await page.getByRole('button',{name:'Clear completed'}).click();
 await expect(page.locator('#task-summary')).toHaveText('0 open / 0 total');
 await page.getByLabel('Enter text').fill('hello world');
 await expect(page.locator('#text-result')).toHaveText('2 words · 11 characters · 1 min read');
 await page.getByLabel('Session length (minutes)').fill('1');
 await page.getByLabel('Session length (minutes)').press('Tab');
 await page.getByRole('button',{name:'Start',exact:true}).click();
 await expect(page.locator('#timer-status')).toHaveText('Running');
 await page.getByRole('button',{name:'Pause'}).click();
 await expect(page.locator('#timer-status')).toHaveText('Paused');
});
test('mobile viewport has no document overflow or page errors',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:320,height:800});await page.goto(url);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});
