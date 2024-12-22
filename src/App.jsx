import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Inject from "./pages/Inject.jsx"
import Pat from "./pages/Pat.jsx"
import SaseSase from "./pages/SaseSase.jsx"

export default function App() {
  return (
    <div>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />}/>
            <Route path="/inject" element={<Inject />} />
            <Route path='/pat' element={<Pat/>} />
            <Route path='/666' element={<SaseSase />} />
          </Routes>
        </BrowserRouter>
    </div>
  )
}