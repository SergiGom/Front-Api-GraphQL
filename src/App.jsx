import ProductList from "./components/ProductList";
import CustomerList from "./components/CustomerList";
import ProductSearch from "./components/ProductSearch";
import AddProduct from "./components/AddProduct";
import UpdatePrice from "./components/UpdatePrice";
import NotificationBell from "./components/NotificationBell";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
    <div className="container">

      <h1>Adventure Works GraphQL</h1>

      <NotificationBell />

      <div className="card">
        <AddProduct />
      </div>

      <div className="card">
        <UpdatePrice />
      </div>

      <div className="card">
        <ProductSearch />
      </div>

      <div className="card">
        <h2>Productos</h2>
        <ProductList />
      </div>

      <div className="card">
        <h2>Clientes</h2>
        <CustomerList />
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;