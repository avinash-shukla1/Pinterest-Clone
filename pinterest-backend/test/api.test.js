import test from "node:test";
import assert from "node:assert/strict";
import app from "../src/app.js";
test("validates submitted fields before touching the database", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());
  const post = (path, fields = {}) =>
    fetch("http://127.0.0.1:" + server.address().port + "/api/" + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
  assert.equal((await post("auth/register", { username: "ab" })).status, 400);
  assert.equal(
    (await post("auth/verify-otp", { email: "test@example.com" })).status,
    401,
  );
  assert.equal((await post("pins")).status, 401);
});

import { PassThrough } from "node:stream";
import cloudinary from "../src/config/cloudinary.js";
import Pin from "../src/models/Pin.js";
import { createPin } from "../src/controllers/pinController.js";

test("publishes a validated pin using a stub image provider and model", async (t) => {
  for (const key of [
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
    "CLOUDINARY_CLOUD_NAME",
  ]) {
    const original = process.env[key];
    process.env[key] = "test-only";
    t.after(() => {
      if (original === undefined) delete process.env[key];
      else process.env[key] = original;
    });
  }
  t.mock.method(cloudinary.uploader, "upload_stream", (options, done) => {
    const stream = new PassThrough();
    stream.on("finish", () =>
      done(null, { secure_url: "https://example.com/photo.jpg" }),
    );
    stream.resume();
    return stream;
  });
  t.mock.method(Pin, "create", async (doc) => ({ populate: async () => doc }));
  let status, body;
  const res = {
    status(code) {
      status = code;
      return this;
    },
    json(data) {
      body = data;
    },
  };
  await createPin(
    {
      body: { title: " Summer ", description: "A road trip" },
      file: { buffer: Buffer.from("fixture") },
      user: { _id: "reader" },
    },
    res,
  );
  assert.equal(status, 201);
  assert.deepEqual(body, {
    title: "Summer",
    description: "A road trip",
    user: "reader",
    image: "https://example.com/photo.jpg",
  });
});
