
import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"

function Proyectodetalle(){
    const {codigo}=useParams();
    const navigate=useNavigate();
    const irServicios=()=>{navigate('/servicios')}
    return(
        <div>
            <h1>Proyectodetalle</h1>
            <p>{codigo}</p>
            <button onClick={irServicios}>proyecto detalle</button>
        
        </div>
    )
}
 export default Proyectodetalle;