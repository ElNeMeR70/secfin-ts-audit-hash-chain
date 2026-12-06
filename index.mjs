import crypto from 'node:crypto';
export function nextChainHash(prevHash, payloadJson) {
  return crypto.createHash('sha256').update(`${prevHash}:${payloadJson}`).digest('hex');
}
