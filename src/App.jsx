import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Users } from "./components/Users"
import { Detail } from "./components/Detail"
import './index.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/detail/:id" element={<Detail />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
