import { getProductsUrl } from "./url";

export const getProducts = async () => {
  const response = await fetch(getProductsUrl);
  const data = await response.json();
  return data;
};
