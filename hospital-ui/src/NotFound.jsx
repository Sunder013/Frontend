import react from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
    const navigate=useNavigate()
    return (
        <center>
            <img src="https://whitebunnie.com/wp-content/uploads/2025/01/What-Is-a-404-Error.jpg" alt="404" width="70%" />
            <br></br>
            <button onClick={()=>navigate('/')}>Home Page</button>
        </center>
    )
}

export default NotFound