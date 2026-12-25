import { useState } from 'react';
import Login from './pages/Login';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello World</h1>
      <p>{count}</p>
      <Login/>
    </>
  )
}

export default App
