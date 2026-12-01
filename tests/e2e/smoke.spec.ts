import {test,expect} from '@playwright/test';
test('homepage, responsive layout, perspective, theme and command palette',async({page})=>{await page.goto('/');await expect(page.getByRole('heading',{level:1})).toContainText('data systems');await expect(page.getByRole('button',{name:'Analytics & BI',exact:true})).toBeVisible();await page.getByRole('button',{name:'Analytics & BI',exact:true}).click();await expect(page.getByText('Making data useful for decisions.')).toBeVisible();await page.getByRole('button',{name:'Switch to light theme'}).click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');await page.getByRole('button',{name:'Open search and command palette'}).click();await page.getByRole('textbox', {name:'QUICK NAVIGATION', exact:true}).fill('Lab');await page.keyboard.press('Enter');await expect(page).toHaveURL(/\/lab$/);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy()});
test('projects and architecture',async({page})=>{await page.goto('/projects');await page.getByLabel('Search projects').fill('school');await expect(page.getByRole('status')).toHaveText('1 projects');await page.getByRole('link',{name:'Explore project'}).click();await page.getByRole('button',{name:/Staging/}).click();await expect(page.getByText('Deduplicate and validate identifiers and dates.')).toBeVisible()});
test('lab transforms sample',async({page})=>{await page.goto('/lab');await page.getByRole('button',{name:'Transform data'}).click();await expect(page.getByRole('heading',{name:'Rejected or skipped records'})).toBeVisible();await page.getByLabel('Incremental load after 2026-11-01').check();await page.getByRole('button',{name:'Simulate load'}).click();await expect(page.getByText('TRANSFORM 1 accepted / 5 excluded',{exact:false})).toBeVisible()});
test('credentials and resumes',async({page,request})=>{await page.goto('/credentials');await page.getByLabel('Search credentials').fill('Google Cloud Certified Professional Data Engineer');await expect(page.getByRole('heading',{name:'Google Cloud Certified Professional Data Engineer'})).toBeVisible();for(const p of ['data-engineer','analytics-bi'])expect((await request.get('/resume/'+p+'.pdf')).ok()).toBeTruthy()});

test('engineering article hub and publication metadata',async({page,request})=>{
  await page.goto('/writing');
  await expect(page.getByRole('heading',{level:1})).toContainText('Technical articles');
  await page.getByRole('link',{name:'How to design an incremental ETL pipeline without missing data',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Quick answer'})).toBeVisible();
  await expect(page.getByRole('navigation',{name:'On this page'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Common questions'})).toBeVisible();
  const robots=await page.locator('meta[name="robots"]').getAttribute('content');
  const draft=Boolean(robots?.includes('noindex'));
  expect(robots).toContain(draft?'noindex':'index');
  if(!draft)expect(robots).not.toContain('noindex');
  const sitemap=await request.get('/sitemap.xml');
  if(sitemap.ok()){
    const xml=await sitemap.text();
    if(draft)expect(xml).not.toContain('/writing/incremental-loading');
    else if(xml.includes('/writing</loc>'))expect(xml).toContain('/writing/incremental-loading');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
});

// Keep internal editorial and implementation notes out of the main professional presentation.
test('professional headings and clean public copy',async({page})=>{
  await page.goto('/');
  for(const name of ['Engineering impact','Featured projects','Professional experience','Technical expertise','Professional credentials'])
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Production Data Pipeline'})).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/METRIC \/|NOT LIVE TELEMETRY|Built through practice|0[1-7] \/ IMPACT|Illustrative architecture/i);
  await page.goto('/resume');
  await expect(page.locator('main')).not.toContainText('Web-ready copies');
  await page.goto('/about');
  await expect(page.locator('main')).not.toContainText('Decorative 3D CSS visualization');
});

test('homepage navigation, link targets and knowledge references',async({page})=>{
  await page.goto('/');
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  if(!(await nav.isVisible()))await page.getByRole('button',{name:'Toggle navigation'}).click();
  await expect(nav.getByRole('link',{name:'Home',exact:true})).toHaveAttribute('href','/');
  await nav.getByRole('link',{name:'About',exact:true}).click();
  await expect(page).toHaveURL(/\/#about$/);
  await expect(page.locator('#about').getByRole('heading',{name:'About me'})).toBeVisible();
  await page.locator('.hero-links').getByRole('link',{name:'LinkedIn'}).scrollIntoViewIfNeeded();
  await expect(page.locator('.hero-links').getByRole('link',{name:'LinkedIn'})).toHaveAttribute('target','_blank');
  await page.goto('/writing');
  await expect(page.locator('.article-library article')).toHaveCount(20);
  await page.getByRole('link',{name:'Explore reference library'}).click();
  await expect(page.locator('.knowledge-list article')).toHaveCount(50);
  await page.getByRole('link',{name:'What is a data pipeline watermark?',exact:true}).click();
  await expect(page.getByRole('heading',{level:1})).toContainText('watermark');
  await expect(page.getByRole('link',{name:'Technical documentation'})).toHaveAttribute('target','_blank');
});

test('production pipeline and personal wordmark',async({page})=>{
  await page.goto('/');
  await expect(page.locator('header .brand')).toHaveText('similoluwa.');
  await expect(page.locator('footer .brand')).toHaveText('similoluwa.');
  const pipeline=page.getByRole('region',{name:'Production Data Pipeline'});
  await expect(pipeline.locator('.flow-shared .flow-node strong')).toHaveText(['Raw warehouse','Staging','Transformation','Data quality gate','Serving layer','Consumption']);
  await expect(pipeline.getByText('Cloud Pub/Sub',{exact:true})).toBeVisible();
  await expect(pipeline.getByText('On failure: hold publication & alert')).toBeVisible();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await pipeline.getByRole('button',{name:'Pause pipeline animation'}).click();
  await expect(pipeline).toHaveClass(/flow-paused/);
  await pipeline.getByRole('button',{name:'Resume pipeline animation'}).click();
  await expect(pipeline).not.toHaveClass(/flow-paused/);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(pipeline.getByRole('button',{name:'Pause pipeline animation'})).toBeHidden();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
});
