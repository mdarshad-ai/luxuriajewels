import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";

const httpLink = createHttpLink({
  uri: `${process.env["NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN"]}/api/${process.env["NEXT_PUBLIC_SHOPIFY_API_VERSION"]}/graphql.json`,
});

const authLink = setContext((_, { headers }) => {
  return {
    headers: {
      ...headers,
      "X-Shopify-Storefront-Access-Token":
        process.env["NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN"],
      "Content-Type": "application/json",
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache({
    typePolicies: {
      Product: {
        fields: {
          variants: {
            merge: false,
          },
        },
      },
      Collection: {
        fields: {
          products: {
            merge: false,
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: "all",
    },
    query: {
      errorPolicy: "all",
    },
  },
});
