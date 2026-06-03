import { gql } from "graphql-request";

export const GET_PAGE = gql`
  query GetPage(
    $slug: String!
  ) {
    page(slug: $slug) {
      id
      name
      url

      ... on StandardPage {
        heading
        description
      }

      ... on NewsPage {
        title
        summary
        body
      }
    }
  }
`;