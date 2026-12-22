from engrave import *
P=Plate(1086,640,77)
X0,K,Y0,S=104,110,372,.40            # x at 0 h, px per hour, y at 0 Bq, px per Bq
xs=[X0+K*t for t in range(0,9,2)]
t=np.linspace(0,8.35,160);cx=X0+K*t;cy=Y0-S*800*.5**(t/2)
area=[(X0,Y0)]+list(zip(cx,cy))+[(cx[-1],Y0)]
P.fill(P.poly(area),P.X,(.10+.26*np.clip((Y0-P.Y)/320,0,1)).astype(np.float32),5.2,0,0)
# brass measuring post for the activity axis
P.bar(X0,Y0+20,X0,26,6,1,2.4);P.ball(X0,20,9,1)
for b in range(100,801,100):
    y=Y0-S*b;P.bar(X0-(16 if b%200==0 else 10),y,X0,y,2.2,1,1.4,0,1)
# time axis: identical tubes, one per half-life
y=Y0+20
for a,b in zip(xs,xs[1:]):P.bar(a,y,b,y,15,2,3.4)
P.bar(xs[-1],y,xs[-1]+48,y,15,2,3.4)
for x in xs:P.fill(P.poly([(x-6,y-23),(x+6,y-23),(x+6,y+23),(x-6,y+23)]),P.X,(.14+.8*np.clip((P.Y-y+4)/27,0,1)**1.4).astype(np.float32),2.2,1,1.6);P.rivets([(x,y-15),(x,y),(x,y+15)],2.1)
P.ball(xs[-1]+56,y,8,1)
# five jars, 64 nuclei each; the survivors in every jar are a random half of the ones before
r=np.random.default_rng(5);order=r.permutation(64);g=np.random.default_rng(9)
base=618
for j,x in enumerate(xs):
    left=set(order[:64>>j]);top=470
    P.fill(P.poly([(x-82,base-6),(x+82,base-6),(x+88,base+8),(x-88,base+8)]),P.Y,.45+0*P.X,2.4,1,1.6)
    q=np.linspace(math.pi,2*math.pi,30);d=[(x-72,base-6),(x-72,top+30)]+[(x+72*math.cos(a),top+30+34*math.sin(a)) for a in q]+[(x+72,base-6)]
    P.fill(P.poly(d),P.X,(.5*np.clip((P.X-x-58)/14,0,1)).astype(np.float32),2.8,0,1.7);P.ball(x,top-8,6,1)
    for i in range(64):
        c,l=i%8,i//8;px=x-59.5+17*c+g.uniform(-1.6,1.6);py=base-16-15.4*l+g.uniform(-1.3,1.3)
        if i in left:P.ball(px,py,6.6,3,2.2,1.2)
        else:P.fill(P.ell(px,py,5.6),P.X,0*P.X,3,0,.8)
    print(j,x,len(left))
P.save('decay.png')
