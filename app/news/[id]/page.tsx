import { graphqlClient }
  from "@/src/lib/graphql-client";
import { GET_NEWS_ITEM } from "@/src/lib/queries/getNewsItem";



export default async function NewsDetails({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {

  const { id } =
    await params;

  const data =
    await graphqlClient.request(
      GET_NEWS_ITEM,
      {
        id
      }
    );

  const news =
    data.newsItem;

  if (!news) {
    return (
      <h1>
        News not found
      </h1>
    );
  }

  return (
    <div>

      <h1>
        {news.title}
      </h1>

      <p>
        {news.summary}
      </p>

      <p>
        {news.publishDate}
      </p>

      <a
        href={news.url}
        target="_blank"
      >
        View Original Article
      </a>

    </div>
  );
}