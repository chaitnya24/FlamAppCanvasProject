class DrawingState{
 constructor(){this.rooms={}}
 getRoom(id){
  if(!this.rooms[id]){
   this.rooms[id]={strokes:[],undo:[]}
  }
  return this.rooms[id]
 }
}
module.exports=DrawingState