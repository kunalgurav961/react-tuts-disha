import { useState } from "react"
import './App.css'

const App = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <div className="cart">
        {count}
      </div>
      <div className="cards">
        <div className="card">
          <button
            className="toggle"
            onClick={(event) => {
              setCount(count + 1)
              event.currentTarget.disabled = true;
              event.target.classList.add("disabled")
            }}

          >Add to Cart</button>
        </div>
        <div className="card">
          <button
            className="toggle"
            onClick={(event) => {
              setCount(count + 1)
              event.currentTarget.disabled = true;
              event.target.classList.add("disabled")
            }}

          >Add to Cart</button>
        </div>
        <div className="card">
          <button
            className="toggle"
            onClick={(event) => {
              setCount(count + 1)
              event.currentTarget.disabled = true;
              event.target.classList.add("disabled")
            }}

          >Add to Cart</button>
        </div>
        <div className="card">
          <button
            className="toggle"
            onClick={(event) => {
              setCount(count + 1)
              event.currentTarget.disabled = true;
              event.target.classList.add("disabled")
            }}

          >Add to Cart</button>
        </div>

      </div>
    </div>
  )
}

export default App