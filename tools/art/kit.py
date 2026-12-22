from engrave import *
from car import cat
import sys
pi=math.pi
def base(P,cx,y,w,h=16):
    P.fill(P.poly([(cx-w,y),(cx+w,y),(cx+w+8,y+h),(cx-w-8,y+h)]),P.Y,(.25+.6*np.clip((P.Y-y)/h,0,1)).astype(np.float32),2.8,0,1.6);P.shadow(cx,y+h+4,w+44,13,.7)
def energy():
    P=Plate(300,300,11)                                   # flywheel engine
    P.shadow(150,266,140,14,.75);P.bar(30,250,270,250,11,0,2.8)
    P.bar(60,240,60,150,24,3,3.2);P.fill(P.poly([(32,150),(88,150),(88,138),(32,138)]),P.Y,.35+0*P.X,2.2,1,1.5);P.fill(P.poly([(32,240),(88,240),(88,228),(32,228)]),P.Y,.5+0*P.X,2.2,1,1.5)
    P.bar(60,138,60,84,4.5,1,2);P.bar(60,82,196,146,6,0,2.2)
    P.bar(196,240,196,150,9,0,2.6);P.wheel(196,146,86,8);P.ball(60,82,9,1);P.ball(196,146,17,1);P.rivets([(40,144),(60,144),(80,144)]);return P
def electricity():
    P=Plate(300,300,12);base(P,150,250,96)                 # two globes and a spark
    for x in(92,208):
        P.bar(x,250,x,126,8,1,2.4)
        for y in(236,216,196):P.bar(x-15,y,x+15,y,5,0,2)
        P.ball(x,96,34,3 if x<150 else 2,3.2)
    P.bar(150,250,150,214,20,0,3)
    for i in range(7):P.bar(129,216+i*5,171,216+i*5,2.3,1,1.4,0,.9)
    z=[(126,92),(136,80),(140,98),(152,78),(157,101),(166,84),(174,94)];P.stroke(z,2.4)
    for a in(-1.9,-1.55,-1.2,1.3,1.6,1.9):P.stroke([(150+26*math.cos(a),88+26*math.sin(a)),(150+40*math.cos(a),88+40*math.sin(a))],1.3)
    return P
def particles():
    P=Plate(300,300,13);base(P,150,254,74)                 # bell jar of particles
    P.fill(P.poly([(74,242),(226,242),(226,254),(74,254)]),P.Y,.4+0*P.X,2.2,1,1.6)
    t=np.linspace(pi,2*pi,40);dome=[(90,242),(90,128)]+[(150+60*math.cos(a),118+62*math.sin(a)) for a in t]+[(210,128),(210,242)]
    P.fill(P.poly(dome),P.X,(.55*np.clip((P.X-188)/22,0,1)+.3*np.clip((98-P.X)/10,0,1)).astype(np.float32),3,0,1.8);P.ball(150,48,9,1)
    for j,y in enumerate((230,212,194)):
        for i in range(6 if j%2==0 else 5):P.ball(105+i*18+(9 if j%2 else 0),y,8.6,2,2.2,1.2)
    for x,y in((112,150),(150,164),(186,142),(128,110),(168,104),(150,134),(194,172),(106,176)):P.ball(x,y,8.6,2,2.2,1.2);P.stroke([(x-13,y+9),(x-19,y+14)],1)
    return P
def atoms():
    P=Plate(300,300,14);base(P,150,254,56);P.bar(150,254,150,158,6,1,2.2);P.ball(150,218,11,1)
    def orb(rot,front):
        t=np.linspace(0,pi,60) if front else np.linspace(pi,2*pi,60);c,q=math.cos(rot),math.sin(rot);a,b=112*np.cos(t),36*np.sin(t)
        p=np.c_[150+a*c-b*q,128+a*q+b*c];d=np.gradient(p,axis=0);d/=np.hypot(*d.T)[:,None];n=np.c_[-d[:,1],d[:,0]]*2.7;P.fill(P.poly(np.r_[p+n,(p-n)[::-1]]),P.X+P.Y,.35+0*P.X,2,1,1.2)
    for r in(.0,pi/3,-pi/3):orb(r,False)
    for x,y,k in((138,118,0),(162,116,1),(150,138,0),(134,136,1),(166,136,1),(150,122,0),(152,104,0)):P.ball(x,y,13,3 if k else 0,2.6,1.4,.04 if k else .2)
    for r in(.0,pi/3,-pi/3):orb(r,True)
    for a,r in((2.7,0),(.5,pi/3),(2.2,-pi/3)):
        c,q=math.cos(r),math.sin(r);x,y=112*math.cos(a),36*math.sin(a);P.ball(150+x*c-y*q,128+x*q+y*c,9,2,2,1.4,.1)
    return P
