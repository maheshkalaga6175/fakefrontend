import { graphqlClient } from "@/src/lib/graphql-client";
import { GET_PAGE } from "@/src/lib/queries/getPage";


export default async function Home() {
  const data = await graphqlClient.request(
    GET_PAGE,
    {
      slug: ""
    }
  );

  return (
    <>
      <h1>
        {data.page.heading}
      </h1>

      <p>
        {data.page.description}
      </p>
    </>
  );
}