import { notFound } from "next/navigation";

import { graphqlClient } from "@/src/lib/graphql-client";
import { GET_PAGE } from "@/src/lib/queries/getPage";

export default async function Page({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  const { slug } = await params;

  const data =
    await graphqlClient.request(
      GET_PAGE,
      {
        slug,
      }
    );

  if (!data?.page) {
    notFound();
  }

  return (
    <div>
      <h1>
        {data.page.name}
      </h1>

      {"heading" in data.page && (
        <p>
          {data.page.heading}
        </p>
      )}

      {"description" in data.page && (
        <p>
          {data.page.description}
        </p>
      )}
    </div>
  );
}