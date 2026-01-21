const canvas=document.getElementById("canvas")
const ctx=canvas.getContext("2d")
canvas.width=window.innerWidth
canvas.height=window.innerHeight-120

let drawing=false,points=[]
let color="#000",size=3

function drawSmooth(p,c,s){
 ctx.strokeStyle=c
 ctx.lineWidth=s
 ctx.lineCap="round"
 ctx.beginPath()
 ctx.moveTo(p[0].x,p[0].y)
 for(let i=1;i<p.length-1;i++){
  let mx=(p[i].x+p[i+1].x)/2
  let my=(p[i].y+p[i+1].y)/2
  ctx.quadraticCurveTo(p[i].x,p[i].y,mx,my)
 }
 ctx.stroke()
}

canvas.onmousedown=()=>{drawing=true;points=[]}
canvas.onmousemove=e=>{
 if(!drawing)return
 points.push({x:e.offsetX,y:e.offsetY})
 drawSmooth(points,color,size)
}
canvas.onmouseup=()=>{
 drawing=false
 sendStroke({strokeId:Date.now(),color,size,points})
}

function redrawAll(strokes){
 ctx.clearRect(0,0,canvas.width,canvas.height)
 strokes.forEach(s=>drawSmooth(s.points,s.color,s.size))
}