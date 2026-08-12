import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the five-page academic website", async () => {
  const routes = [
    ["/", /Hello! Welcome to my personal website\./],
    ["/research", /Research interests:/],
    ["/teaching", /Courses &amp; institutions/],
    ["/hobbies", /Travel &amp; Photograph/],
    ["/cv", /Sophie-Xuefei-Yu-CV\.pdf#view=FitH/],
  ];

  for (const [pathname, expected] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, expected);
    assert.match(html, /Main page/);
    assert.doesNotMatch(html, /Contact me/);
    assert.match(html, /class="site-name" href="\/">Xuefei \(Sophie\) YU<\/a>/);
    if (pathname === "/research") {
      assert.match(html, /Strategic management, International business, Strategic leadership, Social activism and AI/);
      assert.ok(html.indexOf("Papers invited for revision or under review") < html.indexOf("Publications"));
      assert.ok(html.indexOf("Publications") < html.indexOf("Working papers"));
      assert.match(html, /1st R&amp;R · Strategic Management Journal · ABS 4\*/);
      assert.match(html, /Under review · Organization Science · ABS 4\*/);
      assert.match(html, /Immigrant CEO, geopolitical tensions and entry strategies/);
      assert.match(html, /Foreign-born executives and cross-border strategies/);
      assert.doesNotMatch(html, /Title withheld due to double-blind review/);
      assert.match(html, /research-entry-strategies\.jpg/);
      assert.match(html, /research-cross-border-executives\.jpg/);
      assert.match(html, /Immigrant CEOs and CSR/);
      assert.match(html, /Bank Loans and Black Lives Matter/);
      assert.match(html, /research-leadership\.jpg/);
      assert.match(html, /research-geopolitics\.jpg/);
      assert.match(html, /research-ai\.jpg/);
      assert.match(html, /research-activism\.jpg/);
      assert.match(html, /research-corridor\.jpg/);
      const firstWorkingPaper = html.indexOf("Anti-immigrant Protest and Firms’ Cross-border Strategies");
      const secondWorkingPaper = html.indexOf("Managing Global Integration and Local Responsiveness Through AI");
      const thirdWorkingPaper = html.indexOf("The Narrow Corridor of Corporate Political Action: Navigating Social Activism and Governmental Backlash");
      const fourthWorkingPaper = html.indexOf("When Giants Clash: How the Sino–U.S. Tech War Redirects Competitors’ Innovation Investment Strategies in China");
      const fifthWorkingPaper = html.indexOf("Re-thinking Distance in IB Research");
      const sixthWorkingPaper = html.indexOf("When Board Independence Becomes Effective in Family Business");
      assert.ok(firstWorkingPaper < secondWorkingPaper);
      assert.ok(secondWorkingPaper < thirdWorkingPaper);
      assert.ok(thirdWorkingPaper < fourthWorkingPaper);
      assert.ok(fourthWorkingPaper < fifthWorkingPaper);
      assert.ok(fifthWorkingPaper < sixthWorkingPaper);
      assert.match(html, /with Shuping Li/);
      assert.match(html, /with David Schulzmann &amp; Jakob Lauring/);
      assert.match(html, /with Yi Tang/);
      assert.match(html, /with David H\. Weng/);
      assert.match(html, /with Fabrice Lumineau/);
      assert.match(html, /with Christian Keen &amp; Martin Hannibal/);
      assert.match(html, /research-global\.jpg/);
      assert.match(html, /research-board-governance\.jpg/);
      assert.match(html, /href="https:\/\/journals\.aom\.org\/doi\/10\.5465\/AMPROC\.2023\.11899abstract"[^>]*>Link ↗<\/a>/);
      assert.match(html, /href="\/economic-modelling-social-infrastructure\.pdf"[^>]*>PDF ↗<\/a>/);
      assert.match(html, /The Effect of Industrial Structure on Industrial and Service Employment \(in Chinese\)/);
      assert.match(html, /href="\/review-of-industrial-economics-employment-chinese\.pdf"[^>]*>PDF ↗<\/a>/);
    }
    if (pathname === "/") {
      assert.match(html, /Xuefei \(Sophie\) YU/);
      assert.doesNotMatch(html, /Postdoctoral Fellow, Hong Kong Polytechnic University<\/p>/);
      assert.match(html, /more connected and more divided at the same time/);
      assert.match(html, /professional journey/);
      assert.match(html, /www\.linkedin\.com\/in\/sophiexuefei-yuu/);
      assert.doesNotMatch(html, /Recent updates|Latest news|Explore the website/);
    }
    if (pathname === "/hobbies") {
      assert.match(html, /Curiosity does not stop at the office/);
      assert.match(html, /Finding perspective in new places\./);
      assert.match(html, /hobby-new-york\.jpg/);
      assert.match(html, /hobby-peru-coast\.jpg/);
      assert.match(html, /hobby-peru-highlands\.jpg/);
      assert.match(html, /<figcaption>New York<\/figcaption>/);
      assert.match(html, /<figcaption>Peru<\/figcaption>/);
      assert.match(html, /<figcaption>Highlands<\/figcaption>/);
      assert.doesNotMatch(html, /New York · 2025|Peru · 2024|Peruvian highlands · 2024/);
      assert.match(html, /Travel photographs by Sophie Yu/);
      assert.match(html, /<h2>Tennis<\/h2>/);
      assert.match(html, /Focus, movement, and a change of pace\./);
      assert.match(html, /I enjoy tennis with friends every week for the balance of concentration, movement, and strategy it brings\./);
      assert.match(html, /hobby-tennis\.jpg/);
      assert.match(html, /Guilherme Maggieri/);
      assert.match(html, /href="https:\/\/unsplash\.com\/photos\/OH5g9IgcMWs"/);
    }
    if (pathname === "/teaching") {
      assert.match(html, /Teaching interests:<\/strong> Strategic Management, International Business\/Management, Quantitative Methods, Strategic Leadership etc\./);
      assert.match(html, /<strong>Instructor<\/strong><span>\(teaching evaluation: 4\.7\/5\)<\/span>/);
      assert.match(html, /<strong>Co-instructor<\/strong>/);
      assert.match(html, /<strong>Tutor &amp; Instructor<\/strong>/);
      assert.match(html, /<strong>TA &amp; Tutor<\/strong>/);
    }
    if (pathname === "/cv") {
      assert.match(html, /title="Xuefei Sophie Yu curriculum vitae"/);
      assert.doesNotMatch(html, /Employment, education|Download PDF|Postdoctoral Fellow/);
    }
  }

  const contactResponse = await render("/contact");
  assert.equal(contactResponse.status, 404);
});
