import { WebCrawl } from "../webcrawler";

test('Checks web-scraping.dev', async () => {
    try {
        const visited = await WebCrawl('https:web-scraping.dev', false, true);

        expect(visited).toStrictEqual([
            "https:web-scraping.dev",
            "https://web-scraping.dev/",
            "https://web-scraping.dev/docs",
            "https://web-scraping.dev/api/graphql",
            "https://web-scraping.dev/products",
            "https://web-scraping.dev/reviews",
            "https://web-scraping.dev/testimonials",
            "https://web-scraping.dev/login",
            "https://web-scraping.dev/cart",
            "https://web-scraping.dev/credentials",
            "https://web-scraping.dev/blocked?persist",
            "https://web-scraping.dev/assets/pdf/tos.pdf",
            "https://web-scraping.dev/review-policy",
            "https://web-scraping.dev/products?category=apparel",
            "https://web-scraping.dev/products?category=consumables",
            "https://web-scraping.dev/products?category=household",
            "https://web-scraping.dev/product/1",
            "https://web-scraping.dev/product/2",
            "https://web-scraping.dev/product/3",
            "https://web-scraping.dev/product/4",
            "https://web-scraping.dev/product/5",
            "https://web-scraping.dev/products?page=1",
            "https://web-scraping.dev/products?page=2",
            "https://web-scraping.dev/products?page=3",
            "https://web-scraping.dev/products?page=4",
            "https://web-scraping.dev/products?page=5",
            "https://web-scraping.dev/login?cookies=",
            "https://web-scraping.dev/blocked",
            "https://web-scraping.dev/blocked?persist=",
            "https://web-scraping.dev/sitemap.xml",
            "https://web-scraping.dev/robots.txt"
        ]);
    } catch (error) {
        expect(error).toMatch('error');
    }
}, 60 * 1000 * 10)

test('Checks kenjiau.me', async () => {
    try {
        const visited = await WebCrawl('https:kenjiau.me', false, true);

        expect(visited).toStrictEqual(["https:kenjiau.me"]);
    } catch (error) {
        expect(error).toMatch('error');
    }
}, 60 * 1000 * 10)
