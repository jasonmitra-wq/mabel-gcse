#!/usr/bin/env python3
"""Finds text she cannot read: opens every page of every open lesson, day and evening, and compares each word's colour
with what is behind it. Prints anything under 3 to 1.  python3 tools/check-contrast.py [day|evening] [subject]
Makes no API call. Needs Python playwright and Chrome (CHROME_PATH)."""
import http.server, json, os, sys, threading, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = r"""()=>{const P=c=>{const m=c.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]},mix=(a,b)=>{const t=a.length>3?a[3]:1;return [0,1,2].map(i=>a[i]*t+b[i]*(1-t))},
 L=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
 const root=document.getElementById('lessonPanel').classList.contains('open')?document.getElementById('lessonPanel'):document.body,out=[],w=document.createTreeWalker(root,4);
 while(w.nextNode()){const n=w.currentNode,s=n.textContent.trim();if(!s||s.length<2)continue;const e=n.parentElement;if(e.closest('svg,script,style,option,[hidden]')||!e.getClientRects().length||getComputedStyle(e).visibility==='hidden')continue;
  const st=[];let a=e,op=1;while(a){const cs=getComputedStyle(a);op*=+cs.opacity;const gr=cs.backgroundImage.includes('gradient')&&cs.backgroundImage.match(/rgba?\([^)]*\)/);st.push(gr?P(gr[0]):P(cs.backgroundColor));a=a.parentElement}
  let bg=P(getComputedStyle(document.documentElement).backgroundColor);if((bg[3]??1)===0)bg=[255,255,255];for(const c of st.reverse())bg=mix(c.length>3?c:[...c,1],bg);
  const c=P(getComputedStyle(e).color);const fg=mix([c[0],c[1],c[2],(c[3]??1)*op],bg);const x=L(fg),y=L(bg),r=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);if(r<3)out.push(r.toFixed(1)+' '+e.tagName.toLowerCase()+'.'+(e.className||'')+' '+s.slice(0,40))}return out}"""
def main():
    tones = [a for a in sys.argv[1:] if a in ('day', 'evening')] or ['day', 'evening']; subs = [a for a in sys.argv[1:] if a not in ('day', 'evening')] or ['physics', 'geography']
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None; H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f'http://127.0.0.1:{srv.server_port}/index.html'
    bad, pages, seen = 0, 0, {}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=['--no-sandbox'])
        for tone in tones:
            g = b.new_context(viewport={'width': 1366, 'height': 860}, reduced_motion='reduce').new_page(); g.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
            g.goto(U); g.evaluate("t=>localStorage.setItem('mabel_hs_tone',JSON.stringify(t))", tone); g.reload(); g.wait_for_function("typeof Ready!=='undefined'&&Ready.loaded")
            g.evaluate("t=>{document.documentElement.dataset.tone=t}", tone)
            for sub in subs:
                d = json.load(open(os.path.join(ROOT, 'data', f'{sub}-syllabus.json'), encoding='utf-8-sig'))['topics']
                T = [(x.get('code') or x['id'], x) for x in d] if isinstance(d, list) else list(d.items())
                g.evaluate("s=>showTopics(s)", sub); g.wait_for_timeout(300)
                for code, tp in T:
                    if tp.get('available') is False or (sub == 'geography' and code != 'G5'): continue
                    ids = [x['id'] for x in tp['subtopics'] if x.get('available') is not False]
                    for i in ids:
                        try: g.evaluate("async a=>{await Lessons.open(a[0],a[0],a[2],a[1])}", [i, sub, code])
                        except Exception: continue
                        g.wait_for_timeout(120); last = None
                        for _ in range(200):
                            pages += 1
                            for f in g.evaluate(JS):
                                k = (tone, f.split(' ', 2)[1]); bad += 1
                                if k not in seen: seen[k] = [0, i, f]
                                seen[k][0] += 1
                            n = g.query_selector('#stepNextBtn')
                            if not n: break
                            g.evaluate("()=>{const b=document.getElementById('stepNextBtn');delete b.dataset.gated;b.click()}")
            src = open(os.path.join(ROOT, 'tools', 'check-buttons.py'), encoding='utf-8').read().split('def main()')[0]; ns = {'__file__': os.path.join(ROOT, 'tools', 'x.py')}; exec(src, ns)
            for name, js in ns['SCREENS'].items() if isinstance(ns['SCREENS'], dict) else ns['SCREENS']:
                if name.startswith('slides'): continue
                g.goto(U.replace('index', 'settings') if name == 'settings' else U); g.wait_for_timeout(300); g.evaluate(ns['SEED']); g.evaluate("t=>localStorage.setItem('mabel_hs_tone',JSON.stringify(t))", tone); g.reload(); g.wait_for_timeout(500); g.evaluate("t=>{document.documentElement.dataset.tone=t}", tone)
                if name != 'settings': g.evaluate('async()=>{' + js + '}')
                g.wait_for_timeout(500); pages += 1
                for f in g.evaluate(JS):
                    k = (tone, name + f.split(' ', 2)[1]); bad += 1
                    if k not in seen: seen[k] = [0, name, f]
                    seen[k][0] += 1
        b.close()
    srv.shutdown()
    for (tone, _), (n, i, f) in sorted(seen.items(), key=lambda x: -x[1][0]): print(f'FAIL {tone:8} x{n:<4} {i}: {f}')
    print(f'{pages} pages, {bad} pieces of text too faint to read'); sys.exit(1 if bad else 0)
main()
