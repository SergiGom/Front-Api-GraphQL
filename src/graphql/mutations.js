import { gql } from "@apollo/client";

export const ADD_PRODUCT = gql`
  mutation (
    $name: String!
    $productNumber: String!
    $listPrice: Decimal!
  ) {
    addProduct(
      input: {
        name: $name
        productNumber: $productNumber
        listPrice: $listPrice
      }
    ) {
      productId
      name
      listPrice
    }
  }
`;

export const UPDATE_PRICE = gql`
  mutation (
    $id: Int!
    $newPrice: Decimal!
  ) {
    updatePrice(
      id: $id
      newPrice: $newPrice
    ) {
      productID
      name
      listPrice
    }
  }
`;