import { gql } from "graphql-request";

export const GET_MENU = gql`
  query GetMenu {
    menu {
      id
      text
      url
    }
  }
`;