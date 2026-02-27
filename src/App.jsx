import Dashboard from './Dashboard'
import Servicios from './Servicios'
import Portafolio from './Portafolio'
import Soporte from './Soporte'
import NavBar from './NavBar'
import Proyectodetalle from './Proyectodetalle'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

function App() {
  

  return (
    
      <div>
        <BrowserRouter>
        <NavBar></NavBar>
        <Routes>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/servicios' element={<Servicios></Servicios>}></Route>
          <Route path='/portafolio' element={<Portafolio></Portafolio>}></Route>
          <Route path='/soporte' element={<Soporte></Soporte> }></Route>
          <Route path='/proyecto:codigo' element={<Proyectodetalle></Proyectodetalle>}></Route>
        </Routes>
        </BrowserRouter>
      </div>
    
    
  )
}

export default App;
