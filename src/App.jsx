
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import DefaultLayout from './layout/DefaultLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/chiSiamo'
import SingleProduct from './pages/SingleProduct';
import NotFound from './pages/NotFound';
import { BudgetProvider } from './context/BudgetContext';

// http://localhost:5173/pippo => /products/pippo

function App() {
  return (
    <BudgetProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path='/chisiamo' element={<About />} />
          <Route path='/products/:id' element={<SingleProduct />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </BudgetProvider>
  );
}

export default App;
