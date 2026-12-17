// Draw on a low-resolution grid for crisp pixel edges at any screen size.
function landscape(){
 const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
 const scale=Math.max(2,Math.round(innerWidth/500))
 const w=canvas.width=Math.ceil(innerWidth/scale), h=canvas.height=Math.ceil(innerHeight/scale)
 let seed=459
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function rect(x,y,a,b,color){
  ctx.fillStyle=color
  ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))
 }
 function oval(x,y,a,b,color){
  for(let i=-b;i<=b;i++){
   const r=Math.round(a*Math.sqrt(1-i*i/(b*b)))
   rect(x-r,y+i,2*r+1,1,color)
  }
 }
 const sky=ctx.createLinearGradient(0,0,0,h*.8)
 sky.addColorStop(0,'#75c4fb')
 sky.addColorStop(.65,'#bceaff')
 sky.addColorStop(1,'#fff9de')
 rect(0,0,w,h,sky)
 function cloud(x,y,s){
  const parts=[[-48,4,18,6],[-31,1,19,13],[-15,-8,12,11],[1,-10,20,19],[21,-3,14,12],[35,2,14,8],[49,6,18,4],[0,6,49,7]]
  for(const [offset,color] of [[4,'#aad8ff'],[2,'#ddf2ff'],[0,'#fffefa']]){
   for(const [dx,dy,a,b] of parts)oval(x+dx*s,y+(dy+offset)*s,Math.ceil(a*s),Math.ceil(b*s),color)
  }
  rect(x-63*s,y+10*s,110*s,2,'#fffefa')
 }
 const size=Math.min(w/440,h/290)
 cloud(w*.08,h*.27,size*.9)
 cloud(w*.9,h*.35,size*1.05)
 cloud(w*.72,h*.14,size*.35)
 cloud(w*.21,h*.48,size*.34)
 for(let i=0;i<12;i++)cloud(rand()*w,h*(.73+rand()*.055),size*(.4+rand()*.8))
 const water=Math.floor(h*.825)
 for(let k=0;k<3;k++){
  let noise=0
  for(let x=0;x<w;x++){
   noise=noise*.93+rand()-.5
   const peak=Math.sin(x/w*13+2*k)*.022+Math.cos(x/w*24+k)*.017
   const y=Math.min(water,h*(.745+k*.033+peak)+noise)
   rect(x,y,1,water-y,['#97c8e4','#69aecc','#468fa7'][k])
  }
 }
 rect(0,water,w,h,'#68c9ed')
 for(let i=0;i<w*.9;i++)rect(rand()*w,water+rand()*h*.16,rand()*10+1,1,rand()<.5?'#b2edff':'#45b1e2')
 const boat=w*.54
 for(let i=0;i<10;i++)rect(boat-i*.6,water-7+i,1+i*.6,1,'#fffdf2')
 rect(boat-6,water+4,11,1,'#915246')
 rect(boat-5,water+5,9,1,'#654670')
 function hill(x,layer){
  const t=x/w
  return Math.floor(h*(.77+layer*.074+.16*Math.sin(t*Math.PI)+.025*Math.sin(10*t+layer)))
 }
 for(let layer=0;layer<2;layer++){
  for(let x=0;x<w;x++){
   const y=hill(x,layer)
   rect(x,y,1,h-y,layer?'#54b64d':'#79c65a')
   rect(x,y,1,rand()*4+3,layer?'#aade48':'#c6e967')
   if(rand()<.11 && Math.abs(x/w-.5)>.24){
    const r=3+Math.floor(rand()*6)
    oval(x,y,r,r,'#26866a')
    oval(x,y-2,r-1,r-1,'#54b947')
    oval(x-1,y-4,r-3,r-3,'#97d547')
   }
  }
 }
 for(let i=0;i<w*3;i++){
  const x=rand()*w, y=hill(x,1)+rand()*h*.18
  rect(x,y,2,1,rand()<.5?'#379c4a':'#91d845')
  if(rand()<.18){
   rect(x,y,1,3,'#29845b')
   const color=['#fffef1','#ffda38','#ff8b77'][i%3]
   rect(x-1,y-1,3,1,color)
   rect(x,y-2,1,3,color)
   rect(x,y-1,1,1,'#ffb229')
  }
 }
}
landscape()
window.addEventListener('resize',landscape)
