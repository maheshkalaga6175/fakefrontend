import { menuItems, pages, newsPages } from "./mockData";

export const resolvers = {
  Query: {
    menu: () => menuItems,

    news: () => newsPages,

    page: (_: any, args: { slug: string }) => {
      const slug = args.slug.replace("/", "");

      if (slug === "") {
        return pages.home;
      }

      if (slug === "about") {
        return pages.about;
      }

      return newsPages.find(
        x => x.url.endsWith(slug)
      );
    }
  },

  Page: {
    __resolveType(obj: any) {
      return obj.__typename;
    }
  }
};