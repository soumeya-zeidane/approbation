import React, { useState, useEffect } from "react";
import { getOrders,updatestatus,cherchecode } from "../api/aprouved"; 
import { draftnum} from "../api/orderbynum";
import { TablePagination } from '@mui/material';
import search from '../assets/search.png';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './Commande.css';
import { Link , useParams} from 'react-router-dom';
import detail from './Details';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField
} from "@mui/material";

function Approuver() {
  const [page, setPage] = useState(0);
const [rowsPerPage, setRowsPerPage] = useState(5);  
  const [orders, setOrders] = useState([]);
  const [orders2, setOrders2] = useState([]);
  const [error, setError] = useState("");
  const [code, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [open, setOpen] = useState(false);
  const [remark, setRemark] = useState("");
  const [selectedOrderCode, setSelectedOrderCode] = useState(null);
  const [draft, setDraft] = useState(null);
  const [mergedData, setMergedData] = useState([]);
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

   
     function formatDate(dateString) {
        const date = new Date(dateString);
        const jour = String(date.getDate()).padStart(2, '0');
        const mois = String(date.getMonth() + 1).padStart(2, '0');
        const annee = date.getFullYear();
        return `${jour}/${mois}/${annee}`;
     }
   
useEffect(() => {
    const fetchData = async () => {
      try {
        const ordersData = await getOrders();     
        const draftsData = await draftnum();    
       console.log(draftsData);
       
        const pendingOnly = ordersData.filter(o => o.statut === "arsPending");

        const normalizedDrafts = draftsData.map(d => ({
           code: d.DocEntry,
            name: d.CardName,
            total: d.DocTotal
        }));

        const merged = pendingOnly.map(order => {
          const extra = normalizedDrafts.find(d => d.code === order.code);
          return {
            ...order,
            name: extra?.name || "",
            total: extra?.total || 0
          };
        });

        setOrders(merged);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement des données");
      }
    };

    fetchData();
  }, []);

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
            toast.success("Approbation  réussie !");
    } else {
      toast.error("Le statut est encore en attente !");
    }
      setOrders((prev) => prev.filter((order) => order.code !== orderId));
      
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
            Remarks: remarque ,
          },
        ],
      });
      console.log("Réponse :", res);
       if (res.status === 200 || res.status === 204) {
           console.log("avant toast")
            toast.success(" Rejet effectué !");
    } else {
      toast.error("Le statut est encore en attente !");
    }
      setOrders((prev) => prev.filter((order) => order.code !== orderId));
      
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
  

  const filteredOrders = orders.filter((order) =>
    order.code.toString().includes(code)
  );


const handleChangePage = (event, newPage) => {
   setPage(newPage);
};

const handleChangeRowsPerPage = (event) => {
     setRowsPerPage(parseInt(event.target.value, 10));
     setPage(0);  
};
 const notify = () => toast.success("✅ Opération réussie !");

   return (
    <div>
      <div className="header">
        <h1>Liste des Commandes à approuver</h1>
      </div>
      <div className="table-header">
        
  <div className="input-container">
    <input
      type="text"
      placeholder="Rechercher ..."
      value={code}
      onChange={(e) => setSearchId(e.target.value)}
    />
    <img src={search} alt="search" className="input-icon" />
  </div>
  <TablePagination
    component="div"
    count={orders.length}
    page={page}
    onPageChange={handleChangePage}
    rowsPerPage={rowsPerPage}
     labelRowsPerPage="Lignes par page"
    onRowsPerPageChange={handleChangeRowsPerPage}
    rowsPerPageOptions={[5, 10, 25]}
  />
</div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      
      <table className="table">

        <thead>
          <tr>
            <th>Numero</th>
            <th>Date</th>
            <th>Code Client</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
  {filteredOrders.length=== 0 ? (
    <tr>
      <td colSpan="6">Aucune commande trouvée</td>
    </tr>
  ) : (
    filteredOrders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((order) => (
      <tr key={order.code}>
        <td>{order.code}</td>
        <td>{formatDate(order.date)}</td>
        <td>{order.name}</td>
        <td>{order.total}</td>
        <td>{order.statut}</td>
        <td>
  <div className="button-container" style={{ display: "flex", gap: "10px" }}>
    <button className="btn btn-primary" onClick={() => Approuver(order.code)}>
      Approuver
    </button>
    <button className="btn btn-secondary"  onClick={() => {
          setSelectedOrderCode(order.code); 
          setRemark("");                    
          setOpen(true);                     
        }}>
      Rejeter
    </button>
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
    <Link to={`/detail/${order.code}`} className="btn btn-third" style={{ textDecoration: "none", display: "inline-block" }}>
      Afficher
    </Link>
  </div>
</td>

      </tr>
    ))
  )}
</tbody>

      </table>
      
    </div>
  );
}

export default Approuver;
  

