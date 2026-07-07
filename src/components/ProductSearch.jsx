import { useLazyQuery } from "@apollo/client/react";
import { GET_PRODUCT_BY_ID } from "../graphql/queries";
import { useState } from "react";

export default function ProductSearch() {

  const [id, setId] = useState("");

  const [search, { data }] =
    useLazyQuery(GET_PRODUCT_BY_ID);

  const handleSearch = () => {
    search({
      variables: {
        id: parseInt(id)
      }
    });
  };

  return (
    <div>
      <h3>Buscar Producto</h3>

      <input
        type="number"
        value={id}
        onChange={e => setId(e.target.value)}
      />

      <button onClick={handleSearch}>
        Buscar
      </button>

      {data?.productById?.map(product => (
        <div key={product.productID}>
          <p>{product.name}</p>
          <p>${product.listPrice}</p>
        </div>
      ))}
    </div>
  );
}