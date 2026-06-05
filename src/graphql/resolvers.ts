import { menuItems, pages, newsPages } from "./mockData";

import { getBbcNewsFeed }
  from "../datasources/bbcNewsDatasource";

import { mapBbcNews }
  from "../mappers/bbcNewsMapper";

export const resolvers = {
  Query: {

    menu: () => menuItems,

    news: async () => {
      const xml =
        await getBbcNewsFeed();

      return mapBbcNews(xml);
    },

    newsItem: async (
      _: any,
      args: { id: string }
    ) => {

      const xml =
        await getBbcNewsFeed();

      const items =
        mapBbcNews(xml);

      return items.find(
        (x: any) =>
          x.id === args.id
      );
    },

    page: (_: any, args: { slug: string }) => {

  console.log("PAGE QUERY");
  console.log("slug =", args.slug);

  const slug =
    args.slug.replace("/", "");

  if (slug === "") {
    console.log("HOME");
    return pages.home;
  }

  if (slug === "about") {
    console.log("ABOUT");
    return pages.about;
  }

  console.log("NOT FOUND");
  return null;
}
  },

  Page: {
    __resolveType(obj: any) {
      return obj.__typename;
    }
  }
};