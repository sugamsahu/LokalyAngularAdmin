import * as CryptoJS from 'crypto-js';
import { CryptoService } from './crypto.service';

describe('CryptoService (crypto-js 4)', () => {
  const service = new CryptoService();

  afterEach(() => {
    document.cookie = 'test_order_id=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  });

  it('encrypts an id into a cookie and reads it back', () => {
    service.encryptIdValue('1234', 'test_order_id', 'test-key');
    expect(service.decryptIdValue('test_order_id', 'test-key')).toBe('1234');
  });

  it('still reads values written before the upgrade (OpenSSL AES-256, MD5 key derivation)', () => {
    // Made with: printf '1234' | openssl enc -aes-256-cbc -md md5 -salt -pass pass:test-key -base64
    // which is the format crypto-js 3 wrote, so cookies saved by the old panel keep working.
    const old = 'U2FsdGVkX18fNG2zABY4i8tCGb7QjAAymmNWHh/5jLU=';
    expect(CryptoJS.AES.decrypt(old, 'test-key').toString(CryptoJS.enc.Utf8)).toBe('1234');
  });
});
