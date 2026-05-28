# Avito Vehicles Scraper 🚗🇲🇦

Fast, reliable, and scalable Apify Actor designed to extract real-time vehicle listings from **Avito.ma**, the leading marketplace in Morocco. Perfectly optimized for car dealers, market researchers, and lead generation experts looking for automotive data in Morocco.

---

## ✨ Features

- **Full Vehicle Data Extraction:** Extracts titles, clean pricing, listing links, images, and accurate timestamps.
- **Auto-Cleaning Fields:** Automatically strips out web icons (`ClockOutline Icon`, `HeartOutline Icon`, etc.) to give you clean, ready-to-use data.
- **Smart Pagination:** Supports multi-page scraping with custom start and end pages.
- **Highly Optimized & Cost-Effective:** Built using Crawlee and Playwright, ensuring high speed with minimal resource consumption.

---

## 📊 Extracted Data Structure

The Actor saves all crawled listings into a dataset (JSON, CSV, Excel). Each item contains clean fields like this:

```json
{
  "title": "Audi A3 (Voitures d'occasion)",
  "price": "199,000 DH",
  "monthly_payment": "4,127 DH / mois",
  "link": "[https://www.avito.ma/fr/sbata/voitures_d_occasion/Audi_A3_57752907.htm](https://www.avito.ma/fr/sbata/voitures_d_occasion/Audi_A3_57752907.htm)",
  "image": "[https://content.avito.ma/stores/3e/3e76592a-86b4-47f3-a150-916e3120cdad.jpg](https://content.avito.ma/stores/3e/3e76592a-86b4-47f3-a150-916e3120cdad.jpg)",
  "scrapedAt": "2026-05-26T09:17:26.897Z"
}