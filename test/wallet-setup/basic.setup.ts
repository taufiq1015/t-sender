import { defineWalletSetup } from '@synthetixio/synpress';
import { MetaMask } from '@synthetixio/synpress/playwright'; // Use Playwright-specific import

// WARNING: Do NOT commit real seed phrases. Use environment variables for secrets.
const SEED_PHRASE = 'test test test test test test test test test test test junk'; // Example phrase (e.g., from Anvil/Hardhat)
const walletPassword = 'Tester@1234';

export default defineWalletSetup(walletPassword, async (context: any, walletPage: any) => {
    const metamask = new MetaMask(context, walletPage, walletPassword);

    // Import the wallet using the defined seed phrase
    await metamask.importWallet(SEED_PHRASE);

    // You can add more setup here, like adding networks or importing tokens
    // await metamask.addNetwork({ name: 'Anvil', rpcUrl: 'http://127.0.0.1:8545', chainId: 31337, symbol: 'ETH' });
});