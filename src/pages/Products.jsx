import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom";
import {useBudget} from "../context/BudgetContext";
export default function Products(){
const [prodotti,setProdotti]= useState([]);
const [caricamento, setCaricamento]= useState(false);
const {budgetMode}= useBudget()
useEffect(()=>{
    fetchProdotti()
},[])
function fetchProdotti(){
    setCaricamento(true);
    axios
    .get("https://fakestoreapi.com/products")
    .then((resp)=>{
        setProdotti(resp.data);
        setCaricamento(false)
    })
}
const prodottiFiltrati = budgetMode
? prodotti.filter((prodotto) => prodotto.price <= 30)
: prodotti;
return(
    <div className="container py-5 ">
    <h1 className="text-danger">tutti i nostri prodotti</h1>
   <div className="row row-cols-1 row-cols-md-2  g-3 text-center">
  {prodottiFiltrati.map((prodotto) => (
    <div className="col" key={prodotto.id}>
      <img src={prodotto.image} alt="" />
      <h3>{prodotto.title}</h3>
      <p>prezzo: {prodotto.price}€</p>
      <Link to={`/products/${prodotto.id}`}>vedi di più</Link>
    </div>
  ))}
</div>

</div>
)
}