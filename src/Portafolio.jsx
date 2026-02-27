
import { useNavigate } from "react-router-dom"


function Portafolio(){
    
    const navigate=useNavigate();
    const irServicios=()=>
        {navigate('/soporte')}
    return(
        <div>
            <h1>DashBoard</h1>
        
            <button onClick={irServicios}>Soporte</button>
        
        </div>
    )
}
 export default Portafolio;