// Options of the local test chain (ganache 7) used by `npm test`.
// Accounts, chain id, network id and block gas limit are the ones the previous
// ganache-cli 6.12.2 command line passed. Hardfork, gas price, account balance and
// VM errors on RPC responses are set to the ganache-cli 6 defaults, because
// ganache 7 changed them (shanghai, 2 gwei, 1000 ETH, errors only in receipts).
// Requests are handled one at a time, as ganache-cli 6 did: with ganache 7's default
// parallel handling, an eth_estimateGas sent while a parallel transaction is being
// mined can stay unanswered (seen in the DomainHierarchy tests of
// credential-governance, which send transactions inside Promise.all).
module.exports = {
  wallet: {
    mnemonic: 'candy maple cake sugar pudding cream honey rich smooth crumble sweet treat',
    totalAccounts: 20,
    defaultBalance: 100,
  },
  chain: {
    chainId: 73799,
    networkId: 9,
    hardfork: 'muirGlacier',
    vmErrorsOnRPCResponse: true,
    asyncRequestProcessing: false,
  },
  miner: {
    blockGasLimit: 10000000,
    defaultGasPrice: 20000000000,
  },
  logging: {
    quiet: true,
  },
};
