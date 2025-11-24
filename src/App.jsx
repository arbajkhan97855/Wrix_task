
import './App.css'
import { BrowserRouter,  Routes,  Route} from "react-router-dom"
import { useEffect } from 'react'
import Aos from "aos";
import "aos/dist/aos.css";
import { HomePage } from './pages/Home';
import { GalleryPage } from './pages/Gallery';


function App() {
    useEffect(()=>{
  Aos.init()
  })
  return (
    <>
        <BrowserRouter>
    <Routes>
      <Route element={<HomePage />} path="/"/>
       <Route element={<GalleryPage />} path="/gallery"/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
