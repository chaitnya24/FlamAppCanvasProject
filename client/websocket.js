const socket=io()
let currentRoom=""

function joinRoom(id){
 currentRoom=id
 socket.emit("JOIN",id)
}

function sendStroke(stroke){
 socket.emit("DRAW",{roomId:currentRoom,stroke})
}

function sendUndo(){
 socket.emit("UNDO",currentRoom)
}

function sendRedo(){
 socket.emit("REDO",currentRoom)
}