import crypto from "crypto";

// SHA-256 hex digest. Used so raw IP addresses are never stored, only hashes.
export function hashKey(value) {
    return crypto.createHash("sha256").update(String(value)).digest("hex");
}