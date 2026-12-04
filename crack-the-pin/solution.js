const crypto = require('crypto');

function crackPin(hash) {
  for (let i = 0; i <= 99999; i++) {
    const pin = String(i).padStart(5, '0');
    const pinHash = crypto.createHash('md5').update(pin).digest('hex');
    if (pinHash === hash) {
      return pin;
    }
  }
  return null;
}