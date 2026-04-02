const base64UrlEncode = (obj) => {
  const str = JSON.stringify(obj);
  const utf8 = new TextEncoder().encode(str);
  const b64 = btoa(String.fromCharCode(...utf8));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const sha256 = async (message) => {
  const msgUint8 = new TextEncoder().encode(message);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashStr = String.fromCharCode(...hashArray);
  const b64 = btoa(hashStr);
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export const createJwt = async (payload, secret = 'smart-canteen-secret', expiresInSeconds = 3600) => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const body = {
    ...payload,
    iat: now,
    exp: now + expiresInSeconds,
  };

  const encodedHeader = base64UrlEncode(header);
  const encodedPayload = base64UrlEncode(body);
  const unsignedToken = `${encodedHeader}.${encodedPayload}`;
  const signature = await sha256(unsignedToken + secret);

  return `${unsignedToken}.${signature}`;
};

export const verifyJwt = async (token, secret = 'smart-canteen-secret') => {
  if (!token) {
    return { valid: false, reason: 'No token' };
  }

  const parts = token.split('.');
  if (parts.length !== 3) {
    return { valid: false, reason: 'Invalid token format' };
  }

  const [header, payload, signature] = parts;
  const unsignedToken = `${header}.${payload}`;
  const expectedSignature = await sha256(unsignedToken + secret);

  if (signature !== expectedSignature) {
    return { valid: false, reason: 'Invalid signature' };
  }

  let payloadJson;
  try {
    payloadJson = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch (error) {
    return { valid: false, reason: 'Invalid payload' };
  }

  if (payloadJson.exp && Date.now() / 1000 > payloadJson.exp) {
    return { valid: false, reason: 'Token expired' };
  }

  return { valid: true, payload: payloadJson };
};
