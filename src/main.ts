import { PlaywrightCrawler } from 'crawlee';
import fs from 'fs';

const BASE = 'https://www.avito.ma/fr/maroc/v%C3%A9hicules';

const startUrls = Array.from({ length: 22 }, (_, i) => ({
    url: `${BASE}?page=${i + 1}`,
}));

const allData: any[] = [];

const crawler = new PlaywrightCrawler({
    maxConcurrency: 1,
    requestHandlerTimeoutSecs: 60,

    launchContext: {
        launchOptions: {
            headless: true,
        },
    },

    async requestHandler({ page, request, log }) {
        log.info(`Scraping: ${request.url}`);

        await page.goto(request.url, {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        });

        await page.waitForTimeout(5000);

        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        });

        await page.waitForTimeout(2000);

        const results = await page.evaluate(() => {
            const cards = document.querySelectorAll('a');
            const data: any[] = [];

            cards.forEach((a) => {
                const href = (a as HTMLAnchorElement).href;
                const img = (a.querySelector('img') as HTMLImageElement)?.src;
                const text = a.textContent?.replace(/\s+/g, ' ').trim();

                // 🎯 PRICE FIX (class ckugTG)
                const priceEl = a.querySelector('.sc-b57yxx-0.ckugTG');
                const price =
                    priceEl?.textContent?.trim() ||
                    text?.match(/\d[\d\s]*\s?(DH|MAD)/)?.[0] ||
                    null;

                if (
                    href &&
                    img &&
                    text &&
                    text.length > 20 &&
                    href.includes('/fr/')
                ) {
                    data.push({
                        title: text.slice(0, 120),
                        price: price ? price.replace(/\s+/g, ' ') : null,
                        image: img,
                        link: href,
                        scrapedAt: new Date().toISOString(),
                    });
                }
            });

            return data;
        });

        log.info(`Items scraped: ${results.length}`);

        allData.push(...results);
    },
});

await crawler.run(startUrls);

// 💾 SAVE JSON FILE
fs.writeFileSync(
    'avito-data.json',
    JSON.stringify(allData, null, 2),
    'utf-8'
);

console.log('✅ Done! File created: avito-data.json');