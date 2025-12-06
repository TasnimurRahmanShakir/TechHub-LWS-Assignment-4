export const BASE_URL = "http://localhost:9000";

export const getImageUrl = (path) => {
  if (!path) return "https://placehold.co/400?text=No+Image";

  return `${BASE_URL}/${path}`;
};

export const api = {
  // ============
  // PRODUCTS
  // ============

  getProducts: async (params = {}) => {
    const cleanParams = {};

    for (const key in params) {
      const value = params[key];

      if (value != null && value !== "") {
        cleanParams[key] = value;
      }
    }
    const queryString = new URLSearchParams(params).toString();
    const url = params.q
      ? `${BASE_URL}/products/search?${queryString}`
      : `${BASE_URL}/products?${queryString}`;

    try {
      const res = await fetch(url);
      return await res.json();
    } catch (error) {
      console.error("API Error: getProducts", error);
      return { success: false, data: [] };
    }
  },

  getProductById: async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/products/${id}`);
      return await res.json();
    } catch (error) {
      console.error("API Error: getProductById", error);
      return { success: false, data: null };
    }
  },

  // ============
  // CATEGORIES
  // ============

  getCategories: async () => {
    try {
      const res = await fetch(`${BASE_URL}/categories`);
      return await res.json();
    } catch (error) {
      console.error("API Error: getCategories", error);
      return { success: false, data: [] };
    }
  },

  // ======
  // CART
  // ======

  getCart: async () => {
    try {
      const res = await fetch(`${BASE_URL}/cart`);
      return await res.json();
    } catch (error) {
      console.error("API Error: getCart", error);
      return { success: false, data: [] };
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      const res = await fetch(`${BASE_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      return await res.json();
    } catch (error) {
      console.error("API Error: addToCart", error);
      return { success: false };
    }
  },

  removeFromCart: async (cartId) => {
    try {
      const res = await fetch(`${BASE_URL}/cart/${cartId}`, {
        method: "DELETE",
      });
      return await res.json();
    } catch (error) {
      console.error("API Error: removeFromCart", error);
      return { success: false };
    }
  },

  updateCartQuantity: async (cartId, quantity) => {
    try {
      const res = await fetch(`${BASE_URL}/cart/${cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      return await res.json();
    } catch (error) {
      console.error("API Error: updateCartQuantity", error);
      return { success: false };
    }
  },

  clearCart: async () => {
    try {
      const res = await fetch(`${BASE_URL}/cart`, {
        method: "DELETE",
      });
      return await res.json();
    } catch (error) {
      console.error("API Error: clearCart", error);
      return { success: false };
    }
  },
};
