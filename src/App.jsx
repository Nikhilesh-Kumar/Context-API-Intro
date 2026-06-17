import { useContext } from "react";
import Profile from "./components/Profile";
import UserContext from "./context/UserContext";


function App() {
  const {setUser} = useContext(UserContext)
  function loginHandler(){
    setUser({name: 'Nikhil', email: 'nikhil@gmail.com', img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNlcnxlbnwwfDB8MHx8fDA%3D'})
  }

  return (
    <>
      <div className="border-b py-3">
        <div className="flex justify-between max-w-4xl mx-auto">
          <h3 className="">Context API's</h3>
          <div>
            <button onClick={loginHandler} className="">Login</button>
          </div>
        </div>
      </div>


      <div className="mt-44 max-w-4xl mx-auto">
        <Profile />
      </div>
    </>
  )
}

export default App
