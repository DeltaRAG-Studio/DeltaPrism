"""Run with Python, numpy, Pillow and ffmpeg on macOS."""
import glob, subprocess, wave, tempfile, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
root=Path(__file__).resolve().parents[1]
font=glob.glob('/System/Library/AssetsV2/*Font*/*/AssetData/PingFang.ttc')[0]
palette=['#ff786c','#ffb858','#ffde72','#65efbb','#67bcff','#b298ff']
mint=palette[3]
def score(path,n):
 r=44100
 a=np.zeros((n*r,2))
 rng=np.random.default_rng(7)
 def play(start,d,f,v,pan=0,kind=0):
  j=int(start*r);t=np.arange(min(int(d*r),len(a)-j))/r
  if not len(t):return
  x=t*f*6.283185
  s=(np.sin(x)+.22*np.sin(2*x+.1))*np.exp(-4*t/d)*np.minimum(t*100,1)
  if kind==1:s=np.sin(320*t+19*(1-np.exp(-40*t)))*np.exp(-13*t)
  if kind==2:s=rng.normal(size=len(t))*np.exp(-80*t)
  a[j:j+len(t)]+=s[:,None]*v*np.array([1-pan,1+pan])
 for b in range(n*2//5):
  chord=[[50,57,61,64],[45,52,59,61],[47,54,57,62],[43,50,57,59]][b%4] if b<n*2//5-2 else [50,57,61,64]
  for i,k in enumerate(chord):play(b*2.5+i*.04,4,440*2**((k-69)/12),.072,i*.24-.4)
  play(b*2.5,2.5,440*2**((chord[0]-81)/12),.19)
  if b==n*2//5-1:break
  for i,k in enumerate([0,1,2,1,3,2,1,2]):
   t=b*2.5+i*.3125
   play(t,1.1,880*2**((chord[k]-69)/12),.09 if i%2==0 else .045,(-1)**i*.32)
   if i%2 and b>1:play(t,.09,0,.04,0,2)
   if i in (0,4,6):play(t,.45,0,.24,0,1)
 for cue in ([5,11,18,27,36,45,53,62,69] if n==75 else [2.5,5,8,11,13,19,21,25.5]):
  play(cue,.09,0,.068,0,2)
  play(cue,.55,880,.068,-.15)
  play(cue+.078125,.53,1320,.04,.16)
 a[-2*r:]*=np.linspace(1,0,2*r)[:,None]
 with wave.open(path,'wb') as w:
  w.setparams((2,2,r,0,'NONE',''));w.writeframes((np.tanh(a*1.45)*31000).astype('<i2').tobytes())
def label(s,size,color='white',mono=False):
 f=ImageFont.truetype('/System/Library/Fonts/Menlo.ttc' if mono else font,size,index=0 if mono else 11)
 l,t,r,b=f.getbbox(s)
 a=Image.new('RGBA',(r-l+6,b-t+6));ImageDraw.Draw(a).text((3-l,3-t),s,font=f,fill=color)
 return a
from math import sin,cos,pi
from functools import lru_cache
import concurrent.futures as cf,sys
from PIL import ImageFilter
label=lru_cache(500)(label)
ink='#11132b';blue='#5040ed';gray='#686c87'
Y,X=np.mgrid[-1:1:270j,-1:1:480j]
G=np.exp(-((X-.62)**2+(Y-.74)**2)*2)
L=np.exp(-((X+.8)**2+(Y+.7)**2)*2)
bg=Image.fromarray(np.stack([249-44*G-23*L,249-31*G-32*L,251+4*G+4*L],2).clip(0,255).astype('uint8')).resize((1920,1080))
def ease(t):
 t=min(1,max(0,t));return t*t*t*(10+t*(-15+6*t))
@lru_cache(24)
def shadow(w,h):
 m=Image.new('L',(w+240,h+240));ImageDraw.Draw(m).rounded_rectangle((120,120,w+120,h+120),40,44)
 return m.filter(ImageFilter.GaussianBlur(42))
@lru_cache(4)
def glyph(word):
 mask=label(word,244,ink).getchannel('A')
 ys,xs=np.where(np.asarray(mask)>150)
 ids=np.linspace(0,len(xs)-1,1000).astype(int)
 return list(zip((xs[ids]-mask.width/2).tolist(),(ys[ids]-mask.height/2).tolist()))
def render(pair):
 t,n=pair
 long=n==75
 # Motion cues in seconds, with extra time for the two experimental results and date scrubber.
 A,B,C,D,E,F,H,J,K=([5,11,18,27,36,45,53,62,69] if long else [2.5,5,8,11,13,16,19,21,25.5])
 def e(start,length=1):return ease((t-start)/length)
 im=bg.copy();d=ImageDraw.Draw(im)
 def txt(s,x,y,size=52,col=ink,mono=False):
  if not s:return
  l=label(s,size,col,mono);im.paste(l,(round(x-l.width/2),round(y-l.height/2)),l)
 def rect(x,y,w,h,r,col,edge=None):
  d.rounded_rectangle((x-w/2,y-h/2,x+w/2,y+h/2),r,col,edge,2)
 def paper(x,y,w,h):
  m=shadow(int(w//30)*30,int(h//30)*30)
  im.paste('#464189',(int(x-m.width/2),int(y-m.height/2+27),int(x-m.width/2)+m.width,int(y-m.height/2+27)+m.height),m)
  rect(x,y,w,h,42,'white','#e0e1f0')
 def arrow(x,y):
  d.ellipse((x-48,y-48,x+48,y+48),blue)
  d.line([(x,y+21),(x,y-21)],'white',6);d.line([(x-20,y),(x,y-21),(x+20,y)],'white',6)
 def cursor(x,y):
  d.polygon([(x,y),(x+14,y+59),(x+26,y+38),(x+50,y+33)],ink,'white',3)
 def query(y,q,progress):
  rect(960,y,1110,154,77,'white','#d6d5ee')
  d.ellipse((474,y-23,512,y+15),outline=ink,width=5);d.line((507,y+10,525,y+28),ink,5)
  s=q[:int(progress*len(q))]
  if s:
   a=label(s,52,ink);im.paste(a,(561,int(y-a.height/2)),a)
  arrow(1436,y)
 if t<A+1.2:
  y=540-900*e(A-.1,1.22)
  paper(960,y,1100,150)
  query(y,'How long is the warranty?',min(1,t/(A*.58)))
  cursor(1610-176*e(A*.46,A*.47),840-298*e(A*.46,A*.47)+y-540)
 if A-.1<t<C+1.3:
  rise=1-e(A-.1,1.25);pull=e(B-.65,1.55);exit=e(C,1.2)
  x=960-438*pull;y=540+1150*rise-1300*exit
  w=1110-310*pull;h=810
  def page(x,y,num,active):
   paper(x,y,w,h)
   txt('User manual',x-w/2+205,y-300,43)
   txt('P. '+str(num),x+w/2-132,y-300,35,blue,True)
   for j in range(12):
    if j in (5,6):continue
    length=(w-156)*(.65 if j in (3,9) else .93 if j%2 else 1)
    rect(x-w/2+78+length/2,y-213+j*41,length,14,7,'#e7e8f1')
   
  travel=e(B+.86,(C-B)*.43)
  page(x,y,12,travel<.5)
  if pull:page(960+438+1100*(1-pull),y,18,travel>=.5)
  if B-.8<t<C:
   txt('Six pages added to the manual',960,72-180*(1-pull+e(C-.85,.8)),43,blue)
  lift=e(B+.5,.65)-e(C-.97,.83)
  xx=x+876*travel;yy=y+10-235*sin(pi*travel)
  rect(xx,yy,640+60*lift,90+22*lift,23,blue if lift>.1 else '#e2ddff')
  txt('Two years from purchase.',xx,yy,41,'white' if lift>.1 else ink)
  if t<B-.55:txt('↓  New revision detected',960,1140-145*e(A+1.1,.6)+180*e(B-.95,.4),36,blue)
 if C-.15<t<H+1.7:
  # Perspective helix, lattice, then a 1000-point experimental distribution.
  spin=(t-C)*.85;grid=e(C+.55,(D-C)*.63);chart=e(E-.7,1.65)
  split=e(F-.5,1.45);fall=e(H,1.42)
  word='Reuse' if t<D else 'Update'
  points=glyph(word)
  start,stop=(C,D) if t<D else (D,E)
  phase=(t-start)/(stop-start)
  gather=ease((phase-.08)/.31)*(1-ease((phase-.67)/.33))
  data=[]
  for i in range(1000):
   j=i%40;k=i//40
   angle=i*.172+spin
   z=6+2.9*cos(angle);p=6/z
   X=960+345*sin(angle)*p;Y=540+(i-500)*2.7*p+1300*(1-e(C-.15,1.4))
   a=(j-19.5)*34;b=(k-12)*26
   rot=.45*sin(spin*.62)
   dep=1/(1+(a*sin(rot)+b*.38)/1800)
   xx=960+a*cos(rot)*dep;yy=540+(b-a*.15)*dep
   g=ease(grid*1.4-.4*j/40)
   X+=(xx-X)*g;Y+=(yy-Y)*g
   h=ease(chart*1.45-.45*k/25)
   X+=(960+(i%100-49.5)*15-X)*h;Y+=(750+(i//100-4.5)*16+14*sin(i*.064+t*3)-Y)*h
   Y+=1500*ease(fall*1.6-.6*j/40)
   wave=ease(((t-D)/(E-D)*1.55-j/40)*4)
   if long and D<t<E:Y-=85*sin(wave*pi)
   R=(4+8*g)*dep*(1-h)+5.8*h
   col=('#ff7743' if i%43==0 else blue if wave>.5 else '#a19bff') if h<.5 else (blue if i<(964 if split>.5 or not long else 995) else '#fa7544')
   if gather:
    gx,gy=points[i]
    X+=(960+gx*1.52-X)*gather
    Y+=(482+gy*1.52-Y)*gather
    R+=(7.2-R)*gather
    if gather>.6:col=blue if t<D else '#f26437'
   if 0<Y<1080:data.append((dep,X,Y,R,col))
  for _,x,y,r,c in sorted(data):d.ellipse((x-r,y-r,x+r,y+r),c)
  if gather>.76:
   msg='Keep vectors for unchanged text.' if t<D else 'Embed only what changed.'
   for j,ch in enumerate([msg]):
    lift=ease((gather-.76)/.24)
    txt(ch,960,805+(1-lift)*330+sin(pi*(j/len(msg)-phase))*15,52)
  if t>E+.04:
   for v in ([0,1] if long else [1]):
    dx=1920*(v-split) if long else 0
    if abs(dx)>1850:continue
    y=360+-650*(1-e(E+.04,1.02))-1100*fall
    txt('96.44%' if v else '99.48%',960+dx,y,222,blue)
    txt('of reused passages changed page or section' if v else 'of chunks reused after an edit at the start',960+dx,y+185,55)
    txt('2,551 pages   /   6,769 of 7,019 reused passages moved' if v else 'Exp 06    /    English FIPS 203    /    FastCDC',960+dx,917+310*(1-e(E+.65,.6)+e(H,.45)),33,gray)
 if H-.25<t<K+1:
  move=e(H-.25,1.26);back=e(H+2,1.2)-e(J-1.45,1.15) if long else 0
  y=514+1150*(1-move)-1220*e(K-.45,1.3)
  paper(960,y,1320,720)
  txt('DeltaRAG',540,y-251,54)
  txt('User manual',1355,y-251,37,gray)
  d.line((390,y-180,1530,y-180),'#e2e1ed',3)
  if long and t<J:
   txt('Find the version in force on that date',960,y-77,53)
   d.line((555,y+105,1365,y+105),'#e4e3f5',14)
   x=1365-810*back
   d.line((555,y+105,x,y+105),blue,14)
   for z,s in [(555,'June · Original'),(1365,'July · Revised')]:txt(s,z,y+200,35,gray)
   rect(x,y+105,51,51,25,blue);txt('P. 12' if back>.5 else 'P. 18',x,y+22,37,blue,True)
   cursor(x+3,y+113)
  else:
   q=e(J if long else H+1,.85)
   txt('How long is the warranty?',960,y-73,47,gray)
   txt('Two years from purchase.'[:int(len("Two years from purchase.")*q)],960,y+62,66)
   yy=y+224+38*(1-e(J+.6,.6))
   if t>J+.6:
    rect(960,yy,585,90,45,'#eeebff');txt('↗   Revised manual   /   p. 18',960,yy,38,blue)
    cursor(1470-288*e(J+1,1.4),yy+160-144*e(J+1,1.4))
 if t>K-.45:
  y=480+920*(1-e(K-.45,1.32))
  for j,c in enumerate(palette):
   a=2*pi*(1-e(K+j*.065,1.25));r=99+55*(1-e(K,.9))
   pts=[(530+r*sin(a+l*2*pi/3),y+16-r*cos(a+l*2*pi/3)) for l in range(4)]
   d.line(pts,ink if j==5 else c,19,joint='curve')
  txt('DeltaRAG',1087,y,177)
  tagline='Citations that keep up with change.'
  for j,ch in enumerate([tagline]):
   txt(ch,960,700+520*(1-e(K+.25+j*.045,.65)),49,blue)
  txt('github.com/DeltaRAG-Studio/DeltaRAG',960,914+400*(1-e(K+.98,.86)),31,gray,True)
 # Continuous camera breathing, with a tighter push toward the answer.
 zoom=.035*(1-cos(t*1.45))+.125*e(J,1.5)*(1-e(K-.9,.7))
 zoom*=1-e(B-.9,.8)+e(C+.6,1)
 return im.resize(im.size,Image.Resampling.BILINEAR,box=(960*zoom,540*zoom,1920-960*zoom,1080-540*zoom))
def batch(args):return [render(a).tobytes() for a in args]
if __name__=='__main__':
 if 'preview' in sys.argv:
  o=Image.new('RGB',(1200,900))
  for i,t in enumerate([2,7,14,22,24,32,40,49,57,66,71,12]):o.paste(render((t,75)).resize((400,225)),(i%3*400,i//3*225))
  o.save('/tmp/dr-en.jpg',quality=93);sys.exit()
 with tempfile.TemporaryDirectory() as tmp,cf.ProcessPoolExecutor(5) as pool:
  for n in (75,):
   wav=tmp+'/music.wav';score(wav,n)
   target=root/f'promo/DeltaRAG-{n}s-en.mp4'
   out=target.with_suffix('.new.mp4')
   proc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','24','-i','-','-i',wav,'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
   for i in range(0,n*24,15):
    for data in pool.map(batch,[[(k/24,n) for k in range(j,j+3)] for j in range(i,i+15,3)]):
     for rgb in data:proc.stdin.write(rgb)
   proc.stdin.close();assert proc.wait()==0
   out.replace(target)
