"""Line-engraving engine: every surface is shaded by ruled lines whose thickness follows the light."""
import numpy as np, cv2, math
U=3; OUT=2
class Plate:
    def __init__(s,w,h,seed=1):
        s.w,s.h=w,h;s.W,s.H=w*U,h*U
        s.ink=np.zeros((s.H,s.W),np.float32);s.tint=np.zeros_like(s.ink);s.hue=np.zeros((s.H,s.W),np.uint8)
        r=np.random.default_rng(seed);s.r=r
        n=lambda k:cv2.resize(r.normal(size=(s.H//k+2,s.W//k+2)).astype(np.float32),(s.W,s.H),interpolation=cv2.INTER_CUBIC)
        s.warp=n(90)*1.5+n(25)*.5; s.wob=n(14)*.07
        y,x=np.mgrid[0:s.H,0:s.W].astype(np.float32);s.X=x/U;s.Y=y/U
    def poly(s,pts):
        m=np.zeros((s.H,s.W),np.uint8);cv2.fillPoly(m,[np.round(np.array(pts)*U*16).astype(np.int32)],255,cv2.LINE_AA,4);return m
    def ell(s,cx,cy,rx,ry=None,rot=0):
        ry=ry or rx;t=np.linspace(0,2*math.pi,180);c,q=math.cos(rot),math.sin(rot);a,b=rx*np.cos(t),ry*np.sin(t)
        return s.poly(np.c_[cx+a*c-b*q,cy+a*q+b*c])
    def fill(s,m,u,tone,p=4.2,tint=0,line=1.5,cross=None):
        ys,xs=np.where(m>0)
        if not len(ys):return
        g=int(8);sl=(slice(max(0,ys.min()-g),ys.max()+g),slice(max(0,xs.min()-g),xs.max()+g))
        M=m[sl]/255.;t=np.broadcast_to(np.asarray(tone,np.float32),s.ink.shape)[sl]+s.wob[sl]*1.0
        def rule(u,t):
            f=np.mod((u[sl]*U+s.warp[sl])/(p*U),1);d=np.abs(f-.5)*p*U
            k=np.clip(t,0,1);k=np.where(k<.07,0,k)
            return np.clip((k*p*U/2-d)/.9+.5,0,1)*(k>0)
        i=rule(u,t)
        if cross is not None:i=np.maximum(i,rule(cross,np.clip((t-.45)*1.1,0,.6)))
        s.ink[sl]=s.ink[sl]*(1-M)+i*M;s.tint[sl]=s.tint[sl]*(1-M)+(1 if tint else 0)*M
        if tint:
            k=cv2.dilate((M>0).astype(np.uint8),np.ones((5,5),np.uint8))>0;h=s.hue[sl];h[k]=tint;s.hue[sl]=h
        if line:s.edge(m,line)
    def edge(s,m,w):
        c,_=cv2.findContours((m>127).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)
        for q in c:
            if len(q)<8:continue
            l=np.zeros_like(m);cv2.polylines(l,[q],True,255,max(1,int(round(w*U*.62))),cv2.LINE_AA);s.ink=np.maximum(s.ink,l/255.*(.9+s.wob*1.4).clip(.5,1))
    def stroke(s,pts,w=1.6):
        l=np.zeros((s.H,s.W),np.uint8);cv2.polylines(l,[np.round(np.array(pts)*U*16).astype(np.int32)],False,255,max(1,int(round(w*U*.62))),cv2.LINE_AA,4);s.ink=np.maximum(s.ink,l/255.)
    # ---- solids
    def bar(s,x0,y0,x1,y1,r,tint=0,p=3.6,dark=0,line=1.5,r2=None):
        """round rod between two points, lit from upper left"""
        L=math.hypot(x1-x0,y1-y0);tx,ty=(x1-x0)/L,(y1-y0)/L;nx,ny=-ty,tx
        if ny<0 or(ny==0 and nx<0):nx,ny=-nx,-ny
        r2=r2 or r;m=s.poly([(x0-nx*r,y0-ny*r),(x1-nx*r2,y1-ny*r2),(x1+nx*r2,y1+ny*r2),(x0+nx*r,y0+ny*r)])
        a=(s.X-x0)*tx+(s.Y-y0)*ty;R=r+(r2-r)*np.clip(a/L,0,1);d=((s.X-x0)*nx+(s.Y-y0)*ny)/R
        tone=.12+.85*np.clip((d+.35)/1.35,0,1)**1.7+.5*np.clip((-.72-d)/.28,0,1)+dark
        s.fill(m,d*r,tone.astype(np.float32),min(p,max(r/2.2,1.9)),tint,line)
    def ball(s,cx,cy,r,tint=0,p=3.4,line=1.5,base=.04):
        d=np.hypot(s.X-cx,s.Y-cy)/r;l=np.hypot(s.X-cx+r*.35,s.Y-cy+r*.38)/r
        s.fill(s.ell(cx,cy,r),np.hypot(s.X-cx+r*.2,s.Y-cy+r*.22),(base+.8*np.clip(l-.35,0,2)**1.35).astype(np.float32),min(p,max(r/3.4,1.8)),tint,line)
    def disc(s,cx,cy,r,tone=.3,tint=0,p=3.4,line=1.5,ang=.6):
        s.fill(s.ell(cx,cy,r),s.X*math.sin(ang)+s.Y*math.cos(ang),tone+.0*s.X,p,tint,line)
    def ring(s,cx,cy,r0,r1,tint=0,p=2.6,line=1.4,dark=0):
        m=cv2.subtract(s.ell(cx,cy,r1),s.ell(cx,cy,r0));R=np.hypot(s.X-cx,s.Y-cy);q=(R-r0)/(r1-r0)
        lt=((s.X-cx)+(s.Y-cy))/(1.414*np.maximum(R,1));tone=.38+.36*lt*np.sign(q-.5)*np.clip(np.abs(q-.5)*3,0,1)+.1*lt+dark
        s.fill(m,R,tone.astype(np.float32),p,tint,line)
    def gear(s,cx,cy,r,n,tint=0,thick=7,spokes=5,phase=0.,tone=.3):
        def outline(ox,oy):
            P=[];th=r*.17
            for i in range(n):
                a=phase+2*math.pi*i/n;h=2*math.pi/n
                for f,rr in((-.30,r-th),(-.18,r),(.18,r),(.30,r-th)):P.append((cx+ox+rr*math.cos(a+f*h),cy+oy+rr*math.sin(a+f*h)))
            return P
        for k in range(int(thick),0,-1):
            pass
        side=s.poly(outline(thick*.8,thick*.8))
        for k in range(1,int(thick)):side=cv2.max(side,s.poly(outline(k*.8,k*.8)))
        s.fill(side,s.X-s.Y,.82+0*s.X,2.6,tint,1.2)
        m=s.poly(outline(0,0));holes=np.zeros_like(m)
        if spokes and r>26:
            for i in range(spokes):
                a0=2*math.pi*i/spokes+phase;w=2*math.pi/spokes;g=.17*w
                t=np.linspace(a0+g,a0+w-g,18);ro,ri=r*.66,r*.36
                holes=cv2.max(holes,s.poly([(cx+ro*math.cos(q),cy+ro*math.sin(q)) for q in t]+[(cx+ri*math.cos(q),cy+ri*math.sin(q)) for q in t[::-1]]))
        keep=s.ink.copy(),s.tint.copy()
        lt=((s.X-cx)+(s.Y-cy))/r
        s.fill(m,s.X*.35+s.Y,(tone+.16*lt).astype(np.float32),3.0,tint,1.5)
        if holes.any():s.fill(holes,s.X-s.Y,.93+0*s.X,2.4,0,1.3)
        s.ring(cx,cy,r*.13,r*.24,tint,2.2);s.disc(cx,cy,r*.12,.7,0,2)
    def wheel(s,cx,cy,r,n=12,tint=1,rim=3):
        s.ring(cx,cy,r-9,r,0,2.2,1.6,.42);s.ring(cx,cy,r-20,r-9,rim,2.4)
        for i in range(n):
            a=2*math.pi*i/n+.13;s.bar(cx+14*math.cos(a),cy+14*math.sin(a),cx+(r-19)*math.cos(a),cy+(r-19)*math.sin(a),3.4,0,1.9,0,1.1,2.4)
        s.ball(cx,cy,r*.19,tint);s.ball(cx,cy,r*.08,tint)
    def rivets(s,pts,r=2.6):
        for x,y in pts:s.ball(x,y,r,1,1.8,1.0)
    def shadow(s,cx,cy,rx,ry,k=.62):
        q=np.hypot((s.X-cx)/rx,(s.Y-cy)/ry);m=((q<1)*255).astype(np.uint8);t=(k*np.clip(1.15-q,0,1)**.7).astype(np.float32)
        g=np.where(s.ink>0,1,0);f=np.mod((s.Y*U+s.warp*1.2)/(4.4*U),1);i=np.clip((t*4.4*U/2-np.abs(f-.5)*4.4*U)/.9+.5,0,1)*(q<1)*(t>.05)
        s.ink=np.maximum(s.ink,i)
    def puff(s,cx,cy,r,k=7,seed=0):
        q=np.random.default_rng(seed);P=[];a0=q.uniform(0,6)
        for i in range(k):
            a=a0+2*math.pi*i/k;R=r*q.uniform(.78,1.05);b=r*q.uniform(.40,.52)
            ox,oy=cx+R*.62*math.cos(a)*1.2,cy+R*.62*math.sin(a)*.82
            P.append((ox,oy,b))
        m=np.zeros((s.H,s.W),np.uint8)
        for ox,oy,b in P:m=cv2.max(m,s.ell(ox,oy,b))
        m=cv2.max(m,s.ell(cx,cy,r*.7,r*.52));d=((s.X-cx)*.45+(s.Y-cy))/r
        s.fill(m,np.hypot(s.X-cx,(s.Y-cy)*1.3-r*.4),(.46*np.clip(d+.05,0,1)).astype(np.float32),4.4,0,1.5)
        for ox,oy,b in P[::2]:
            t=np.linspace(2.6,4.9,16)+q.uniform(-.4,.4);s.stroke(np.c_[ox+b*.62*np.cos(t),oy+b*.62*np.sin(t)],1.0)
    def dial(s,cx,cy,r,needle=-.6,ticks=9):
        s.ring(cx,cy,r*.82,r,1,2.4,1.6);s.fill(s.ell(cx,cy,r*.82),s.X,0*s.X,4,0,1.2)
        for i in range(ticks):
            a=math.radians(140+260*i/(ticks-1));s.stroke([(cx+r*.62*math.cos(a),cy+r*.62*math.sin(a)),(cx+r*.76*math.cos(a),cy+r*.76*math.sin(a))],1.5)
        if needle is not None:s.stroke([(cx-r*.15*math.cos(needle),cy-r*.15*math.sin(needle)),(cx+r*.6*math.cos(needle),cy+r*.6*math.sin(needle))],2.4);s.ball(cx,cy,r*.1,1,1.8,1)
    def elbow(s,cx,cy,R,r,a0,a1,tint=1):
        t=np.linspace(a0,a1,40);m=s.poly([(cx+(R+r)*math.cos(q),cy+(R+r)*math.sin(q)) for q in t]+[(cx+(R-r)*math.cos(q),cy+(R-r)*math.sin(q)) for q in t[::-1]])
        d=np.hypot(s.X-cx,s.Y-cy);q=(d-R)/r;ny=(s.Y-cy)/np.maximum(d,1);nx=(s.X-cx)/np.maximum(d,1);e=q*np.clip((ny+nx*.4)*2.2,-1,1)
        s.fill(m,d,(.12+.85*np.clip((e+.35)/1.35,0,1)**1.7).astype(np.float32),max(r/2.2,1.9),tint,1.5)
    DAY=dict(ink=(20,26,30),lut=[(0,0,0),(64,140,198),(158,130,72),(56,80,190),(98,142,98)],a=.80)
    NIGHT=dict(ink=(208,234,243),lut=[(0,0,0),(66,142,204),(176,142,74),(72,96,206),(104,152,104)],a=.74)
    def save(s,f,off=1.2):
        k=int(off*U);T0=np.roll(cv2.GaussianBlur(s.tint,(0,0),1.1),(k,k),(0,1));hue=np.roll(s.hue,(k,k),(0,1))
        for th,suf in((s.DAY,''),(s.NIGHT,'_n')):
            T=T0*th['a'];A=s.ink.clip(0,1);al=A+T*(1-A);L=np.array(th['lut'],np.float32)[hue];rgb=np.zeros((s.H,s.W,3),np.float32)
            for c in range(3):rgb[:,:,c]=(th['ink'][c]*A+L[:,:,c]*T*(1-A))/np.maximum(al,1e-4)
            o=np.dstack([rgb*al[:,:,None],al*255]);o=cv2.resize(o,(s.w*OUT,s.h*OUT),interpolation=cv2.INTER_AREA)
            a=o[:,:,3:4]/255.;o[:,:,:3]=o[:,:,:3]/np.maximum(a,1e-4);o=o.clip(0,255).astype(np.uint8)
            from PIL import Image
            Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA)).quantize(160,method=Image.Quantize.FASTOCTREE).save(f.replace('.png',suf+'.png'))
