#!/usr/bin/env python3
"""Finds walls of text: opens every page of every open lesson, part by part, and counts the words she sees at once.
Not counted: buttons, the page heading bar, drawings, tables, quizzes and video links. Fails over 80 words.
Also fails if a raw "L_f" shows, or a worked example shows a symbol its lesson does not use (a = F/m shown as A = F/m).
  python3 tools/check-walls.py [subject]     Makes no API call. Needs Python playwright and Chrome (CHROME_PATH)."""
import http.server, json, os, sys, threading, functools, collections, statistics
from playwright.sync_api import sync_playwright
ROOT, LIMIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 80
SKIP = {'quiz', 'table'}
JS = r"""()=>{const r=document.getElementById('lessonInner');let n=0;const w=document.createTreeWalker(r,4);const bar=r.firstElementChild;
 while(w.nextNode()){const t=w.currentNode,e=t.parentElement;if(!t.textContent.trim()||bar.contains(e)||e.closest('button,.flag,.step-nav,.kp-part-foot,svg,table,.kp-video-strip,.pl-card a,script,style,.silver-slot'))continue;
  const d=e.closest('details:not([open])');if(d&&!e.closest('summary'))continue;if(!e.getClientRects().length)continue;n+=t.textContent.trim().split(/\s+/).length}
 const raw=(r.innerText.match(/\b[A-Z]_[a-z]+\b/)||[''])[0];
 const c=JSON.stringify((Lessons._data&&Lessons._data())||''),caps=[...r.querySelectorAll('.kp-worked p')].map(p=>(p.textContent.match(/^([^\s\d]{1,3}) ?=/)||[])[1]).filter(x=>x&&c.length>5&&!c.replace(/<[^>]+>/g,'').includes(x+' =')&&!c.replace(/<[^>]+>/g,'').includes(x+'='))[0]||'';
 return {n,raw:raw||caps,type:window.__t,part:(r.querySelector('.kp-part-count')||{}).textContent||'',next:!!document.getElementById('stepNextBtn'),more:!!r.querySelector('.kp-part-more:not([hidden])')}}"""
def main():
    subs = sys.argv[1:] or ['physics', 'geography']
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None; http.server.ThreadingHTTPServer.handle_error = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    seen, bad, errs, lessons, stuck = collections.defaultdict(list), [], [], 0, []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=['--no-sandbox'])
        g = b.new_context(viewport={'width': 1366, 'height': 860}, reduced_motion='reduce').new_page(); g.on('pageerror', lambda e: errs.append(str(e)))
        g.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        g.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); g.wait_for_function("typeof Ready!=='undefined'&&Ready.loaded")
        g.evaluate("()=>{const o=Record.step;Record.step=function(a,i,t){window.__t=t;return o.apply(this,arguments)}}")
        for sub in subs:
            d = json.load(open(os.path.join(ROOT, 'data', f'{sub}-syllabus.json'), encoding='utf-8-sig'))['topics']
            for code, tp in ([(x.get('code') or x['id'], x) for x in d] if isinstance(d, list) else d.items()):
                if tp.get('available') is False: continue
                for x in tp['subtopics']:
                    if x.get('available') is False: continue
                    g.evaluate("async a=>{showTopics(a[2]);window.__t='';await Lessons.open(a[0],a[0],a[1],a[2])}", [x['id'], code, sub]); g.wait_for_timeout(200)
                    on = g.query_selector('button:text-is("Carry on")')
                    if on: on.click(); g.wait_for_timeout(300)
                    lessons += 1
                    for k in range(300):
                        q = g.evaluate(JS); seen[q['type']].append(q['n'])
                        if q['raw']: errs.append(f"{x['id']} {q['type']} {q['part']}: wrong symbol on the page: {q['raw']}")
                        if q['n'] > LIMIT and q['type'] not in SKIP: bad.append((q['n'], x['id'], q['type'], q['part']))
                        if not (q['next'] or q['more']): break
                        g.evaluate("()=>{const b=document.getElementById('stepNextBtn');if(b)delete b.dataset.gated;Lessons._nextStep()}")
                    fwd, back = k, 0
                    while back < 400 and g.evaluate("()=>{const b=[...document.querySelectorAll('#lessonInner .step-nav button')].find(e=>!e.hidden&&/Back/.test(e.textContent));if(b)b.click();return !!b}"): back += 1
                    if fwd != back: stuck.append((x['id'], fwd, back))
        b.close()
    for t, n in sorted(seen.items(), key=lambda v: -max(v[1])): print(f'{t:10} {len(n):5} pages, typical {statistics.median(n):.0f} words, most {max(n)}' + ('  (not counted)' if t in SKIP else ''))
    for r in sorted(bad, reverse=True)[:40]: print('OVER ', *r)
    for r in stuck: print('BACK AND NEXT DO NOT MATCH', *r)
    for e in errs[:14]: print('ERROR ', e)
    print(f'{lessons} lessons, {len(bad)} pages over {LIMIT} words')
    sys.exit(1 if bad or errs or stuck or not lessons else 0)
main()
