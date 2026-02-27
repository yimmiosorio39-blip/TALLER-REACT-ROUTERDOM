
import { useNavigate } from "react-router-dom"


function Soporte(){

    const navigate=useNavigate();
    const irServicios=()=>{navigate('/dashboard')}
    return(
        <div>
            <h1>Soporte</h1>
            
            <button onClick={irServicios}>Soporte</button>
        
        </div>
    )
}
 export default Soporte;