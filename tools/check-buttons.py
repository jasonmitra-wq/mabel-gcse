#!/usr/bin/env python3
"""Presses every button on every screen (2026-12-22, no API).
  python3 tools/check-buttons.py [phone|laptop] [screen name part]
Needs playwright and Chrome (CHROME_PATH). For each screen: everything clickable must have a readable
label, and pressing it must change something. Every press starts from a fresh copy of the screen."""
import sys, os, json, re, threading, http.server, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SIZE = {'phone': (390, 844), 'laptop': (1366, 860)}
SEED = """()=>{const N='2026-12-20T10:00:00Z';['p1-energy-stores','p1-kinetic-potential','p2-current-voltage'].forEach(x=>{Store.markOpened(x);Store.markCovered&&Store.markCovered(x);Store.markFinished(x)});
 Store.setLastPosition({subtopicId:'p1-conservation',subtopicName:'Conservation of energy and energy dissipation',topicCode:'P1',subject:'physics'});
 Cards.saveFromLesson(['Energy is measured in joules','Power is energy per second','Kinetic energy depends on speed squared'],'Energy','p1-energy-stores');}"""
G = "showHome();"
def sub(s): return f"_activeSubject='{s}';showTopics();"
def top(s, c): return f"await Ready.load();_activeSubject='{s}';_syllabus={{topics:Ready._topics['{s}']}};HS.topic('{c}',Ready._topics['{s}']['{c}']);"
def les(i, c, s='physics'): return top(s, c) + f"await Lessons.open('{i}','{i}','{c}','{s}');"
STEP = "for(let k=0;k<%d;k++){const n=document.getElementById('stepNextBtn');if(!n)break;n.removeAttribute('data-gated');document.querySelector('.kp-part-all')?.click();Lessons._nextStep();}"
KEY = "AI.hasKey=()=>true;"
SCREENS = [('home', G), ('menu', G + "document.getElementById('hsMenuBtn').click();"), ('physics', sub('physics')), ('geography', sub('geography')), ('maths', "await Maths.open();"),
  ('topic P1', top('physics', 'P1')), ('topic P2', top('physics', 'P2')), ('topic G5', top('geography', 'G5')),
  ('electricity quick check offer', "await Ready.load();_activeSubject='physics';showSubtopics('P2',Ready._topics.physics.P2,{arrived:true});"), ('quick check', "Pilot.run('diagnostic');"), ('my record', "Pilot.showRecord();"),
  ('maths topic', "await Maths.open();Maths._showTopic('M2');"), ('maths question', "await Maths.open();await Maths._selectSubtopic('alg-equations','Solving linear equations','M2',false);"), ('maths test', "await Maths.open();Maths._startTest('M2','Algebra');"), ('maths warm-up', "await Maths.open();MathsWarmup.start(()=>Maths._showHome());"),
  ('cards', "showCardDeck();"), ('test form', "document.getElementById('hsMenuBtn').click();[...document.querySelectorAll('#hsMenu button')].find(b=>/ready for a test/.test(b.textContent)).click();"),
  ('test plan', "showTestPrep();await new Promise(r=>setTimeout(r,500));document.getElementById('testDate').value='2027-02-01';await _buildTestPlan();"),
  ('try again', "showErrorLog();"), ('words', "showWordsLearned();"), ('how it is going', "showDashboard();"), ('past sessions', "showSessionHistory();"),
  ] + [(f'slides {k + 1}', les('p1-energy-stores', 'P1') + STEP % k) for k in (0, 1, 2, 3)] + [('slides last', les('p1-energy-stores', 'P1') + STEP % 60), ('slides G5', les('g5-development', 'G5', 'geography')),
  ('AI lesson', KEY + les('p6-sound', 'P6')), ('AI lesson picture', KEY + les('p1-energy-stores', 'P1')), ('practice', les('p1-energy-stores', 'P1') + STEP % 60 + "Lessons._startPractice();")]
