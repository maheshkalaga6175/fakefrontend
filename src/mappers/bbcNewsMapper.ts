import { XMLParser } from "fast-xml-parser";

export function mapBbcNews(xml: string) {
  const parser = new XMLParser({
    ignoreAttributes: false
  });

  const parsed = parser.parse(xml);

  const items =
    parsed?.rss?.channel?.item ?? [];

console.log("Parsed BBC News items:", items);

  return items.map(
    (item: any, index: number) => ({
      id: index.toString(),
      title: item.title,
      summary: item.description,
      url: item.link,
      publishDate: item.pubDate,

      thumbnailUrl:
        item["media:thumbnail"]?.["@_url"] ??
        null,
    })
  );
}