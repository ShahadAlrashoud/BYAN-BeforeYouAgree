import crypto from "crypto";

// Keyed hash (HMAC-SHA256) of an IP address or other identifier. The key, IP_HASH_SECRET, exists only in the
// server environment, so a stored hash cannot be reversed by trying every IP address. Without the key the
// hash would be easy to reverse, so we refuse to run instead of falling back to an unkeyed hash.
export function hashKey(value) {
    const secret = process.env.IP_HASH_SECRET;
    if (!secret) throw new Error("IP_HASH_SECRET is not set");
    return crypto.createHmac("sha256", secret).update(String(value)).digest("hex");
}
