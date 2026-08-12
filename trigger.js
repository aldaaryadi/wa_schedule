const puppeteer = require('puppeteer');

(async () => {
    // Jalankan headless browser dengan argument pelindung
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Set User-Agent mirip browser asli agar tidak terdeteksi sebagai bot biasa
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

    try {
        console.log('Membuka URL...');
        
        // Buka URL dan tunggu sampai JavaScript challenge selesai dijalankan
        await page.goto('https://aldaarsyila.xo.je/wa/cron_send.php', {
            waitUntil: 'networkidle2',
            timeout: 60000
        });

        // Beri jeda 5 detik untuk memastikan script PHP selesai memproses
        await page.waitForTimeout(5000);

        console.log('Request berhasil dikirim!');
    } catch (error) {
        console.error('Terjadi kesalahan:', error.message);
    } finally {
        await browser.close();
    }
})();
