import fs from 'fs';

async function fetchShopPage(url, file) {
    const res = await fetch(url);
    const html = await res.text();
    fs.writeFileSync(file, html);
    console.log(`Saved ${file}`);
}

async function run() {
    await fetchShopPage('https://stmamanigltd.com/shop/', 'shop1.html');
    await fetchShopPage('https://stmamanigltd.com/shop/page/2/', 'shop2.html');
}
run();
