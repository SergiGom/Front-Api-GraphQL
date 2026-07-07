import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { UPDATE_PRICE } from "../graphql/mutations";

export default function UpdatePrice() {

  const [id, setId] = useState("");
  const [price, setPrice] = useState("");

  const [updatePrice] =
    useMutation(UPDATE_PRICE);

  const update = async () => {

    await updatePrice({
      variables: {
        id: parseInt(id),
        newPrice: parseFloat(price)
      }
    });

    alert("Precio actualizado");
  };

  return (
    <div>
      <h3>Actualizar Precio</h3>

      <input
        placeholder="ID"
        value={id}
        onChange={e => setId(e.target.value)}
      />

      <input
        placeholder="Nuevo Precio"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button onClick={update}>
        Actualizar
      </button>
    </div>
  );
}