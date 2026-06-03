import { gql } from "graphql-request";

export const GET_NEWS = gql`
  query GetNews {
    news {
      id
      title
      summary
      body
      url
    }
  }
`;