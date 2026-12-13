import test from "node:test";
import assert from "node:assert/strict";
import { examples, visiblePins } from "../src/ideas.js";
test("combines topic and search, including community authors", () => {
  assert.equal(visiblePins(examples, " ROAD ", "Travel").length, 1);
  assert.equal(visiblePins(examples, "Road", "Food").length, 0);
  assert.equal(
    visiblePins([{ user: { username: "Kiran" } }], "kir", "Community").length,
    1,
  );
});
