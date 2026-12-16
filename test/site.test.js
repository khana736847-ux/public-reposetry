const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("homepage contains the LaunchPad title and main sections", () => {
  const html = read("index.html");
  assert.match(html, /<title>cyber code acadmeny \| DevOps Practice Website<\/title>/);
  assert.match(html, /id="features"/);
  assert.match(html, /id="workflow"/);
  assert.match(html, /id="contact"/);
});

test("homepage loads the stylesheet and JavaScript", () => {
  const html = read("index.html");
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="app\.js"/);
  assert.ok(read("styles.css").includes("@media"));
});

test("demo form has a client-side submit handler", () => {
  const js = read("app.js");
  assert.match(js, /addEventListener\("submit"/);
  assert.match(js, /This demo form is working locally/);
});

test("package metadata defines the test command", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.test, "node --test");
});
