export async function getBbcNewsFeed() {
  const response = await fetch(
    "https://feeds.bbci.co.uk/news/rss.xml",
    {
    //   next: {
    //     revalidate: 300
    //   }
    cache: "no-cache"
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch BBC RSS feed: ${response.status}`
    );
  }

  return response.text();
}