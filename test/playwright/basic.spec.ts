import basicSetup from '../wallet-setup/basic.setup';
import { testWithSynpress } from '@synthetixio/synpress';
import { MetaMask, metaMaskFixtures } from '@synthetixio/synpress/playwright';
import { pages } from 'next/dist/build/templates/app-page';
import { metaMask } from 'wagmi/connectors';

const test = testWithSynpress(metaMaskFixtures(basicSetup));

const { expect } = test;

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("t-sender");
});

test('should show the airdrop form when connected, otherwise not',
  async ({ page, context, metamaskPage, extensionId }) => {
    await page.goto('/');

    await expect(page.getByText('Please connect a wallet!')).toBeVisible();
    await expect(page.getByText('Token Address')).not.toBeVisible();

    await page.getByTestId('rk-connect-button').click();

    await page.getByTestId('rk-wallet-option-io.metamask').waitFor({
      state: 'visible',
      timeout: 30000

    });

    await page.getByTestId('rk-wallet-option-io.metamask').click()

    const metamask = new MetaMask(context, metamaskPage, basicSetup.walletPassword, extensionId);
    await metamask.connectToDapp();

    const customNetwork = {
      name: "Anvil",
      rpcUrl: "http://127.0.0.1:8545",
      chainId: 31337,
      symbol: "ETH"
    };
    await metamask.addNetwork(customNetwork)
    await expect(page.getByText('Token Address')).toBeVisible({ timeout: 10000 }); // Check if a form label is now visible
    await expect(page.getByText('Please connect')).not.toBeVisible();
  })
