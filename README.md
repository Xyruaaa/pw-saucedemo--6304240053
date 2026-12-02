# Otomasi Pengujian E2E Swag Labs (Playwright + GitHub Actions)

![Playwright Tests](https://github.com/billy67yhg/pw-saucedemo--6304240032-/actions/workflows/playwright.yml/badge.svg)

Proyek praktikum mata kuliah **Pengujian dan Pemeliharaan Perangkat Lunak** (D4 Rekayasa Perangkat Lunak, Politeknik Negeri Bengkalis) untuk mengotomasi pengujian End-to-End (E2E) pada aplikasi web [Swag Labs](https://www.saucedemo.com) menggunakan Playwright dengan pola *Page Object Model* (POM) serta integrasi CI/CD lintas browser di GitHub Actions.

## Struktur Folder

```text
pw-saucedemo/
├── .github/workflows/
│   └── playwright.yml          # Workflow CI/CD matrix (Chromium, Firefox, WebKit)
├── pages/
│   ├── CartPage.js             # Page Object halaman keranjang
│   ├── CheckoutPage.js         # Page Object alur checkout
│   ├── InventoryPage.js        # Page Object katalog & sorting produk
│   └── LoginPage.js            # Page Object halaman autentikasi
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── checkout.spec.js
│   ├── fixtures.js             # Custom fixture & injeksi Page Object
│   ├── login.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
└── package.json