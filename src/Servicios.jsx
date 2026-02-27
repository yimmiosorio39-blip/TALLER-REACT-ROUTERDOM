
import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"

function Servicios(){
    const {codigo}=useParams();
    const navigate=useNavigate();
    const irServicios=()=>
        {navigate('/portafolio')}
    return(
        <div>
            <h1>Servicios</h1>
            <p>{codigo}</p>
            
            <button onClick={irServicios}>SERVICIOS</button>
        
        </div>
    )
}
 export default Servicios;