import { PageCrawl } from "../pagecrawler";

test('Checks kenjiau.me', async () => {
    try {
        const siteHeaders = await PageCrawl('https:kenjiau.me');

        expect(siteHeaders).toStrictEqual(['Kenji Au']);
    } catch (error) {
        expect(error).toMatch('error');
    }
})
