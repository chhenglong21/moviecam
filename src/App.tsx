import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Header from "./pages/components/Header";


export default function App(){
  return (
    <div>  
      
         <Header />

        <Routes>
          <Route path="/" element={<Home />}  />
          <Route path="/about" element={<About />}  />
        </Routes>

      
    </div>
    
  )
}