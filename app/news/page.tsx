import { graphqlClient } from "@/src/lib/graphql-client";
import { GET_NEWS } from "@/src/lib/queries/getNews";


export default async function NewsPage() {
  const data =
    await graphqlClient.request(
      GET_NEWS
    );

  return (
    <>
      {data.news.map(
        (item: any) => (
          <div key={item.id}>
            <h2>
              {item.title}
            </h2>

            <p>
              {item.summary}
            </p>
          </div>
        )
      )}
    </>
  );
}