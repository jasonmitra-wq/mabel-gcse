"""Home School engravings for the subject pages: the globe and abacus, the seven Geography topics and the Maths topics (2026-12-22).
   python3 subjects.py  writes PNG pairs here; copy them to img/home-school/."""
from engrave import *
from kit import base
import sys
pi=math.pi
def sm(P,x,y,rx,k=.7): P.shadow(x,y,rx,13,k)
def poly(P,pts,u,t,p=3.2,h=0,l=1.6): P.fill(P.poly(pts),u,np.broadcast_to(np.asarray(t,np.float32),P.X.shape).astype(np.float32),p,h,l)
def geography():
    P=Plate(300,300,51);Z=0*P.X;base(P,150,254,62);P.bar(150,254,150,226,7,1,2.2);P.ball(150,226,11,1);P.ball(150,130,82,2,3.6,1.8,.12);c=P.ell(150,130,81)
    def land(pts):
        m=cv2.min(P.poly(pts),c);t=(.16+.6*np.clip((np.hypot(P.X-122,P.Y-98)-50)/90,0,1)).astype(np.float32);P.fill(m,P.X+P.Y*.4,t,3.2,4,1.5)
    land([(140,104),(152,98),(166,100),(180,104),(192,106),(200,120),(212,126),(204,142),(196,154),(192,172),(180,190),(170,186),(166,168),(162,152),(150,148),(138,146),(130,132),(132,114)])
    land([(136,90),(142,78),(150,76),(152,64),(164,54),(180,58),(204,66),(222,84),(232,104),(222,110),(212,102),(200,98),(190,94),(178,96),(168,90),(158,94),(148,96)])
    land([(66,112),(82,118),(98,130),(108,142),(104,158),(94,174),(88,192),(78,184),(70,164),(62,140)]);land([(84,62),(104,54),(112,62),(100,76),(92,92),(80,98),(70,92)]);P.edge(c,1.8)
    R=math.radians;o=[(150+97*math.cos(q),130+97*math.sin(q)) for q in np.linspace(R(-66),R(114),70)];i=[(150+88*math.cos(q),130+88*math.sin(q)) for q in np.linspace(R(114),R(-66),70)]
    P.fill(P.poly(o+i),np.hypot(P.X-150,P.Y-130),.42+Z,2.2,1,1.6)
    for a in(-66,114):P.ball(150+92*math.cos(R(a)),130+92*math.sin(R(a)),9,1)
    return P
def beads(P,x,y,h):P.fill(P.ell(x,y,8,14),P.Y,(.10+.7*np.clip((P.Y-y+4)/16,0,1)).astype(np.float32),2.4,h,1.5)
def maths():
    P=Plate(300,300,52);sm(P,150,262,128)
    for y in(60,250):P.bar(34,y,266,y,9,1,2.6)
    for x in(44,256):P.bar(x,48,x,262,9,1,2.6)
    for y,h,l,r in((94,3,3,5),(132,2,6,2),(170,1,4,4),(208,4,2,6)):
        P.bar(54,y,246,y,1.8,0,1.6)
        for i in range(l):beads(P,66+i*16,y,h)
        for i in range(r):beads(P,234-i*16,y,h)
    return P
# ---- Geography
def hazards():
    P=Plate(300,300,61);sm(P,150,262,134)                    # a volcano
    for x,y,r,q in((150,44,30,3),(114,34,22,5),(188,32,22,8),(150,20,20,9)):P.puff(x,y,r,7,q)
    poly(P,[(24,260),(74,196),(108,132),(126,96),(174,96),(192,132),(228,196),(276,260)],P.X*.55+P.Y*.2,.18+.62*np.clip((P.X-140)/110,0,1),4.0)
    poly(P,[(126,96),(174,96),(180,110),(168,118),(172,150),(182,176),(174,204),(160,176),(156,140),(148,152),(140,190),(130,214),(126,176),(134,140),(130,118),(120,110)],P.Y,.35,2.8,3)
    P.fill(P.ell(150,97,25,6),P.Y,.9+0*P.X,2,3,1.6);return P