def forces():
    P=Plate(300,300,15);base(P,150,252,110);P.fill(P.poly([(138,252),(162,252),(156,110),(144,110)]),P.X,.35+0*P.X,2.6,0,1.6)   # tipping balance
    a=-.16;L=108;l=(150-L*math.cos(a),112-L*math.sin(a));r=(150+L*math.cos(a),112+L*math.sin(a))
    P.bar(*l,*r,6.5,1,2.4);P.ball(150,112,14,1)
    P.bar(150,96,150,66,4,1,2);P.ball(150,60,8,1)
    for (x,y),w in((l,1),(r,2)):
        for d in(-26,26):P.stroke([(x,y+4),(x+d,y+62)],1.3)
        P.ball(x,y,5,1,1.8)
        P.fill(P.poly([(x-34,y+62),(x+34,y+62),(x+20,y+74),(x-20,y+74)]),P.Y,.45+0*P.X,2.2,1,1.6)
        if w==1:P.bar(x,y+62,x,y+26,16,4,2.8);P.bar(x,y+26,x,y+20,5,0,2);P.ball(x,y+17,6,0,2)
        else:P.gear(x,y+44,16,9,4,3,0)
    return P
def waves():
    P=Plate(300,300,16)                                     # tuning fork on its box
    P.shadow(150,268,130,14,.72);P.fill(P.poly([(48,212),(236,212),(236,262),(48,262)]),P.Y+4*np.sin(P.X/30),.3+.25*np.clip((P.Y-212)/50,0,1),3.6,1,1.8);P.fill(P.poly([(48,212),(66,198),(254,198),(236,212)]),P.Y,.14+0*P.X,3,1,1.6);P.fill(P.poly([(236,212),(254,198),(254,248),(236,262)]),P.X,.7+0*P.X,2.6,1,1.6)
    P.fill(P.ell(142,238,17),P.X-P.Y,.95+0*P.X,2.4,0,1.6)
    P.bar(150,206,150,162,6,0,2.2);P.elbow(150,134,24,7,0,pi,0);P.bar(126,134,126,34,7,0,2.4);P.bar(174,134,174,34,7,0,2.4)
    for k in(0,1,2):
        for s in(-1,1):
            t=np.linspace(-.62,.62,24);R=34+k*18;P.stroke(np.c_[150+s*(34+R*np.cos(t)-20),66+R*np.sin(t)],1.9-.35*k)
    return P
def magnetism():
    P=Plate(300,300,17);P.shadow(150,270,116,13,.7)          # horseshoe magnet with coils
    P.elbow(150,112,56,19,pi,1.5*pi,3);P.elbow(150,112,56,19,1.5*pi,2*pi,2);P.bar(94,112,94,206,19,3,3);P.bar(206,112,206,206,19,2,3)
    for x in(94,206):
        for i in range(8):P.bar(x-23,130+i*8,x+23,130+i*8,4,1,1.9,0,1.1)
        P.fill(P.poly([(x-21,204),(x+21,204),(x+21,222),(x-21,222)]),P.X,.3+0*P.X,2.4,3 if x<150 else 2,1.6)
    q=P.r
    for x0,sg in((94,1),(206,-1)):
        for i in range(17):
            a=pi*(.12+.76*i/16);l=q.uniform(20,34);P.stroke([(x0+19*math.cos(a),224+4*math.sin(a)),(x0+(19+l*.5)*math.cos(a),224+l*math.sin(a))],1.5)
    P.bar(60,262,240,262,6,0,2.2);P.stroke([(71,190),(36,204),(30,236)],2);P.stroke([(229,190),(264,204),(270,236)],2);return P
def space():
    P=Plate(300,300,18);P.shadow(150,280,96,11,.7)           # brass telescope
    for a,b in((104,276),(196,276),(154,282)):P.bar(150,176,a if a!=154 else 152,b,5,0,2.2)
    P.ball(150,176,13,1);P.gear(150,176,22,12,1,4,0)
    P.bar(66,220,122,188,9,1,2.6);P.bar(112,194,186,151,14,4,3);P.bar(176,157,252,113,19,1,3.2)
    P.bar(246,117,258,110,23,1,2.4);P.bar(108,197,117,191,16,1,2.2);P.bar(58,225,68,219,12,1,2.2)
    m=cv2.subtract(P.ell(72,72,30),P.ell(86,64,27));P.fill(m,P.X+P.Y,.42+0*P.X,2.8,1,1.6)
    for x,y,r in((150,46,9),(206,40,6),(128,104,5),(262,64,8),(40,132,6)):
        for a in(0,pi/2):P.stroke([(x-r*math.cos(a),y-r*math.sin(a)),(x+r*math.cos(a),y+r*math.sin(a))],1.5)
    return P
