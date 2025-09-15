import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard(){

    const[message,setMessage]=useState();
    const navigate = useNavigate();
    axios.defaults.withCredentials = true;
    useEffect(()=>{
        axios.get('http://localhost:3000/dashboard')
        .then(res => {
            if(res.data.valid){
                setMessage(res.data.message);
            }
            else{
                navigate("/");
            }
            })
        .catch (err => console.log(err))
    },[navigate])

    return(
        <>
        <div className="text-center sm:text-left"><h1>Welcome to Your Dashboard : {message}</h1></div>
        </>
    );
}
export default Dashboard;