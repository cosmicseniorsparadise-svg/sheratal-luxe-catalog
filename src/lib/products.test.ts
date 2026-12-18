import { test } from "node:test";
import { strict as assert } from "node:assert";
import { CHRISTMAS_COLLECTION, formatPrice, getProduct } from "./products";

for (const [id, price] of [
  ["royal-plum-embroidered-co-ord-set", 2999],
  ["blush-pink-embroidered-palazzo-set", 2749],
  ["cocoa-embroidered-kurta-palazzo-set", 2599],
] as const) {
  test(`${id} has its approved price`, () => assert.equal(getProduct(id)?.price, price));
  test(`${id} belongs to Ethnic Wear`, () => assert.equal(getProduct(id)?.category, "Ethnic Wear"));
  test(`${id} does not use Shopify`, () => assert.equal(getProduct(id)?.checkoutMode, "whatsapp"));
}

for (const id of [
  "christmas-crimson-wrap-knit-leather-mini-set",
  "christmas-burgundy-embellished-knit-leather-mini-set",
  "christmas-ivory-textured-knit-tiered-mini-set",
  "christmas-sage-smocked-knit-belted-mini-set",
  "christmas-black-sequin-knit-tiered-mini-set",
  "christmas-ivory-sweater-red-pencil-skirt-set",
] as const) {
  test(`${id} is in the Christmas collection at 50% off`, () => {
    const product = getProduct(id);
    assert.ok(product);
    assert.equal(product.collection, CHRISTMAS_COLLECTION);
    assert.equal(product.category, "Western Dresses");
    assert.equal(product.price, 3000);
    assert.equal(product.salePrice, 1500);
    assert.equal(formatPrice(product.salePrice), "₹1,500");
    assert.equal(product.checkoutMode, "whatsapp");
    assert.ok(product.image.startsWith("https://"));
  });
}