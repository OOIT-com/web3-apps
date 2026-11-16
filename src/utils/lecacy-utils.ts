import * as nacl from 'tweetnacl';

export function decryptStandalone(secretKey: Uint8Array, encData: Uint8Array): Uint8Array | null {
  const publicKey = encData.subarray(0, 32);
  const nonce = encData.subarray(32, 32 + nacl.box.nonceLength);
  const data = encData.subarray(32 + nacl.box.nonceLength);

  // encrypt
  if (!data || !nonce || !publicKey) {
    return null;
  }
  return nacl.box.open(data, nonce, publicKey, secretKey);
}