FIND = r"""()=>{const out=[];const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(r.width<2||r.height<2||c.visibility==='hidden'||c.display==='none'||+c.opacity===0)return false;
   const lp=document.getElementById('lessonPanel');if(lp.classList.contains('open')&&document.getElementById('main').contains(e))return false;const wu=document.getElementById('maths-warmup');if(wu&&!wu.contains(e))return false;const mn=document.getElementById('hsMenu');if(mn&&mn.contains(e)===false&&!e.closest('.hdr')&&mn.getClientRects().length)return false;const dlg=document.querySelector('.q-panel.open');if(dlg&&!dlg.contains(e)&&!e.closest('.hdr'))return false;return true};
   document.querySelectorAll('[data-chk]').forEach(e=>e.removeAttribute('data-chk'));
   [...document.querySelectorAll('button,a[href],summary,select,label,input[type=checkbox],input[type=radio],[onclick],[role=button],dfn,.gl-term,.subtopic-card,.topic-card,.mode-card')].filter(vis).forEach((e,i)=>{
     if(e.parentElement&&e.parentElement.closest('button,a[href]')&&!e.matches('button,a[href]'))return;if(e.matches('.glossary-backdrop'))return;
     const n=(e.getAttribute('aria-label')||e.innerText||e.getAttribute('title')||(e.labels&&e.labels[0]&&e.labels[0].innerText)||'').trim().replace(/\s+/g,' ');
     const icon=!/[A-Za-z0-9]/.test(e.innerText||'');e.setAttribute('data-chk',i);
     out.push({i,tag:e.tagName.toLowerCase(),name:n.slice(0,70),icon,off:!!e.disabled||getComputedStyle(e).pointerEvents==='none'||(e.tagName==='LABEL'&&!e.control)||e.classList.contains('unavailable')||e.matches('.maths-tab.active'),href:e.getAttribute('href')||'',type:e.type||'',kb:!(e.tagName==='A'&&!e.hasAttribute('href')&&!e.hasAttribute('tabindex'))&&(e.matches('button,a[href],summary,select,input,label')||e.tabIndex>=0),h:Math.round(e.getBoundingClientRect().height),w:Math.round(e.getBoundingClientRect().width)})});return out}"""
SIG = r"""()=>{let s=location.href+'|'+Math.round(scrollY/40)+'|';document.querySelectorAll('.lesson-panel,.q-panel').forEach(p=>{s+=p.className+Math.round(p.scrollTop/40)});s+=document.documentElement.dataset.tone+'|';
   s+=[...document.querySelectorAll('body *')].filter(e=>!e.children.length||e.matches('button,input,select,details')).map(e=>(e.textContent||'').slice(0,60)+(e.value||'')+(e.checked||'')+(e.open||'')+(e.disabled||'')+e.className+(e.getAttribute('style')||'')).join('~')+[...document.querySelectorAll('body *')].map(e=>typeof e.className==='string'?e.className:'').join('~');return s+JSON.stringify(localStorage)+(document.activeElement&&document.activeElement.tagName==='INPUT'?document.activeElement.id+'f':'')}"""
HEAD = "()=>{const l=document.getElementById('lessonPanel');return l&&l.classList.contains('open')?(document.getElementById('main').innerText||'').slice(0,60):null}"
HIDDEN = """([head,home])=>{const l=document.getElementById('lessonPanel'),open=!!l&&l.classList.contains('open');
   if(home&&(open||!document.querySelector('.hs-hello')))return 'DID NOT GO HOME';
   if(head!==null&&open&&(document.getElementById('main').innerText||'').slice(0,60)!==head)return 'THE PAGE CHANGED BEHIND THE LESSON';return ''}"""
