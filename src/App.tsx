import './App.css'
import MainPage from "./pages/MainPage.tsx";
import Navbar from "./pages/Navbar.tsx";


function App() {
  return (
    <>
        <div className={"flex bg-snow"}>
            <Navbar/>
            <MainPage/>
        </div>
    </>
  )
}

export default App
