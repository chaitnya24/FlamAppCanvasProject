/* AUTO JOIN FROM URL */
const params = new URLSearchParams(window.location.search)
const urlRoom = params.get("room")

if(urlRoom){
  document.getElementById("roomId").value = urlRoom
  joinRoom(urlRoom)
}

/* JOIN BUTTON */
document.getElementById("join").onclick = () => {
  const id = document.getElementById("roomId").value
  if(!id) return

  history.pushState({}, "", "?room=" + id)
  joinRoom(id)
}

/* COLOR SELECT */
document.querySelectorAll(".color").forEach(c=>{
  c.onclick = ()=> color = c.dataset.c
})

/* SIZE */
document.getElementById("size").oninput = e=>{
  size = e.target.value
}

/* UNDO / REDO */
document.getElementById("undo").onclick = ()=> sendUndo()
document.getElementById("redo").onclick = ()=> sendRedo()

/* SOCKET EVENTS */
socket.on("DRAW", s=>{
  drawSmooth(s.points, s.color, s.size)
})

socket.on("SYNC", s=>{
  redrawAll(s)
})