def living():
    P=Plate(300,300,62);sm(P,150,264,112);t=np.linspace(0,1,12)  # a palm and a broad tree
    P.bar(196,260,190,150,8,1,2.4,0,1.5,6)
    for x,y,r,q in((190,118,50,2),(154,134,30,4),(228,134,30,6),(190,88,34,8)):
        P.fill(P.ell(x,y,r,r*.74),np.hypot(P.X-x+r*.3,P.Y-y+r*.4),(.16+.62*np.clip((P.X-x+P.Y-y)/r*.7+.3,0,1)).astype(np.float32),3.2,4,1.5)
    tr=[(84+18*math.sin(q*1.5),260-150*q) for q in t]
    for a,b in zip(tr,tr[1:]):P.bar(*a,*b,6,1,2.2)
    tx,ty=tr[-1]
    for a,l in((-2.9,60),(-2.4,58),(-1.75,52),(-1.1,54),(-.5,58),(.0,54)):
        q=np.linspace(0,1,16);u=np.c_[tx+l*q*math.cos(a),ty+l*q*math.sin(a)+34*q*q];d=np.gradient(u,axis=0);d/=np.hypot(*d.T)[:,None];n=np.c_[-d[:,1],d[:,0]]*(9*np.sin(q*pi)**.7)[:,None]
        poly(P,np.r_[u+n,(u-n)[::-1]],P.X*math.cos(a+1)+P.Y*math.sin(a+1),.38,2.6,4,1.4)
    for x in(tx-5,tx+6):P.ball(x,ty+8,6,1,2)
    return P
def landscapes():
    P=Plate(300,300,63);Z=0*P.X                                # a lighthouse on a cliff
    poly(P,[(28,262),(28,232),(272,232),(272,262)],P.Y+3*np.sin(P.X/9),.42,4.2,2,0)
    poly(P,[(150,250),(158,214),(150,186),(164,168),(276,168),(276,250)],P.Y*.3+P.X*.9,.24+.3*np.clip((P.X-150)/60,0,1),4.0)
    poly(P,[(158,160),(276,160),(276,170),(156,170)],P.X,.4,2.4,4)
    for x,y in((52,238),(98,246),(136,240)):P.stroke([(x-14,y),(x-6,y-5),(x+2,y),(x+10,y-5),(x+18,y)],1.8)
    P.bar(222,162,222,64,17,0,2.8,0,1.6,12)
    for y0,y1,w in((138,116,15.6),(92,72,12.8)):poly(P,[(222-w-1,y0),(222+w+1,y0),(222+w,y1),(222-w,y1)],P.X,.25+.5*np.clip((P.X-222)/14,0,1),2.6,3)
    poly(P,[(202,64),(242,64),(242,56),(202,56)],P.Y,.4,2,1);poly(P,[(211,56),(233,56),(233,34),(211,34)],P.X,.05,3,1);P.fill(P.poly([(205,34),(239,34),(222,16)]),P.X,.5+Z,2.4,3,1.6)
    for s in(-1,1):
        for a in(-.22,0,.22):P.stroke([(222+s*24*math.cos(a),45+24*math.sin(a)),(222+s*(62 if s<0 else 46)*math.cos(a),45+(62 if s<0 else 46)*math.sin(a))],1.4)
    P.shadow(150,266,120,9,.5);return P
def urban():
    P=Plate(300,300,64);sm(P,150,262,132);Z=0*P.X               # a town
    def b(x,y,w,h,roof=0,win=(2,3),bh=0):
        poly(P,[(x,260),(x+w,260),(x+w,y),(x,y)],P.X,.16+.34*np.clip((P.X-x-w*.55)/(w*.45),0,1),3.2,h)
        if roof:poly(P,[(x-5,y),(x+w+5,y),(x+w/2,y-roof)],P.Y,.42,2.8,2)
        nx,ny=win
        for i in range(nx):
            for j in range(ny):
                cx=x+w*(i+1)/(nx+1);cy=y+18+j*28
                if cy<240:poly(P,[(cx-5,cy-7),(cx+5,cy-7),(cx+5,cy+7),(cx-5,cy+7)],P.X,.92,2,0,1.2)
    b(118,70,58,0,0,(3,6));b(196,112,46,3,0,(2,5));b(30,150,52,3,34,(2,3));b(84,176,44,0,28,(1,2));b(232,176,42,0,26,(1,2));b(166,190,44,3,28,(1,2))
    P.bar(147,70,147,34,3,1,2);P.dial(147,96,15,-.9,5);P.bar(214,112,214,88,6,1,2)
    for x,y,r,q in((222,70,12,3),(236,56,16,4)):P.puff(x,y,r,7,q)
    return P
