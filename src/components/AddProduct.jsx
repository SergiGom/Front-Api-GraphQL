import { useMutation } from "@apollo/client/react";
import { ADD_PRODUCT } from "../graphql/mutations";
import { useState } from "react";

export default function AddProduct() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [addProduct] =
    useMutation(ADD_PRODUCT);

  const save = async () => {

    await addProduct({
      variables: {
        name,
        productNumber:
          "PR-" + Date.now(),
        listPrice:
          parseFloat(price)
      }
    });

    setName("");
    setPrice("");
  };

  return (
    <div>
      <h3>Crear Producto</h3>

      <input
        placeholder="Nombre"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Precio"
        type="number"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button onClick={save}>
        Guardar
      </button>
    </div>
  );
}