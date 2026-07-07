import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
query GetProducts($first: Int!, $after: String) {

  products(
    first: $first
    after: $after
  ) {

    nodes{

      productID
      name
      listPrice

    }

    pageInfo{

      hasNextPage
      hasPreviousPage
      startCursor
      endCursor

    }

  }

}
`;

export const GET_CUSTOMERS = gql`
query GetCustomers($first: Int!, $after: String) {

  customers(
    first: $first
    after: $after
  ) {

    nodes {

      customerID
      personID
      accountNumber

    }

    pageInfo {

      hasNextPage
      hasPreviousPage
      startCursor
      endCursor

    }

  }

}
`;

export const GET_PRODUCT_BY_ID = gql`
  query ($id: Int!) {
    productById(id: $id) {
      productID
      name
      listPrice
    }
  }
`;