
import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"

function Dashboard(){
    const {codigo}=useParams();
    const navigate=useNavigate();
    const irServicios=()=>{navigate('/servicios')}
    return(
        <div>
            <h1>DashBoard</h1>
            <p>{codigo}</p>
            <button onClick={irServicios}>DASGBOARDe nA</button>
        
        </div>
    )
}
 export default Dashboard;