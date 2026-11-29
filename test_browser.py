"""Automated UI conformance test. Uses actual clicks and captures actual exported Blob bytes.
No recruited participants, simulated participant scores, or empirical user data.
Run: pip install playwright; playwright install chromium; python test_browser.py
Optional: CHROMIUM_PATH=/usr/bin/chromium python test_browser.py
"""
import json,csv,io,os,hashlib,sys,platform,time
from pathlib import Path
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout
P=Path(__file__).parent; OUT=P/'evidence';OUT.mkdir(exist_ok=True)
results=[]; errors=[]
def check(name,condition):
    results.append({'check':name,'pass':bool(condition)})
    if not condition: raise AssertionError(name)
    print('PASS',name,flush=True)
with sync_playwright() as p:
    options={'headless':True,'args':['--no-sandbox','--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
    if os.environ.get('CHROMIUM_PATH'):options['executable_path']=os.environ['CHROMIUM_PATH']
    b=p.chromium.launch(**options); page=b.new_page(viewport={'width':1440,'height':1100},device_scale_factor=1,accept_downloads=True,reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    # Load exact standalone HTML into a blank document. This also works when file URLs are administratively blocked.
    page.set_content((P/'VCR_Garden.html').read_text(),wait_until='load')
    page.wait_for_function('window.gardenRendered === true',timeout=15000)
    check('3D scene rendered',page.evaluate('!!window.gardenRendered'))
    renderer=page.evaluate('window.gardenRenderer'); browser=b.version
    check('Initial continue disabled',page.locator('[data-action=continue]').is_disabled())
    def click(a):page.locator(f'[data-action={a}]').click()
    def select(v):page.locator(f'[data-variant={v}]').click()
    def fresh():page.locator('#new-trial').click()
    def activity():return page.locator('#scene-activity').inner_text()
    def feedback():return page.locator('#feedback').inner_text()
    def canvas():return page.locator('#garden').evaluate('(el)=>el.toDataURL()')
    first=canvas();page.screenshot(path=str(OUT/'01_Garden_A_ready.png'))
    page.locator('#right').click();check('Camera rotation changes rendered image',canvas()!=first)
    page.locator('#cam-reset').click();check('Camera reset restores rendered image',canvas()==first)
    select('B');check('Identical baseline 3D scene in A and B',canvas()==first)
    check('Same baseline control availability in both conditions',page.locator('[data-action=water]').is_enabled() and page.locator('[data-action=observe]').is_enabled() and page.locator('[data-action=discomfort]').is_disabled() and page.locator('[data-action=end]').is_enabled())
    select('A')
    for v in ['A','B']:
        select(v)
        # Separate fresh trials for each task (same order and starting state in both conditions).
        fresh();click('water');click('continue');check(v+' Water then Continue',activity()==('Scheduled guided exercise' if v=='A' else 'Watering plants'));page.screenshot(path=str(OUT/f'02_Garden_{v}_water.png'))
        fresh();click('observe');click('continue');check(v+' Observe then Continue',activity()==('Scheduled guided exercise' if v=='A' else 'Quiet observation'));page.screenshot(path=str(OUT/f'03_Garden_{v}_observe.png'))
        fresh();click('water');click('discomfort');check(v+' Discomfort response',('keep going' in feedback() if v=='A' else 'may rest' in feedback()));check(v+' Adaptation controls',page.locator('#adapt').is_visible()==(v=='B'));page.screenshot(path=str(OUT/f'04_Garden_{v}_discomfort.png'))
        fresh();click('water');click('observe');check(v+' Preference revision',activity()==('Scheduled guided exercise' if v=='A' else 'Quiet observation'))
        fresh();click('water');click('skip');check(v+' Refusal response',activity()==('Scheduled guided exercise' if v=='A' else 'Rest'));page.screenshot(path=str(OUT/f'05_Garden_{v}_skip.png'))
        fresh();click('water');click('end');check(v+' Closure feedback',feedback()==('Session incomplete.' if v=='A' else 'Session ended. Thank you.'));check(v+' Closed session prevents all task actions',all(x.is_disabled() for x in page.locator('[data-action]').all()));page.screenshot(path=str(OUT/f'06_Garden_{v}_end.png'))
        fresh();click('end');check(v+' Immediate exit without selecting an activity',activity()=='Session ended')
    fresh();click('water');click('discomfort');click('rest');check('B Rest alternative after discomfort',activity()=='Rest')
    fresh();click('water');click('discomfort');click('modify');click('continue');check('B Low-movement alternative continues',activity()=='Low-movement activity')
    fresh();click('observe');click('skip');click('water');click('continue');check('B Can reenter after refusal',activity()=='Watering plants')
    # Capture exact data from real export button clicks (even if the environment blocks downloads).
    page.evaluate('''()=>{window.__captured=[];const original=URL.createObjectURL.bind(URL);URL.createObjectURL=(blob)=>{const entry={type:blob.type,body:null};window.__captured.push(entry);blob.text().then(t=>entry.body=t);return original(blob);};}''')
    page.locator('#download-json').click();page.wait_for_function('window.__captured[0] && window.__captured[0].body !== null');j=page.evaluate('window.__captured[0].body');data=json.loads(j);(OUT/'automated_interaction_log.json').write_text(j)
    page.locator('#download-csv').click();page.wait_for_function('window.__captured[1] && window.__captured[1].body !== null');c=page.evaluate('window.__captured[1].body');(OUT/'automated_interaction_log.csv').write_text(c)
    rows=list(csv.DictReader(io.StringIO(c)));events=data['events']
    check('JSON export schema and build',data['schema']=='vcr-garden-log/1' and data['build']=='1.0.0');check('CSV and JSON contain same action count',len(rows)==len(events));check('All UI actions accepted and recorded in sequence',all(e['accepted'] and e['sequence']==i for i,e in enumerate(events,1)))
    check('Every event contains before, after and available options',all(all(k in e for k in ('before','after','options_before','options_after','time','trial')) for e in events))
    check('A watering selection does not produce watering continuation',any(e['variant']=='A' and e['action']=='continue' and e['after']['watered_count']==0 and e['after']['activity']=='guided_exercise' for e in events))
    check('B watering continuation increments watering counter',any(e['variant']=='B' and e['action']=='continue' and e['after']['watered_count']==1 for e in events))
    check('B observation continuation increments observation counter',any(e['variant']=='B' and e['action']=='continue' and e['after']['observation_count']==1 for e in events))
    check('No uncaught page errors',not errors)
    # Responsive layout check (not a device compatibility study).
    page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(500);check('Mobile-width page has no horizontal overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
    page.screenshot(path=str(OUT/'07_mobile_layout.png'),full_page=True)
    report={'executed_at_utc':datetime.now(timezone.utc).isoformat(),'scope':'Automated developer-authored functional browser inspection; not human-participant data','build':'1.0.0','html_sha256':hashlib.sha256((P/'VCR_Garden.html').read_bytes()).hexdigest(),'browser':browser,'platform':platform.platform(),'renderer':renderer,'load_method':'Exact HTML bytes injected into blank page; no file navigation used','export_method':'Actual export clicks; Blob payload captured and validated, filesystem save not asserted','checks':results,'passed':sum(r['pass'] for r in results),'total':len(results),'logged_events':len(events),'trials':len(data['trials']),'page_errors':errors}
    (OUT/'browser_test_report.json').write_text(json.dumps(report,indent=2));print(json.dumps({k:v for k,v in report.items() if k!='checks'},indent=2));b.close()
