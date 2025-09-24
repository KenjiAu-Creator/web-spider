import { WebCrawl } from "./webcrawler";

// Default url to scrape
const url = "https:web-scraping.dev";
// The arguments when passed along when invoked
const args = process.argv.slice(2);

// Invoke the web crawler
WebCrawl(args[0] || url, args[1] == "true" ? true : false, args[2] == "true" ? true : false);