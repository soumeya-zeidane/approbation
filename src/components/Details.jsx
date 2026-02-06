import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderByNum } from "../api/orderbynum";
import './Commande.css';

import {Link,useNavigate} from 'react-router-dom';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { updatestatus } from "../api/aprouved";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField
} from "@mui/material";
function Details() {
  const {code} = useParams();
  const [draft, setDraft] = useState(null);
  
  const navigate = useNavigate();

  useEffect(() => {
  if (!code) return; 
  console.log("reçu :", code);
     getOrderByNum(code).then(setDraft)
    .catch(err => console.error(err));
}, [code]); 
const [open, setOpen] = useState(false);
  const [remark, setRemark] = useState("");
  const [selectedOrderCode, setSelectedOrderCode] = useState(null);
   
  const handleClose = () => {
  setOpen(false);
   setRemark("");
  setSelectedOrderCode(null);
};
 const handleConfirm = async () => {
  if (!remark) {
    toast.error("Veuillez saisir une remarque");
    return;
  }
  if (!selectedOrderCode) {
    toast.error("Aucune commande sélectionnée");
    return;
  }

  try {
    await Rejeter(selectedOrderCode, remark);
    handleClose();
  } catch (error) {
    console.error(error);
    toast.error("Erreur lors du rejet");
  }
};
  const Approuver = async (orderId) => {
    try {
      const res=await updatestatus(orderId, {
        ApprovalRequestDecisions: [
          {
            Status: "ardApproved",
            ApproverUserName: "stage3",
            ApproverPassword: "123456",
            Remarks: "Approved - OK",
          },
        ],
      });
      console.log("Réponse :", res);
       if (res.status === 200 || res.status === 204) {
           console.log("avant toast")
            toast.success("Opération réussie !");
             navigate("/approuver");
    } else {
      toast.error("Le statut est encore en attente !");
    }
      
    } catch (error) {
      toast.error("Erreur réseau ou serveur");
      if (error.response) {
        console.error("Erreur API:", error.response.data);
        setError(`Erreur API : ${JSON.stringify(error.response.data)}`);
      } else {
        console.error("Erreur inconnue:", error.message);
        setError("Erreur inconnue");
      }

        
} 
  };
  
     const Rejeter = async (orderId,remarque) => {
      try {
        const res=await updatestatus(orderId, {
          ApprovalRequestDecisions: [
            {
              Status: "ardNotApproved",
              ApproverUserName: "stage3",
              ApproverPassword: "123456",
              Remarks: remarque,
            },
          ],
        });
        console.log("Réponse :", res);
         if (res.status === 200 || res.status === 204) {
             console.log("avant toast")
              toast.success("Rejet effectué !");          
              navigate("/approuver");
      } else {
        toast.error("Le statut est encore en attente !");
      }
        
      } catch (error) {
        toast.error("Erreur réseau ou serveur");
        if (error.response) {
          console.error("Erreur API:", error.response.data);
          setError(`Erreur API : ${JSON.stringify(error.response.data)}`);
        } else {
          console.error("Erreur inconnue:", error.message);
          setError("Erreur inconnue");
        }
  
          
  } 
    };

   function formatDate(dateString) {
        const date = new Date(dateString);
        const jour = String(date.getDate()).padStart(2, '0');
        const mois = String(date.getMonth() + 1).padStart(2, '0');
        const annee = date.getFullYear();
        return `${jour}/${mois}/${annee}`;
     }
     



  if (!draft) return <p>Chargement...</p>;

   return ( 
     <div  className="containerr ">
      <div className="card-header">
       <h2>Code Client : {draft.CardCode}  -  {draft.CardName}</h2> 
      <div className="order-details">
       <p><strong>Date : </strong>{formatDate(draft.DocDate)}</p>
       <p><strong>Adresse : </strong>{draft.Address}</p>
       </div>
      </div>
    <table className="table">
      <thead>
        <tr>
          <th>Code de l'article</th>
          <th>Description</th>
          <th>Quantite</th>
          <th>Prix</th>
        </tr>
      </thead>
      <tbody>
        {draft && Array.isArray(draft.DocumentLines) && draft.DocumentLines.map((line, i) => (
            <tr key={i}>
                  <td>{line.ItemCode}</td>
                  <td>{line.ItemDescription}</td>
                  <td>{line.Quantity}</td>
                  <td>{line.Price}</td>
                </tr>
              
            ))}
      </tbody>
       <tfoot>
      
          <tr>
              <td colSpan={1} style={{ border: "none", padding: "0px", textAlign: "left"}}>
                <div className="button-container ">
          <Link className="btn btn-third" to={`/approuver`}>Retour</Link>
          <button className="btn btn-primary" onClick={() => Approuver(draft.DocEntry)}>Approuver</button>
          <button className="btn btn-secondary" onClick={() => {
          setSelectedOrderCode(draft.DocEntry);
          setRemark("");                   
          setOpen(true);                   
        }} >Rejeter</button>
          <Dialog open={open} onClose={handleClose}>
  <DialogTitle>Veuillez entrer une remarque</DialogTitle>
  <DialogContent>
    <TextField
      autoFocus
      margin="dense"
      label="Remarque"
      type="text"
      fullWidth
      value={remark}
      onChange={(e) => setRemark(e.target.value)}
    />
  </DialogContent>
  <DialogActions>
    <Button onClick={handleClose}>Annuler</Button>
    <Button onClick={handleConfirm}>OK</Button>
  </DialogActions>
</Dialog>
         </div>
          </td>
          <td colSpan={2}  style={{
        border: "none",       
        padding: "0px",         
      }}></td>
  <div className="left">Total HT: </div> <div className="right">{draft.DocumentLines.reduce((sum, line) => sum + line.LineTotal, 0)} DH</div>

</tr>
<tr>
  <td colSpan={3}  style={{
        border: "none",      
        padding: 0             
      }}></td>
   <div className="left">TVA:{draft.DocumentLines[0]?.TaxPercentagePerRow}%</div>
  <div className="right">{draft.VatSum} DH</div>
</tr>
<tr >
   <td  colSpan={3}  style={{
        border: "none",       
        padding: 0             
      }}></td>
   <div className="left">Total TTC:</div> <div className="right"> {draft.DocTotal} DH</div>

</tr>
          
         
          </tfoot>
    </table>
             
  </div>
  );

}

export default Details;
