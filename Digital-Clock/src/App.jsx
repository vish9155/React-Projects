import { useState } from "react";
import { Colordata } from "./ColorContext";
import Colors from "./Clock";


export default function App() {
  let [colors, setcolor] = useState("#eaeaea")


  return (
    <>
      <div className="main">
        <Colordata.Provider value={colors}>

          <select onChange={(e) => setcolor(e.target.value)} defaultValue={"#eaeaea"} >

            <option value="Red">Red</option>
            <option value="#eaeaea">LightGray</option>
            <option value="aqua">aqua</option>
            <option value="green">Green</option>
          </select>
         <Colors />
        </Colordata.Provider>
      </div>
    </>
  )
}