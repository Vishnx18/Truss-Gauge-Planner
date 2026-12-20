"""Use a clean browser against the built page or signed-out production."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    context=browser.new_context(viewport={'width':1360,'height':1040})
    assert not context.cookies()
    p=context.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    response=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert response.status==200 and response.body()==file.read_bytes()
    p.set_default_timeout(5000)
    assert '0.7332' in p.inner_text('#message'),errors
    assert p.locator('tbody tr').count()==4
    p.screenshot(path='assets/study.png',full_page=True)
    p.select_option('#mode','nominal')
    assert 'Ambiguity' in p.inner_text('#message')
    p.select_option('#drop','none')
    assert 'Distinct' in p.inner_text('#message')
    p.locator('#noise').press('End')
    assert 'Ambiguity' in p.inner_text('#message')
    p.select_option('#mode','optimal')
    p.locator('#count').press('Home')
    assert '364 layouts' in p.inner_text('#work')
    with p.expect_download() as item:
        p.click('#save')
    result=json.loads(item.value.path().read_text())
    assert result['spec']['count']==3 and len(result['replay']['possible'])>=2
    p.set_viewport_size({'width':390,'height':844})
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.locator('#count').press('End')
    assert '3,003 layouts' in p.inner_text('#work')
    assert not errors,errors
    print('PASS: initial threshold, nominal ambiguity, intact recovery, noise, budgets, export, mobile width')
    browser.close()
