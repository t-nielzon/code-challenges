function rgb(r, g, b) {
  const clamp = (val) => Math.max(0, Math.min(255, val));
  const toHex = (val) => clamp(val).toString(16).toUpperCase().padStart(2, '0');
  return toHex(r) + toHex(g) + toHex(b);
}