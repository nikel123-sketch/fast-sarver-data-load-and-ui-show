
import { Suspense } from 'react'
import './App.css'
import Users from './component/Users'


const userspromise = fetch("http://localhost:4000/users")
.then(res=>res.json())

function App() {


  return (
    <>
      <h1>this is app</h1>
      <Suspense fallback={<p>lodeing......</p>}>
        <Users userspromise={userspromise}></Users>
      </Suspense>
    </>
  );
}

export default App
