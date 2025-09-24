import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';

export async function WebCrawl(url: string, log: boolean = false, exp: boolean = false): Promise<string[]> {
    const dir = "src/data";
    const results: string[] = [];
    const seenSet = new Set<string>();
    // Launch the browser and open a new blank page.
    const browser = await puppeteer.launch({ headless: true, });
    if (log) {
        console.log("Beginning crawl")
        console.log("==================");
    }
    if (exp) {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    /**Recursive function which will crawl for links on each page */
    async function CrawlHelper(anchor: string, seenSet: Set<string>) {
        // Base case
        if (seenSet.has(anchor) || seenSet.size >= 50) {
            return results;
        }

        seenSet.add(anchor);
        results.push(anchor);

        try {
            const nPage = await browser.newPage();

            await nPage.goto(anchor, { waitUntil: "domcontentloaded" });

            const anchors = await nPage.$$eval("a", anchors => {
                return anchors.map((anchor) => anchor.href);
            });

            const content = await nPage.$$eval("div", divs => {
                return divs.filter((div) => div.innerText.length > 0).map((div) => div.innerText.trim())
            })

            if (log) {
                console.log(`Visiting ${anchor}`)
            }
            if (exp) {
                fs.appendFile(path.join(dir, "crawler.txt"), `\n ${anchor}`, (err) => {
                    if (err) {
                        console.log("Failed to append data to file")
                        throw err;
                    }
                })
                fs.appendFile(path.join(dir, "crawler_content.txt"),
                    `\n ${anchor}`,
                    (err) => {
                        if (err) {
                            console.log("Failed to append data to file")
                            throw err;
                        }
                    })

                for (const c of content) {
                    fs.appendFile(path.join(dir, "crawler_content.txt"),
                        `\n ${c}`,
                        (err) => {
                            if (err) {
                                console.log("Failed to append data to file")
                                throw err;
                            }
                        })
                }

            }


            await nPage.close();

            for (const nAnchor of anchors) {
                if (
                    anchor &&
                    !seenSet.has(nAnchor)
                    && !nAnchor.includes("github")
                    && !nAnchor.includes("#")
                    && !nAnchor.includes('scrapfly')
                ) {
                    await CrawlHelper(nAnchor, seenSet);
                }
            }
        } catch (error) {
            let errorMessage = "Failed to visit site";
            if (error instanceof Error) {
                errorMessage = error.message;
            }
            if (log) {
                console.log(errorMessage);
            }
        }

        return results;
    }

    const fResults = await CrawlHelper(url, seenSet);
    await browser.close();
    if (log) {
        console.log("==================");
        console.log("Finished crawling!");
    }
    return fResults.filter(result => result);
}
