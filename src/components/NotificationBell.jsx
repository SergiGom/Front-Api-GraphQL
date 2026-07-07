import { useState } from "react";
import { useSubscription } from "@apollo/client/react";
import { FaBell } from "react-icons/fa";
import { toast } from "react-toastify";

import { PRODUCT_ADDED } from "../graphql/subscriptions";

export default function NotificationBell() {

  const [notifications, setNotifications] = useState([]);

  const [open, setOpen] = useState(false);

  useSubscription(PRODUCT_ADDED, {

    onData: ({ data }) => {

      const product = data.data?.onProductAdded;

      if (!product)
        return;

      toast.success(
        `Nuevo producto agregado: ${product.name}`
      );

      setNotifications(prev => [

        {
          id: product.productId,
          name: product.name,
          price: product.listPrice
        },

        ...prev

      ].slice(0, 5));

    }

  });

  return (

    <div
      style={{
        position: "relative"
      }}
    >

      <div

        className="bell-container"

        onClick={() => setOpen(!open)}

      >

        <FaBell size={24} />

        {

          notifications.length > 0 &&

          <span className="counter">

            {notifications.length}

          </span>

        }

      </div>

      {

        open &&

        <div

          style={{

            position: "absolute",

            right: 0,

            top: "70px",

            width: "320px",

            background: "white",

            borderRadius: "10px",

            boxShadow: "0 4px 15px rgba(0,0,0,.2)",

            zIndex: 100,

            padding: "15px"

          }}

        >

          <h4
            style={{
              marginBottom: "10px"
            }}
          >
            Últimos productos
          </h4>

          {

            notifications.length === 0

              ?

              <p>No hay notificaciones.</p>

              :

              notifications.map(notification => (

                <div

                  key={notification.id}

                  style={{

                    borderBottom: "1px solid #ddd",

                    paddingBottom: "10px",

                    marginBottom: "10px"

                  }}

                >

                  <strong>

                    {notification.name}

                  </strong>

                  <br />

                  Precio:

                  {" "}

                  ${Number(notification.price).toFixed(2)}

                </div>

              ))

          }

        </div>

      }

    </div>

  );

}