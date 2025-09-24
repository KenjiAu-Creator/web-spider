import puppeteer from 'puppeteer';

export async function PageCrawl(url: string): Promise<String[]> {
    const results = [];
    // console.log('opening browser...')
    // Launch the browser and open a new blank page.
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Navigate to the page you wish to crawl.
    // console.log("Navigating to page...");
    await page.goto(`${url}`);

    // Look for any h1 or h2 on the page
    const mainHeaders = await page.$$("h1");
    const subHeaders = await page.$$("h2");
    // console.log("==================")
    // console.log("Found headers:")
    for (const header of mainHeaders) {
        const content = await page.evaluate(el => el.innerText, header);
        // console.log(content);
        results.push(content);
    }

    // console.log("==================")
    // console.log("Found sub headers")
    for (const header of subHeaders) {
        const content = await page.evaluate(el => el.innerText, header);
        // console.log(content);
    }
    // console.log("==================")
    // console.log("closing browser...")
    await browser.close();
    // console.log(results);
    return results;
}
