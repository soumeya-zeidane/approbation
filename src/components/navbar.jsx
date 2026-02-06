import React, {useState} from "react";
import './navbar.css'
import { Navigate, useNavigate } from 'react-router-dom';
import {logout } from "../api/auth";
import out from '../assets/out.png';
import checklist from '../assets/production.png';
import dashbord from '../assets/report.png';
import { Link } from 'react-router-dom';
import docsap3 from '../assets/docsap3.png';
import './Dashboard';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
const Navbar = () => {

    const [burger_class, setBurgerClass] = useState("burger-bar unclicked")
    const [menu_class, setMenuClass] = useState("menu hidden")
    const [isMenuClicked, setIsMenuClicked] = useState(false)
    const [tokenpass,settokenpass]=useState(false)
    const navigate=useNavigate();

    
    const updateMenu = () => {
        if(!isMenuClicked) {
            setBurgerClass("burger-bar clicked")
            setMenuClass("menu visible")
        }
        else {
            setBurgerClass("burger-bar unclicked")
            setMenuClass("menu hidden")
        }
        setIsMenuClicked(!isMenuClicked)
    }
    const [open, setOpen] = useState(false);

 const handleConfirm = async () => {
  try {
    const data = await logout(); 
    navigate("/");
  } catch (err) {
    alert("Impossible de se déconnecter : " + err.message);
  }
};


    return(
        <div>
            <nav>
               
                     <div className="btn-img1">
                    <img src={docsap3}alt="" className="input-icon"/>
                    <span>DOCSAP</span> 
                     </div>
                   
                
            <Link className="icon-nav" to="/dashboard">
                <div className="btn-img">
                    <img src={dashbord}alt="" className="input-icon"/>
                    <span>Tableau de Bord</span>
                </div>
           </Link>
            <Link className="icon-nav" to="/approuver">
                <div className="btn-img">
                    <img src={checklist}alt="" className="input-icon"/>
                    <span>Commandes</span>
                </div>
                </Link>
             
                
            <div className="btn-img">
             <img src={out}alt="" className="input-icon"/>
              <button className="icon-nav" onClick={() => setOpen(true)} >Déconnecter</button>
            </div> 
              
         </nav>

          
        <Dialog open={open} >
            <DialogTitle>Voulez-vous vraiment vous déconnecter ?</DialogTitle>
            <DialogActions>
                <Button onClick={() => setOpen(false)}>Annuler</Button>
                <Button onClick={handleConfirm}>oui</Button>
            </DialogActions>
        </Dialog>
            </div>
            
      
    )
}

export default Navbar