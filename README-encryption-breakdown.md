# Encryption Breakdown

Blockchain is inherently not about encryption rather then about hashes and signature. But some components offer as a 'side effect' data encryption possibilities. Here a list encryption components used in this project:



## Local Storage Wallet

For convenience accounts and its private keys are saved in the Local Storage using the "ethers" (npm component) wallet with a user defined login password.

`Wallet.fromEncryptedJsonSync(ae.encWalletJson, walletPassword)`


## Tweed NaCl

The function `nacl.box.open(data, nonce, publicKey, secretKey)` is used in:

- `decryptStandalone`
- `DecryptFun` (`decryptStandalone`) with fallback (???) to `decryptEthCryptoBinaryCurves`
- `decryptEthCryptoBinaryCurves` is based on `@noble/curves/secp256k1`
- 


### Key Encryption

A secondary or shared key for encryption of data is used in 

'Private Message Store'


### Key Generation

For key generation (a public and a private one) nacl is used.

Is nacl save? Here the breakdown:

