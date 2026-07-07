import { gql } from "@apollo/client";

export const PRODUCT_ADDED = gql`

subscription ProductAdded {

  onProductAdded {

    productId
    name
    listPrice

  }

}
`;