def main():
    size = 'phone' if 'phone' in sys.argv else 'laptop'; pick = [a for a in sys.argv[1:] if a not in SIZE]
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
        def copyfile(self, *a):
            try: super().copyfile(*a)
            except (BrokenPipeError, ConnectionResetError): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_port}/'; faults = []; pressed = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=['--no-sandbox'])
        def fresh(js):
            c = b.new_context(viewport=dict(zip(('width', 'height'), SIZE[size])), reduced_motion='reduce'); g = c.new_page(); er = []; g.add_init_script('{let s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647}')   # the same questions every time
            g.on('pageerror', lambda e: er.append(str(e)[:160])); g.on('dialog', lambda d: (er.append('dialog'), d.accept())[1]); g.on('popup', lambda q: er.append('popup')); g.on('filechooser', lambda f: er.append('chooser')); g.on('download', lambda f: er.append('download'))
            g.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
            g.goto(base + 'index.html'); g.wait_for_function("typeof Ready!=='undefined'&&Ready.loaded"); g.evaluate(SEED); g.reload(); g.wait_for_function("typeof Ready!=='undefined'&&Ready.loaded"); g.wait_for_timeout(120)
            if js.startswith('SETTINGS'): g.goto(base + 'settings.html')
            else: g.evaluate("async()=>{" + js + "}")
            g.wait_for_timeout(900 if 'Lessons.open' in js else 450); return c, g, er
        for name, js in SCREENS + [('settings', 'SETTINGS')]:
            if pick and not any(q in name for q in pick): continue
            c, g, er = fresh(js)
            find = FIND if name != 'settings' else FIND.replace("const lp=document.getElementById('lessonPanel');if(lp.classList.contains('open')&&document.getElementById('main').contains(e))return false;", '')
            els = g.evaluate(find); f0 = len(faults)
            if er: faults.append((name, '(opening)', 'error: ' + er[0]))
            c.close()
            for e in els:
                lab = e['name'] or f"<{e['tag']} with no label>"
                if not e['name']: faults.append((name, lab, 'NO LABEL'))
                elif e['icon'] and e['tag'] in ('button', 'a') : faults.append((name, lab, 'only a symbol is visible'))
                if not e['kb']: faults.append((name, lab, 'cannot be reached with the keyboard'))
                if e['off'] or e['tag'] == 'select' or (e['tag'] == 'a' and e['href'].startswith('http')): continue
                if e['href'].startswith('mailto'): continue
                c, g, er = fresh(js); g.evaluate(find); before = g.evaluate(SIG); q = g.query_selector(f"[data-chk='{e['i']}']")
                if not q: c.close(); continue
                try: q.scroll_into_view_if_needed(timeout=1500); before = g.evaluate(SIG); head = g.evaluate(HEAD); q.click(timeout=2500)
                except Exception as x: faults.append((name, lab, 'could not be pressed: ' + re.sub(r'\s+', ' ', str(x))[120:520])); c.close(); continue
                pressed += 1; g.wait_for_timeout(500)
                try: after = g.evaluate(SIG)
                except Exception: g.wait_for_timeout(500); after = g.url
                # A page that changed behind an open lesson, or Home that did not go home, is a fault even though something changed.
                try: behind = name != 'settings' and g.evaluate(HIDDEN, [head, bool(re.fullmatch(r'\W*Home( School.*)?', lab))])
                except Exception: behind = ''
                if behind: faults.append((name, lab, behind))
                real = [x for x in er if x not in ('dialog', 'popup', 'chooser', 'download')]
                if real: faults.append((name, lab, 'error: ' + real[0]))
                elif after == before and not er: faults.append((name, lab, 'NOTHING HAPPENS'))
                c.close()
            print(f"{'ok  ' if len(faults) == f0 else 'FAIL'} {name}: {len(els)} clickable" + ''.join(f'\n       {l}: {w}' for _, l, w in faults[f0:]), flush=True)
        b.close()
    print(f'{size}: {pressed} pressed, {len(faults)} faults'); sys.exit(1 if faults else 0)
main()
