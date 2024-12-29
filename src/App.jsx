import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Inject from "./pages/Inject.jsx"
import Pat from "./pages/Pat.jsx"
import SaseSase from "./pages/SaseSase.jsx"
import Riasco from "./pages/Riasco.jsx"
import Winter from "./pages/Winter.jsx"
import Cash from "./pages/Cash.jsx"


export default function App() {
  return (
    <div>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />}/>
            <Route path="/inject" element={<Inject />} />
            <Route path='/pat' element={<Pat/>} />
            <Route path="/riasco" element={<Riasco />} />
            <Route path="/winter" element={<Winter />} />
            <Route path='/666' element={<SaseSase />} />
            <Route path="/cashy" element={<Cash/>}/>
          </Routes>
        </BrowserRouter>
    </div>
  )
}