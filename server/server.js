const express=require("express")
const http=require("http")
const {Server}=require("socket.io")
const DrawingState=require("./drawing-state")

const app=express()
const server=http.createServer(app)
const io=new Server(server)
app.use(express.static("client"))
const state=new DrawingState()

io.on("connection",socket=>{

 socket.on("JOIN",roomId=>{
  socket.join(roomId)
  const room=state.getRoom(roomId)
  socket.emit("SYNC",room.strokes)
 })

 socket.on("DRAW",({roomId,stroke})=>{
  const room=state.getRoom(roomId)
  room.strokes.push(stroke)
  socket.to(roomId).emit("DRAW",stroke)
 })

 socket.on("UNDO",roomId=>{
  const room=state.getRoom(roomId)
  if(room.strokes.length){
   room.undo.push(room.strokes.pop())
   io.to(roomId).emit("SYNC",room.strokes)
  }
 })

 socket.on("REDO",roomId=>{
  const room=state.getRoom(roomId)
  if(room.undo.length){
   room.strokes.push(room.undo.pop())
   io.to(roomId).emit("SYNC",room.strokes)
  }
 })

})

server.listen(3000,()=>console.log("http://localhost:3000"))