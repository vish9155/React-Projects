import { useRef } from "react"

export default function App() {


  let display = useRef()
  function press(val) {

    display.current.value += val

    // console.log(display.current.value+=val)

  }
  function calculate() {

    try {
      display.current.value = `${display.current.value} =${eval(display.current.value)}`
    }
    catch {
      console.log("Error")
    }
  }

  function clear() {

    display.current.value = ''

  }
  return (
    <>

      <div className="main">
        <div className="center">
          <div className="first">
            <input type="text" ref={display} id="input" readOnly />
          </div>
          <div className="second">
            <button onClick={() => { press("0") }} >0</button>
            <button onClick={() => { press("9") }} >9</button>
            <button onClick={() => { press("8") }} >8</button>
            <button onClick={() => { press("/") }} >/</button>
            <button onClick={() => { press("7") }} >7</button>
            <button onClick={() => { press("6") }} >6</button>
            <button onClick={() => { press("5") }} >5</button>
            <button onClick={() => { press("*") }} >*</button>
            <button onClick={() => { press("4") }} >4</button>
            <button onClick={() => { press("3") }} >3</button>
            <button onClick={() => { press("2") }} >2</button>
            <button onClick={() => { press("-") }} >-</button>
            <button onClick={() => { press("1") }} >1</button>
            <button onClick={() => { press("+") }} >+</button>
            <button onClick={() => { press("%") }} >%</button>
            <button onClick={() => { press(".") }} >.</button>
            <button id="calculate" onClick={calculate} >=</button>
            <button id='clear' onClick={clear} >Clear</button>
          </div>
        </div>
      </div>

    </>
  )
}