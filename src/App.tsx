import { useState } from 'react'
import './App.css'

const sizeArr = [10, 15, 20, 23]
const colorArr = ["yellow", "red", "blue", "green"]
const charArr = "abcdefg".split("")
function App() {
const [str, setStr] = useState("");
const [color, setColor] = useState("black");
const [size, setSize] = useState(11);


  return (
    <>
      <div>
        {sizeArr.map(x => <button onClick={()=>setSize(x)} style={{ fontSize: x }}>{x}</button>)}
      </div>
      <div>
        {colorArr.map(x => <button onClick={()=>setColor(x)} style={{ color: x }}>{x}</button>)}
      </div>
      <div>
        {charArr.map(x => <button onClick={()=>setStr(str+x)}>{x}</button>)}
      </div>


      <div style={{color:color, fontSize:size}}>{str}</div>
    </>
  )
}

export default App
