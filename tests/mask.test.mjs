import { test } from "node:test";
import assert from "node:assert/strict";
import { isMasked, maskConfig, maskSecret, mergeConfig } from "../lib/mask.ts";

test("maskSecret keeps only the last four characters", () => {
  assert.equal(maskSecret("sk_test_51Habcdefghijwxyz"), "••••••••wxyz");
  assert.equal(maskSecret("short"), "••••••••");
  assert.equal(maskSecret(""), "");
});

test("maskConfig masks secrets and leaves settings readable", () => {
  const masked = maskConfig({
    secret_key: "sk_test_51Habcdefghijwxyz",
    publishable_key: "pk_test_51Habcdefghijwxyz",
    webhook_secret: "whsec_abcdefghij1234",
    from_email: "hello@navabloom.com",
    from_name: "Nava Bloom",
  });
  assert.equal(masked.secret_key, "••••••••wxyz");
  assert.equal(masked.webhook_secret, "••••••••1234");
  assert.equal(masked.from_email, "hello@navabloom.com");
  assert.equal(masked.from_name, "Nava Bloom");
  // Publishable keys are public by design — they stay readable.
  assert.equal(masked.publishable_key, "pk_test_51Habcdefghijwxyz");
});

test("mergeConfig keeps a stored secret when the field comes back blank or masked", () => {
  const stored = {
    secret_key: "sk_test_REALVALUE0000",
    from_email: "hello@navabloom.com",
  };
  const merged = mergeConfig(stored, {
    secret_key: "",
    from_email: "",
    publishable_key: "pk_test_NEW0000",
  });
  assert.equal(merged.secret_key, "sk_test_REALVALUE0000");
  assert.equal(merged.from_email, "hello@navabloom.com");
  assert.equal(merged.publishable_key, "pk_test_NEW0000");
});

test("mergeConfig never writes a mask back over the real value", () => {
  const merged = mergeConfig(
    { api_key: "re_REALVALUE9999" },
    { api_key: maskSecret("re_REALVALUE9999") }
  );
  assert.equal(merged.api_key, "re_REALVALUE9999");
  assert.equal(isMasked("••••••••9999"), true);
});
