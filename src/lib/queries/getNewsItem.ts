import { gql } from "graphql-request";

export const GET_NEWS_ITEM = gql`
  query GetNewsItem(
    $id: ID!
  ) {
    newsItem(id: $id) {
      id
      title
      summary
      url
      publishDate
    }
  }
`;