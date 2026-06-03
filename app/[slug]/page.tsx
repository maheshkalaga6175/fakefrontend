import { graphqlClient } from "@/src/lib/graphql-client";
import { GET_PAGE } from "@/src/lib/queries/getPage";


export default async function Page({
  params
}: {
  params: {
    slug: string;
  };
}) {
  const data =
    await graphqlClient.request(
      GET_PAGE,
      {
        slug: params.slug
      }
    );

  return (
    <div>
      <pre>
        {JSON.stringify(
          data,
          null,
          2
        )}
      </pre>
    </div>
  );
}