'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const base = process.env.MUSEUM_TEST_URL || 'http://127.0.0.1:8889/bao-tang-da-nang-v6/';
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args:['--no-sandbox']});
  try {
    const context = await browser.newContext({locale:'fr-FR', viewport:{width:375,height:667}, isMobile:true, hasTouch:true});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const ready = () => page.waitForFunction(() => window.Museum && !document.getElementById('boot-status'));
    await page.goto(base + '?pwa=1');
    await ready();
    const qrPage = await context.newPage();
    await qrPage.goto(base + 'entry-qr/');
    await qrPage.locator('#entry-qr svg').waitFor();
    await qrPage.addScriptTag({url: base + 'qr-decoder.js'});
    const qrTarget = await qrPage.locator('#entry-qr').evaluate(async host => {
      const svg = host.querySelector('svg');
      const image = new Image();
      image.src = 'data:image/svg+xml;base64,' + btoa(new XMLSerializer().serializeToString(svg));
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 900;
      const context = canvas.getContext('2d');
      context.fillStyle = '#fff';
      context.fillRect(0, 0, 900, 900);
      context.drawImage(image, 0, 0, 900, 900);
      return jsQR(context.getImageData(0, 0, 900, 900).data, 900, 900)?.data;
    });
    assert.equal(qrTarget, 'https://thaihoa121179-ux.github.io/tenweb.github.io/bao-tang-da-nang-v6/?source=qr');
    const [qrDownload] = await Promise.all([
      qrPage.waitForEvent('download'),
      qrPage.locator('#download').click(),
    ]);
    assert.equal(qrDownload.suggestedFilename(), 'museum-companion-qr.png');
    await qrPage.close();
    assert.equal(await page.locator('#lang-tag').innerText(), 'FR');
    const options = page.locator('#language-list button');
    const codes = await options.evaluateAll(items => items.map(item => item.dataset.lang));
    assert.equal(new Set(codes).size, 21);
    assert.deepEqual(codes, ['vi','en','ko','zh','hi','es','ar','fr','ur','bn','pt','pa','ru','sw','id','de','ja','te','mr','jv','tr']);
    for (const code of codes) {
      await page.locator(`[data-lang="${code}"]`).click();
      assert.equal(await page.locator('#lang-overlay').getAttribute('lang'), code);
      assert.equal(await page.locator('#lang-tag').innerText(), code.toUpperCase());
      assert.equal(await page.locator('.lang-options .selected').getAttribute('data-lang'), code);
    }
    const search = page.locator('#language-search');
    for (const query of ['tieng phap', 'French', 'français']) {
      await search.fill(query);
      assert.ok(await page.locator('[data-lang=fr]').isVisible());
    }
    await search.fill('no-such-language');
    assert.equal(await page.locator('#language-count').innerText(), '0 / 21');
    await search.fill('العربية');
    await page.locator('[data-lang=ar]').click();
    assert.equal(await page.locator('#lang-overlay').getAttribute('dir'), 'rtl');
    assert.match(await page.locator('#language-detected').innerText(), /English/);
    await page.locator('#visitor-guest').click();
    assert.equal(await page.locator('.nav [data-v6=navhome]').innerText(), 'الرئيسية');
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await ready();
    assert.equal(await page.locator('#lang-tag').innerText(), 'AR');
    await page.locator('#lang-switch').click();
    await page.locator('[data-lang=vi]').click();
    await page.locator('#language-start').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'vi');
    await page.goto(base + '?lang=ko-KR&pwa=1');
    await ready();
    assert.equal(await page.locator('#lang-tag').innerText(), 'KO');
    assert.equal(await page.locator('html').getAttribute('lang'), 'ko');
    assert.deepEqual(errors, []);
    console.log('PASS website QR, 20 international languages plus Vietnamese, multilingual search, RTL, mobile navigation, offline restore and URL language');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
