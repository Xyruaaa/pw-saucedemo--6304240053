import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

test.describe('Eksplorasi bug pada problem_user', () => {
  for (const username of users) {
    test(`[${username}] urutkan harga dari termurah (lohi)`, async ({
      loginPage, inventoryPage,
    }) => {
      // Tandai expected failure pada problem_user karena fitur sorting harga tidak berfungsi
      test.fail(
        username === 'problem_user',
        'Bug diketahui: dropdown sort Price (low to high) tidak mengurutkan harga pada problem_user'
      );

      await loginPage.goto();
      await loginPage.login(username, PASSWORD);

      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test(`[${username}] isi form checkout sampai halaman Overview`, async ({
      loginPage, inventoryPage, cartPage, checkoutPage, page,
    }) => {
      // Tandai expected failure pada problem_user karena input Last Name menimpa First Name
      test.fail(
        username === 'problem_user',
        'Bug diketahui: input Last Name menimpa First Name sehingga muncul error Last Name is required'
      );

      await loginPage.goto();
      await loginPage.login(username, PASSWORD);

      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillInformation({
        firstName: 'Budi',
        lastName: 'Santoso',
        postalCode: '28711',
      });

      await expect(page).toHaveURL(/checkout-step-two\.html/);
      await expect(inventoryPage.title).toHaveText('Checkout: Overview');
    });
  }
});