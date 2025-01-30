import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Inject from "./pages/Inject.jsx"
import Pat from "./pages/Pat.jsx"
import Riasco from "./pages/Riasco.jsx"
import Winter from "./pages/Winter.jsx"
import Maria from "./pages/Maria.jsx"

export default function App() {
  return (
    <div>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />}/>
            <Route path="/1" element={<Inject />} />
            <Route path="/q6w9" element={<Maria />}/>
            <Route path='/pat' element={<Pat/>} />
            <Route path="/riasco" element={<Riasco />} />
            <Route path="/winter" element={<Winter />} />
          </Routes>
        </BrowserRouter>
    </div>
  )
}