def house():
    P=Plate(420,420,21)                                      # the Home School emblem
    P.shadow(210,392,196,16,.75)
    for x,y,r,q in((318,44,17,3),(286,30,23,4),(238,28,28,6)):P.puff(x,y,r,7,q)
    P.bar(326,190,326,82,13,1,2.8);P.fill(P.poly([(306,82),(346,82),(352,64),(300,64)]),P.X,.4+0*P.X,2.4,1,1.6)
    # walls: brick
    w=[(84,206),(336,206),(336,388),(84,388)];m=P.poly(w)
    row=np.floor((P.Y-206)/13);bx=np.mod(P.X-84+np.mod(row,2)*13,26);by=np.mod(P.Y-206,13);mort=np.maximum(np.clip(1.1-by,0,1),np.clip(1.1-bx,0,1))
    P.fill(m,P.Y,(.20+.4*np.clip((P.X-240)/96,0,1)).astype(np.float32),3.25,0,1.8);P.ink=np.maximum(P.ink,mort*(m/255.)*.95)
    # roof
    P.fill(P.poly([(52,214),(210,66),(368,214)]),P.X*.02+P.Y,.42+0*P.X,4.4,2,2)
    for y in range(92,214,17):
        hw=(y-66)*158/148
        P.stroke([(210-hw,y),(210+hw,y)],1.4)
    P.fill(P.poly([(44,206),(376,206),(376,218),(44,218)]),P.Y,.4+0*P.X,2.2,1,1.6)
    P.fill(P.ell(210,158,42),P.X,.0*P.X,3,0,1.8);P.gear(210,158,40,14,1,5,5,.1);
    # door and windows
    t=np.linspace(pi,2*pi,30);P.fill(P.poly([(178,388),(178,296)]+[(210+32*math.cos(a),292+34*math.sin(a)) for a in t]+[(242,296),(242,388)]),P.X,.38+0*P.X,3.2,3,2)
    P.dial(210,300,17,-.8,5);P.ball(232,346,4,1)
    for x in(130,290):
        P.fill(P.poly([(x-24,246),(x+24,246),(x+24,312),(x-24,312)]),P.X+P.Y,.0*P.X,3,0,2)
        if x==130:P.stroke([(x,246),(x,312)],2);P.stroke([(x-24,279),(x+24,279)],2)
        P.fill(P.poly([(x-29,312),(x+29,312),(x+29,320),(x-29,320)]),P.Y,.5+0*P.X,2,1,1.4)
        P.fill(P.poly([(x-29,238),(x+29,238),(x+29,246),(x-29,246)]),P.Y,.5+0*P.X,2,1,1.4)
    cat(P,284,311,.40,True)
    P.bar(352,388,352,250,8,1,2.2);P.elbow(336,250,16,8,-pi/2,0);P.bar(346,300,358,300,11,1,2);
    P.fill(P.poly([(168,388),(252,388),(258,398),(162,398)]),P.Y,.25+0*P.X,2.4,0,1.6);return P
def tubes(t,b,name,k=10.4):
    x0=44;xb=x0+t*k;xc=xb+b*k;P=Plate(int(xc+44),84,int(t*7))     # to scale: k units per metre
    P.bar(x0,42,xb,42,17,2,3.6);P.bar(xb,42,xc,42,17,3,3.0,.12)
    for x in(x0,xb,xc):P.fill(P.poly([(x-6,16),(x+6,16),(x+6,68),(x-6,68)]),P.X,(.14+.8*np.clip((P.Y-38)/30,0,1)**1.4).astype(np.float32),2.2,1,1.6);P.rivets([(x,24),(x,42),(x,60)],2.2)
    P.ball(x0-15,42,10,1);P.ball(xc+15,42,10,1);P.save(name);print(name,P.w,P.h,x0,xb,xc)
if __name__=='__main__':
    for f in(energy,electricity,particles,atoms,forces,waves,magnetism,space,house):f().save(f.__name__+'.png')
    P=Plate(240,240,31);P.shadow(120,226,70,9,.5);P.ring(120,116,84,104,1,2.6,1.8);w=P.wob;P.wob=w*0;P.fill(P.ell(120,116,84),P.X,0*P.X,4,0,1.4);P.wob=w
    for i in range(9):
        a=math.radians(140+260*i/8);P.stroke([(120+68*math.cos(a),116+68*math.sin(a)),(120+80*math.cos(a),116+80*math.sin(a))],2)
    P.rivets([(120+94*math.cos(a),116+94*math.sin(a)) for a in np.linspace(0,2*math.pi,12,endpoint=False)],3.4);P.save('dial.png')
    tubes(9,14,'t30.png');tubes(21,75,'t70.png')
