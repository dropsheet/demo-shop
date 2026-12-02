import assert from "node:assert/strict";
import { test } from "node:test";
import { basePath } from "../next.config.ts";

test("preview mounts under /dropsheet/demo-shop/<alias slug>", () => {
  assert.equal(basePath({ VERCEL_ENV: "preview", VERCEL_BRANCH_URL: "demo-shop-git-wo-1-x-dropsheet.vercel.app" }), "/dropsheet/demo-shop/wo-1-x");
});

test("preview without an alias mounts under /dropsheet/demo-shop/<branch slug>", () => {
  assert.equal(basePath({ VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "wo-1/X" }), "/dropsheet/demo-shop/wo-1-x");
});

test("production and local builds stay at the root", () => {
  assert.equal(basePath({ VERCEL_ENV: "production", VERCEL_BRANCH_URL: "demo-shop-git-main-dropsheet.vercel.app" }), "");
  assert.equal(basePath({}), "");
});

test("NEXT_BASE_PATH overrides", () => {
  assert.equal(basePath({ NEXT_BASE_PATH: "/dropsheet/demo-shop/ci-smoke/", VERCEL_ENV: "preview", VERCEL_BRANCH_URL: "demo-shop-git-wo-1-x-dropsheet.vercel.app" }), "/dropsheet/demo-shop/ci-smoke");
  assert.equal(basePath({ NEXT_BASE_PATH: "", VERCEL_ENV: "preview" }), "");
});