def economy():
    P=Plate(300,300,65);sm(P,150,264,130)                       # a factory and its wheel
    for x,h in((66,74),(104,92)):
        P.bar(x,190,x,h,11,3,2.6,0,1.5,9);poly(P,[(x-13,h),(x+13,h),(x+15,h-9),(x-15,h-9)],P.Y,.4,2,1)
    for x,y,r,q in((78,42,16,2),(104,28,21,3),(138,22,25,6)):P.puff(x,y,r,7,q)
    for i in range(4):x=128+i*36;poly(P,[(x,188),(x+36,188),(x+36,146)],P.X-P.Y,.34,3,2)
    poly(P,[(40,260),(272,260),(272,186),(40,186)],P.Y,.18+.26*np.clip((P.X-190)/80,0,1),3.4)
    for x in(66,104,142):poly(P,[(x-11,206),(x+11,206),(x+11,232),(x-11,232)],P.X,.9,2.2,0,1.4)
    P.gear(218,222,32,12,1,4,5);return P
def resources():
    P=Plate(300,300,66);base(P,150,252,96)                       # a hand pump and a bucket
    P.bar(126,250,126,96,17,4,3);P.bar(126,100,126,84,21,1,2.4);P.ball(126,76,10,1)
    P.bar(126,84,196,58,5,1,2.2);P.ball(200,57,8,1);P.bar(136,132,186,132,8,4,2.2);P.elbow(184,146,14,8,-pi/2,0,4);P.bar(198,146,198,158,8,4,2.2)
    for i in range(3):P.stroke([(194+i*4,168),(194+i*4,196)],1.6)
    for y in(150,196):P.bar(107,y,145,y,4,1,2)
    poly(P,[(170,204),(226,204),(218,250),(178,250)],P.X,.14+.6*np.clip((P.X-196)/30,0,1),3,3);P.fill(P.ell(198,204,28,7),P.Y,.5+0*P.X,2.2,2,1.6);poly(P,[(173,220),(223,220),(222,227),(174,227)],P.X,.5,2,1);return P
def skills():
    P=Plate(300,300,67);sm(P,150,262,120)                       # a map and a compass
    pts=[(36,86),(92,66),(150,86),(208,66),(264,86),(264,228),(208,208),(150,228),(92,208),(36,228)];poly(P,pts,P.X,.03,3)
    for a,b in(((36,86),(92,208)),((150,86),(208,208))):poly(P,[(a[0],a[1]),(a[0]+56,a[1]-20),(a[0]+56,a[1]+122),(a[0],a[1]+142)],P.X-P.Y*.3,.17,3.6)
    for x,y0,y1 in((92,66,208),(150,86,228),(208,66,208)):P.stroke([(x,y0),(x,y1)],2)
    m=P.poly(pts)
    for r in(14,25,37):
        t=np.linspace(0,2*pi,50);P.stroke(np.c_[88+r*1.1*np.cos(t),126+r*.8*np.sin(t+.3)],1.4)
    P.stroke([(40,196),(74,184),(104,192),(140,176),(176,186)],3.2);P.stroke([(58,220),(110,206)],1.4)
    P.ring(214,170,40,52,1,2.4,1.8);P.fill(P.ell(214,170,40),P.X,0*P.X,4,0,1.4)
    for k in range(12):a=k*pi/6;P.stroke([(214+33*math.cos(a),170+33*math.sin(a)),(214+38*math.cos(a),170+38*math.sin(a))],1.6)
    poly(P,[(214-7,170+7),(214+7,170-7),(214-22,170-24)],P.X,.5,2,3);poly(P,[(214-7,170+7),(214+7,170-7),(214+22,170+24)],P.X,.5,2,2);P.ball(214,170,5,1,1.8);return P
