export const menuItems = [
  {
    id: "1",
    text: "Home",
    url: "/"
  },
  {
    id: "2",
    text: "About",
    url: "/about"
  },
  {
    id: "3",
    text: "News",
    url: "/news"
  }
];

export const pages = {
  home: {
    __typename: "StandardPage",
    id: "100",
    name: "Home",
    url: "/",
    heading: "Welcome To Our Website",
    description: "Home Page Description"
  },

  about: {
    __typename: "StandardPage",
    id: "101",
    name: "About",
    url: "/about",
    heading: "About Us",
    description: "About Company"
  }
};

export const newsPages = [
  {
    __typename: "NewsPage",
    id: "200",
    name: "News One",
    url: "/news/news-one",
    title: "News One",
    summary: "Summary One",
    body: "Body One"
  },

  {
    __typename: "NewsPage",
    id: "201",
    name: "News Two",
    url: "/news/news-two",
    title: "News Two",
    summary: "Summary Two",
    body: "Body Two"
  }
];