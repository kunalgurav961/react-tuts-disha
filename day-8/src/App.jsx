import { useEffect, useState } from "react"
import Button1 from "./components/Button1.jsx"
import Button2 from "./components/Button2.jsx"


const App = () => {

  // useEffect is a react hook that let's us run an helper function on component render, first reload, multiple componenet re-render

  const [btn, setBtn] = useState('two');
  const [counter, setCounter] = useState(0)

  useEffect(() => {
    setCounter(counter + 1)
    console.log(`counter is ${counter}`)
  }, [btn]);

  return (
    <div>
      <h5>button clicked {counter} times</h5>
      {
        btn === 'one' ? <Button1 /> : <Button2 />
      }
      <button
        onClick={()=>setBtn('one')}
      >show btn 1</button>
      <button
        onClick={()=>setBtn('two')}
      >show btn 2</button>
    </div>
  )
}

export default App