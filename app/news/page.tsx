import Image from "next/image";

import { graphqlClient }
  from "@/src/lib/graphql-client";

import { GET_NEWS }
  from "@/src/lib/queries/getNews";
import Link from "next/link";

export default async function NewsPage() {
  const data =
    await graphqlClient.request(
      GET_NEWS
    );

  return (
    <div>
      {data.news.map(
        (item: any) => (
          <div
            key={item.id}
            className="mb-6 border-b pb-6">
            <Link
              href={item.url}
              className="flex gap-6"
            >
              {item.thumbnailUrl && (
                <Image
                  src={item.thumbnailUrl}
                  alt={item.title}
                  width={240}
                  height={134}
                  className="rounded object-cover"
                />
              )}

              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {item.title}
                </h2>

                <p className="text-gray-600 mb-2">
                  {item.publishDate}
                </p>

                <p>
                  {item.summary}
                </p>
              </div>
            </Link>
          </div>
        )
      )}
    </div>
  );
}