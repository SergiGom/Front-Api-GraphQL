import { useState } from "react";
import { useQuery } from "@apollo/client/react";

import { GET_PRODUCTS } from "../graphql/queries";

const PAGE_SIZE = 20;

export default function ProductList() {

  const [cursor, setCursor] = useState(null);

  const [history, setHistory] = useState([]);

  const [page, setPage] = useState(1);

  const {

    loading,

    error,

    data,

    refetch

  } = useQuery(

    GET_PRODUCTS,

    {

      variables: {

        first: PAGE_SIZE,

        after: cursor

      }

    }

  );

  if (loading)
    return <p>Cargando...</p>;

  if (error)
    return (

      <div>

        <p>Error al cargar productos</p>

        <pre>{error.message}</pre>

      </div>

    );

  const pageInfo = data.products.pageInfo;

  const nextPage = () => {

    if (!pageInfo.hasNextPage)
      return;

    setHistory(prev => [

      ...prev,

      cursor

    ]);

    setCursor(pageInfo.endCursor);

    setPage(prev => prev + 1);

  };

  const previousPage = () => {

    if (history.length === 0)
      return;

    const newHistory = [...history];

    const previousCursor = newHistory.pop();

    setHistory(newHistory);

    setCursor(previousCursor);

    setPage(prev => prev - 1);

  };

  return (

    <div>

      <div

        style={{

          display: "flex",

          justifyContent: "space-between",

          marginBottom: "15px"

        }}

      >

        <button

          onClick={() => refetch()}

        >

          🔄 Actualizar

        </button>

        <strong>

          Página {page}

        </strong>

      </div>

      <table>

        <thead>

          <tr>

            <th>ID</th>

            <th>Nombre</th>

            <th>Precio</th>

          </tr>

        </thead>

        <tbody>

          {

            data.products.nodes.map(

              product => (

                <tr

                  key={product.productID}

                >

                  <td>

                    {product.productID}

                  </td>

                  <td>

                    {product.name}

                  </td>

                  <td>

                    ${Number(product.listPrice).toFixed(2)}

                  </td>

                </tr>

              )

            )

          }

        </tbody>

      </table>

      <div

        style={{

          display: "flex",

          justifyContent: "center",

          gap: "15px",

          marginTop: "20px"

        }}

      >

        <button

          onClick={previousPage}

          disabled={page === 1}

        >

          ◀ Anterior

        </button>

        <button

          onClick={nextPage}

          disabled={!pageInfo.hasNextPage}

        >

          Siguiente ▶

        </button>

      </div>

    </div>

  );

}