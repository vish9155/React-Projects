import { useState } from "react"

export default function App() {

  let savedcol=JSON.parse(localStorage.getItem("colors"))

  let [r, setr] = useState(savedcol?savedcol.r:0)
  let [g, setg] = useState(savedcol?savedcol.g:0)
  let [b, setb] = useState(savedcol?savedcol.b:0)
  let [o, seto] = useState(savedcol?savedcol.o:1)

console.log(r,g,b,o)

  function saved()
  {
    localStorage.setItem("colors",JSON.stringify({r,g,b,o}))
  }


  return (
    <>
       <div style={{height:"300px", width:"300px", backgroundColor:'rgba('+r+','+g+','+b+','+o+')'}}>

       </div>
      <label htmlFor="r">R</label>
      <input  type="range" value={r} min={"0"} max={"255"} onChange={(e)=>{setr(e.target.value)}} id='r' />
      <label htmlFor="g">G</label>
      <input  type="range" value={g} min={"0"} max={"255"} onChange={(e)=>{setg(e.target.value)}} id='g' />
      <label htmlFor="b">B</label>
      <input  type="range" value={b} min={"0"} max={"255"} onChange={(e)=>{setb(e.target.value)}} id='b' />
 <label htmlFor="o">O</label>
      <input  type="text" value={o}  onChange={(e)=>{seto(e.target.value)}} id='o' />

      <button onClick={saved}>Saved</button>

    </>
  )
}