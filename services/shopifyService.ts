/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const SHOPIFY_DOMAIN = (import.meta as any).env.VITE_SHOPIFY_STORE_DOMAIN;
const STOREFRONT_ACCESS_TOKEN = (import.meta as any).env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export const shopifyFetch = async (query: string, variables = {}) => {
  if (!SHOPIFY_DOMAIN || !STOREFRONT_ACCESS_TOKEN) {
    console.error("Shopify credentials missing");
    return null;
  }

  const response = await fetch(`https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_ACCESS_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  return response.json();
};

export const getShopifyProducts = async () => {
  const query = `
    {
      products(first: 20) {
        edges {
          node {
            id
            title
            description
            handle
            priceRange {
              minVariantPrice {
                amount
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch(query);
  return response?.data?.products?.edges.map(({ node }: any) => ({
    id: node.id,
    name: node.title,
    description: node.description,
    price: parseFloat(node.priceRange.minVariantPrice.amount),
    imageUrl: node.images.edges[0]?.node.url,
    category: 'Boutique', // Mapping simplifié
    features: ['Qualité Shopify', 'Paiement Sécurisé'],
  }));
};

export const createShopifyCheckout = async (variantId: string) => {
  const query = `
    mutation checkoutCreate($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          webUrl
        }
      }
    }
  `;

  const variables = {
    input: {
      lineItems: [{ variantId, quantity: 1 }]
    }
  };

  const response = await shopifyFetch(query, variables);
  return response?.data?.checkoutCreate?.checkout?.webUrl;
};
