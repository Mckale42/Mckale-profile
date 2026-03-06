const CART_KEY = "dispensary-cart-count";

export function getCartCount() {
  if (typeof window === "undefined") return 0;
  return Number(window.localStorage.getItem(CART_KEY) || 0);
}

export function addToCart(quantity = 1) {
  if (typeof window === "undefined") return 0;
  const next = getCartCount() + quantity;
  window.localStorage.setItem(CART_KEY, String(next));
  window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count: next } }));
  return next;
}
