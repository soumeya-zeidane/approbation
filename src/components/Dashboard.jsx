import React, { useState,useEffect} from "react";
import { tableBodyClasses, TextField, Typography } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { getOrders } from "../api/aprouved";
import { draftnum} from "../api/orderbynum";
import dayjs from 'dayjs';
import { Card,CardMedia,Box,CardContent } from '@mui/material';
import approved from '../assets/approved.png';
import pending from '../assets/pending.png';
import "dayjs/locale/fr";
import "./Dashbord.css";
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
const Dashboard = () => {
   const [orders, setOrders] = useState([]);
  const [startDate, setstartDate] = useState(null);
  const [showTable, setShowTable] = useState(false);
  const [endDate, setendDate] = useState(null);
  
const [statusFilter, setStatusFilter] = useState(""); 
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
        
        const normalizedDrafts = draftsData.map(d => ({
           code: d.DocEntry,
            name: d.CardName,
            total: d.DocTotal
        }));
        const merged = ordersData.map(order => {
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
  function filterByStatus(orders, status) {
  
  return orders.filter(order => order.statut === status);
  
}

const filteredOrders = filterByStatus(orders, statusFilter).filter(order => {
  const orderDate = dayjs(order.date);
  return (
    (!startDate || orderDate.isSameOrAfter(dayjs(startDate).startOf("day"))) &&
    (!endDate || orderDate.isSameOrBefore(dayjs(endDate).endOf("day")))
  );
});

const pendingcpt = orders.filter(order => {
  const orderDate = dayjs(order.date);
  return (
    order.statut === "arsPending" &&
    (!startDate || orderDate.isSameOrAfter(dayjs(startDate).startOf("day"))) &&
    (!endDate || orderDate.isSameOrBefore(dayjs(endDate).endOf("day")))
  );
}).length;

const approuvedcpt = orders.filter(order => {
  const orderDate = dayjs(order.date);
  return (
    order.statut === "arsApproved" &&
    (!startDate || orderDate.isSameOrAfter(dayjs(startDate).startOf("day"))) &&
    (!endDate || orderDate.isSameOrBefore(dayjs(endDate).endOf("day")))
  );
}).length;

const rejectcpt = orders.filter(order => {
  const orderDate = dayjs(order.date);
  return (
    order.statut === "arsNotApproved" &&
    (!startDate || orderDate.isSameOrAfter(dayjs(startDate).startOf("day"))) &&
    (!endDate || orderDate.isSameOrBefore(dayjs(endDate).endOf("day")))
  );
}).length;

   
  return (
  
<div className="dashbord-container">
      <Typography variant="h6">Filtrer commandes par période </Typography>

     <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fr">
        <div className="champs">
        <DatePicker
          label="à partir"
          value={startDate}
          onChange={(date) => setstartDate(date)}
         
        />
        <DatePicker
          label="Jusqu'au"
          value={endDate}
          onChange={(date) => setendDate(date)}
          
        />
         </div>
      </LocalizationProvider>


   
    <Box className="cards-container">
      
    <Card className="card-dashboard" onClick={()=>{setShowTable(!showTable);setStatusFilter("arsApproved")}}>
          <CardContent >
          <Typography variant="h4">Total approuvée</Typography>
          <Typography variant="h2" >{ approuvedcpt}</Typography>
          <Typography variant="body2" color="text.secondary">
            Commandes approuvées
        {/* {selectedDate ? `du ${selectedDate.format("DD/MM/YYYY")}` : "(toutes)"} :{" "} */}
          </Typography>
        </CardContent>
      
      <AssignmentTurnedInOutlinedIcon sx={{ fontSize: 50, color: 'green',marginTop:1,marginLeft:2 }} />
      
    </Card>
    
    
 
    <Card className="card-dashboard"onClick={()=>{setShowTable(!showTable);setStatusFilter("arsPending")}}>
              
        
          <CardContent >
          <Typography variant="h4">Total en attente</Typography>
          <Typography variant="h2" >{ pendingcpt} </Typography>
          <Typography variant="body1" color="text.secondary">
            Commandes en attente
            {/* Commandes en attente{" "}
        {selectedDate ? `du ${selectedDate.format("DD/MM/YYYY")}` : "(toutes)"} :{" "} */}
        <b> </b>
          </Typography>
        </CardContent>
    
    <PendingActionsIcon sx={{ fontSize: 50, color: 'orange',marginTop:1,marginLeft:2 }} />
   
    </Card>

    <Card className="card-dashboard" onClick={()=>{setShowTable(!showTable);setStatusFilter("arsNotApproved")}}>
              
        
          <CardContent >
          <Typography variant="h4">Total rejeté</Typography>
          <Typography variant="h2">{ rejectcpt}</Typography>
          <Typography variant="body1" color="text.secondary">
             Commandes rejetés
          </Typography>
        </CardContent>
      <CancelPresentationIcon sx={{ fontSize: 50, color: 'red',marginTop:1,marginLeft:2 }} />
      
    </Card>
    </Box>
    
      
      {showTable &&   (
        <table className="table">
          <thead>
            <tr>
              <th>Numero</th>
              <th>Date</th>
               <th>Code Client</th>
                <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
           {filteredOrders.length=== 0 ? (
    <tr>
      <td colSpan="6">Aucune commande trouvée</td>
    </tr>
  ) : (
    filteredOrders.map((order) => (
      <tr key={order.code}>
        <td>{order.code}</td>
        <td>{formatDate(order.date)}</td>
        <td>{order.name}</td>
        <td>{order.total}</td>
        <td>{order.statut}</td>
        
              </tr>
            ))
          )
          }
          </tbody>
        </table>
      )}
      
    
    </div>
    
  )
}

export default Dashboard
