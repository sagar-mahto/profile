import About from "./Components/About/About"
import Experience from "./Components/Experience/Experience"
import Home from "./Components/Home/Home"
import Navbar from "./Components/Navbar/Navbar"
import Footer from "./Components/Porjects/Footer/Footer"
import Projects from "./Components/Porjects/Projects"

const App = () => {
  return (
    <div className="bg-[#171d32] h-auto w-full overflow-hidden">
      <Navbar/>
      <Home/>
      <About/>
      <Experience/>
      <Projects/>
      <Footer/>
    </div>
  )
}

export default App