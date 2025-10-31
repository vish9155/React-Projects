import { useEffect, useState } from "react"

export default function App() {

  let [inputval, setval] = useState('')
  let [todo, settodo] = useState(() => {
    let saved = localStorage.getItem("todo");
    return saved ? JSON.parse(saved) : []
  })


  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo))
  },[todo])

  function adddata() {
    console.log(inputval)
    if (inputval == '') {
      alert('Please Enter Any Task To Do')
    }
    else {
      settodo([...todo, { text: inputval, done:false }])
    }
  }
  function deletetodo(index) {
    let newtodo = todo.filter((_, i) => i != index)
    settodo(newtodo)
  }
  function toggle(i) {
    console.log(i)
    let newtodo = [...todo];
    newtodo[i].done = !newtodo[i].done
    settodo(newtodo)
  }

  return (
    <>

      <div className="main">
        <div className="todo">
          <div className="title">
            <h2>TODO-LIST</h2>
            <img src="../public/t.png" alt="" />
          </div>
          <div className="inputbtn">
            <input type="text"  onChange={(e) => { setval(e.target.value) }} />
            <button className="btn" onClick={adddata}>Add</button>
          </div>
         <div className="data">
           <ul className="list">
            {
              todo.map((item, index) => (
                <li key={index} className={item.done ? "checked" : ""} onClick={() => { toggle(index) }}>
                 
                 {item.text}
                  <span onClick={(e) => {
                    deletetodo(index)
                    e.stopPropagation()
                  }}>x</span>
                </li>
              ))
            }
          </ul>
         </div>
        </div>
      </div>

    </>
  )
}