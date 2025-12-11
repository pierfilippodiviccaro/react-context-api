import { NavLink } from "react-router-dom";
import { useBudget } from "../context/BudgetContext";

export default function Navbar() {
  const { budgetMode, setBudgetMode } = useBudget();
  
  const toggleBudgetMode = () => setBudgetMode(prev => !prev);  
  
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <NavLink className="nav-link fs-3" aria-current="page" to="/">miao</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" 
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" 
                aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">i nostri prodotti</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/chisiamo">un po su di noi</NavLink>
            </li>
          </ul>
          <div className="ms-auto">
            <button 
              className={`btn ${budgetMode ? "btn-danger" : "btn-success"} px-3 py-2`} 
              onClick={toggleBudgetMode}
            >
              {budgetMode ? "Disattiva Budget Mode" : "Attiva Budget Mode"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
