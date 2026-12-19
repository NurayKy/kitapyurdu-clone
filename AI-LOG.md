# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu dosyada proje geliştirme sürecinde kullanılan yapay zeka araçları, önemli istemler (prompt), üretilen çıktıların kısa değerlendirmesi ve yapılan manuel düzeltmeler/kontroller kaydedilir. (Dönem projesi gereksinimi: en az 10 anlamlı kayıt.)

| # | Tarih | Araç | İstem / Konu | Üretilen Çıktı ve Değerlendirme | Doğrulama / Düzeltme |
|---|---|---|---|---|---|
| 1 | 2026-12-19 | Antigravity (Gemini) | Gereksinim PDF'ine göre Kitapyurdu klonu için adım adım yol haritası çıkarma | Sayfa envanteri, SSR/SSG/CSR dağılımı, Atomic Design planı, Express API uçları ve Firebase koleksiyonları netleştirildi. | PDF'teki asgari sayısal alt sınırlar (15 sayfa, 4 layout, 15 atom, 12 molecule, 8 organism, 12 endpoint, 4 koleksiyon) ile tek tek eşleştirildi. |
| 2 | 2026-12-19 | Antigravity (Gemini) | Proje iskeleti, `nuxt.config.ts`, `routeRules`, `types/` ve Express API başlangıç kurulumu | Nuxt 3 + TypeScript strict + Pinia + Atomic Design klasör yapısı, tasarım token'ları ve 12+ merkezi TypeScript tipi oluşturuldu. | `AGENTS.md`, `.env.example` ve `.gitignore` eklendi; açık `any` kullanılmadığı kontrol edildi. |
| 3 | 2026-12-19 | Antigravity (Gemini) | Yerel JSON katalog verileri, SVG kapaklar ve 18 uçlu Express REST API geliştirme | `seed.mjs` ile 108 örnek kitap, 12 kategori, 10 yayınevi, 16 yazar, 4 kampanya, 4 banner ve telifsiz SVG kapak görselleri üretildi; `server-api/index.ts` içine filtreleme, sıralama, sayfalama ve arama önerisi destekli 18 GET ucu eklendi. | Veri sayıları Node script'i ile doğrulandı; gerçek Kitapyurdu API/görsel/logo kullanılmadı. |
