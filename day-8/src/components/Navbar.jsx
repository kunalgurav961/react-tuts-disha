import React from 'react'
import NavLinks from './NavLinks.jsx'

const Navbar = (props) => {
    console.log(props)
  return (
      <div>
          Navbar
          <h1>Navbar's Counter = {props.counter}</h1>
          <NavLinks number={props.number} />
    </div>
  )
}

export default Navbar