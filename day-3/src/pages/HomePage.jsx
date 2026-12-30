import Message from '../components/Message.jsx'
import Navbar from '../components/Navbar.jsx'
import '../styles/homepage.css'
const HomePage = () => {
  return (
      <div>
          <Navbar />
          <Message content='Hello' />
          <Message role='user' content='world' />
          <Message content='kaka' />
    </div>
  )
}

export default HomePage