# ---- Maths
def algebra():
    P=Plate(300,300,71);base(P,150,252,84);poly(P,[(140,252),(160,252),(155,96),(145,96)],P.X,.35,2.6);P.bar(46,100,254,100,6,1,2.4);P.ball(150,100,14,1);P.ball(150,74,8,1);P.bar(150,92,150,80,4,1,2)
    for x in(54,246):
        for d in(-32,32):P.stroke([(x,104),(x+d,184)],1.3)
        poly(P,[(x-40,184),(x+40,184),(x+26,198),(x-26,198)],P.Y,.45,2.2,1)
    for x in(34,72):poly(P,[(x-15,184),(x+15,184),(x+15,154),(x-15,154)],P.X+P.Y,.14,3.4,2);P.stroke([(x-7,161),(x+7,177)],3);P.stroke([(x+7,161),(x-7,177)],3)
    for x,y in((226,176),(246,176),(266,176),(236,160),(256,160),(246,144)):P.ball(x,y,8.6,3,2.2)
    return P
def ratio():
    P=Plate(300,300,72);base(P,150,254,96);P.bar(106,254,106,152,8,0,2.4);P.bar(207,254,207,152,6,0,2.2);P.gear(106,152,66,20,1,6,6);P.gear(207,152,33,10,3,6,5,.16);return P
def geometry():
    P=Plate(300,300,73);sm(P,150,264,112)                       # dividers over a circle and a set square
    poly(P,[(40,256),(40,136),(160,256)],P.X+P.Y,.32,3.2,1);poly(P,[(62,236),(62,190),(108,236)],P.X,.0,3)
    t=np.linspace(0,2*pi,80);P.stroke(np.c_[196+62*np.cos(t),196+52*np.sin(t)],2.4)
    P.bar(178,70,134,196,6,1,2.2,0,1.5,3.5);P.bar(186,70,246,186,6,1,2.2,0,1.5,3.5);P.stroke([(134,196),(131,208)],2.6);P.stroke([(246,186),(251,198)],2.6);P.ball(182,64,14,1);P.bar(182,52,182,30,5,1,2);return P
def probability():
    P=Plate(300,300,74);sm(P,150,258,122)
    def die(x,y,s,h,f,g,k):
        q=s*.42;poly(P,[(x,y),(x+s,y),(x+s,y+s),(x,y+s)],P.Y,.10,3.6,h);poly(P,[(x,y),(x+q,y-q),(x+s+q,y-q),(x+s,y)],P.X+P.Y,.05,3.2,h);poly(P,[(x+s,y),(x+s+q,y-q),(x+s+q,y+s-q),(x+s,y+s)],P.Y,.55,2.8,h)
        for a,b in f:P.fill(P.ell(x+s*a,y+s*b,s*.085),P.X,.98+0*P.X,2,0,1)
        for a,b in g:P.fill(P.ell(x+s*a+q*b,y-q*b,s*.085,s*.05),P.X,.98+0*P.X,2,0,1)
        for a,b in k:P.fill(P.ell(x+s+q*a,y+s*b-q*a,s*.045,s*.085),P.X,.98+0*P.X,2,0,1)
    c=[(.25,.25),(.75,.25),(.25,.75),(.75,.75)]
    die(44,152,98,3,c+[(.5,.5)],[(.5,.5)],[(.3,.3),(.7,.75)]);die(182,186,66,2,c[1:3]+[(.5,.5)],[(.3,.3),(.7,.7)],[(.5,.5)]);return P
def statistics():
    P=Plate(300,300,75);base(P,150,252,112)
    for x,h,c in((66,64,3),(108,112,2),(150,164,1),(192,128,4),(234,84,3)):P.bar(x,250,x,250-h,15,c,2.8);P.fill(P.ell(x,250-h,15,5),P.Y,.2+0*P.X,2.4,c,1.5)
    return P
ALL=dict(geography=geography,maths=maths,hazards=hazards,living=living,landscapes=landscapes,urban=urban,economy=economy,resources=resources,skills=skills,algebra=algebra,ratio=ratio,geometry=geometry,probability=probability,statistics=statistics)
if __name__=='__main__':
    out=sys.argv[1] if len(sys.argv)>1 else '.'
    for k,f in ALL.items():
        if len(sys.argv)>2 and k not in sys.argv[2:]:continue
        f().save(f'{out}/{k}.png')
