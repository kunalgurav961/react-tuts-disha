import { useState } from "react"
import HomePage from "./pages/HomePage.jsx"
// hooks
/**
 * 
 * useState -> container, updaterFunc
 */

const App = () => {

  const [counter, setCounter] = useState(23)

  return (
    <>
      <h1>counter is {counter}</h1>
      <button
        onClick={
          () => {
            setCounter(counter + 1);
          }
        }
      >increse</button>
    </>
  )
}

export default App