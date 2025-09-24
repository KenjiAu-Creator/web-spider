## This project was created to explore Web-Spiders
This is a weekend project created to explore web-scraping. \
The spider will crawl a supplied URL's pages content and also propagate for any links found on the page.

## Available Scripts

Ensure that you run `npm install` prior to running any of the scripts to compile the required packages.

In the project directory, you can run:

### `npm run s -[url] -[log] -[export]`

Launches the Web spider on the associated URL. \
By passing in a true log parameter the terminal will log out the visited URLs. \
By passing in a true export parameter a crawler.txt and crawler_content.txt file will be created under the src/data folder.

### `npm run test`

Launches the jest test runner in the interactive watch mode.\

### `tsc`

Will compile the typescript files into js files in a dist folder.