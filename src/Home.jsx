// import React, { useState, useEffect } from "react";
// import axios from "axios";

// function Home() {
//   const [orders, setOrders] = useState([]);

//   const getOrders = async () => {
//     try {
//       const response = await axios.get("https://192.168.0.32:50000/b1s/v2/Orders", {
//         headers: {
//           // Ajoute ici ton cookie/sessionId si besoin
//           // Cookie: `B1SESSION=${sessionId}`,
//         },
//       });
//       const data = response.data.value;
//       setOrders(
//         data.map((order) => ({
//           client: order.CardCode,
//           date: order.DocDate,
//         }))
//       );
//     } catch (error) {
//       console.error("Erreur lors de la récupération des commandes", error);
//     }
//   };

//   useEffect(() => {
//     getOrders();
//   }, []);

//   return (
//     <div>
//       <h1>Bienvenue</h1>
//       <table border="1" style={{ width: "100%", marginTop: 20 }}>
//         <thead>
//           <tr>
//             <th>Client</th>
//             <th>Date</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.length === 0 ? (
//             <tr>
//               <td colSpan="2">Aucune commande trouvée</td>
//             </tr>
//           ) : (
//             orders.map((order, i) => (
//               <tr key={i}>
//                 <td>{order.client}</td>
//                 <td>{order.date}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Home;
