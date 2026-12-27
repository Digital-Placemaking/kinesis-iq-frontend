import assert from "node:assert/strict";
import test from "node:test";

const origin = process.env.SEO_TEST_ORIGIN || "http://127.0.0.1:3147";
const site = "https://www.kinesisiq.ca";
const pages = ["/", "/how-it-works", "/about-us", "/contact"];

async function read(path, type = "text/html") {
  const response = await fetch(new URL(path, origin), {
    redirect: "manual",
    headers: { "User-Agent": "Googlebot" },
  });
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get("content-type")?.includes(type), path);
  return response.text();
}

// Inspect the server response without executing client scripts.
function field(html, selector, attribute = "content") {
  const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => tag.includes(selector));
  assert.equal(tags.length, 1, selector);
  const value = tags[0].match(new RegExp(attribute + '="([^"]+)"'))?.[1];
  assert.ok(value, selector);
  return value;
}

function canonical(html) {
  return new URL(field(html, 'rel="canonical"', "href")).href;
}

test("robots advertises only the public sitemap and all image URLs resolve", async () => {
  const robots = await read("/robots.txt", "text/plain");
  assert.match(robots, /^Allow: \/$/im);
  assert.ok(robots.includes("Sitemap: " + site + "/sitemap.xml"));
  const xml = await read("/sitemap.xml", "xml");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(urls.sort(), pages.map((path) => site + path).sort());
  const images = [...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)];
  assert.equal(images.length, pages.length);
  for (const [, url] of images) {
    const { origin: host, pathname } = new URL(url);
    assert.equal(host, site);
    const image = await fetch(new URL(pathname, origin), {
      method: "HEAD",
      redirect: "manual",
    });
    assert.equal(image.status, 200, url);
    assert.match(image.headers.get("content-type"), /^image\//);
  }
});

test("each public page has a unique title, description and H1 with matching previews", async () => {
  const titles = new Set();
  const descriptions = new Set();
  const headings = new Set();
  for (const path of pages) {
    const html = await read(path);
    assert.equal(canonical(html), site + path);
    assert.equal(new URL(field(html, 'property="og:url"')).href, site + path);
    assert.equal(field(html, 'name="robots"'), "index, follow");
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = field(html, 'name="description"');
    assert.ok(title?.includes("KinesisIQ"), path);
    assert.equal(field(html, 'property="og:title"'), title);
    assert.equal(field(html, 'property="og:description"'), description);
    const image = field(html, 'property="og:image"');
    assert.equal(new URL(image).origin, site);
    assert.equal(field(html, 'name="twitter:image"'), image);
    field(html, 'property="og:image:alt"');
    titles.add(title);
    descriptions.add(description);

    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    assert.equal(levels[0], 1, path);
    assert.equal(levels.filter((level) => level === 1).length, 1, path);
    levels
      .slice(1)
      .forEach((level, i) => assert.ok(level <= levels[i] + 1, path));
    const heading = html
      .match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]
      .replace(/<[^>]+>/g, "")
      .trim();
    assert.ok(heading, path);
    headings.add(heading);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(img, /\salt="/, path);
    }
    assert.ok(html.includes('href="https://app.kinesisiq.ca/"'), path);
  }
  for (const set of [titles, descriptions, headings])
    assert.equal(set.size, pages.length);
});

test("the homepage identifies the publisher and demo requests use the contact canonical", async () => {
  const home = await read("/");
  const schema = JSON.parse(
    home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
  );
  const publisher = schema["@graph"].find(
    (item) => item["@type"] === "Organization",
  );
  assert.equal(publisher.url, site + "/");
  assert.equal(publisher.name, "KinesisIQ Inc.");
  assert.equal(
    canonical(await read("/contact?interest=demo")),
    site + "/contact",
  );
});

test("login and interactive demos are excluded from search", async () => {
  for (const path of [
    "/admin/login",
    "/ward7/login",
    "/demo",
    "/demo/index",
    "/demo/reporting",
    "/demo/business-sentiment",
  ]) {
    const html = await read(path);
    assert.match(field(html, 'name="robots"'), /\bnoindex\b/, path);
    assert.doesNotMatch(html, /<link rel="canonical"/);
  }
});
