// solution.js
function number_of_grains(conditions) {
  if (conditions.length === 0) return 0n;
  
  function extendedGCD(a, b) {
    if (b === 0n) return { gcd: a, x: 1n, y: 0n };
    const { gcd, x: x1, y: y1 } = extendedGCD(b, a % b);
    const x = y1;
    const y = x1 - (a / b) * y1;
    return { gcd, x, y };
  }
  
  let remainder = BigInt(conditions[0][0]);
  let modulus = BigInt(conditions[0][1]);
  
  for (let i = 1; i < conditions.length; i++) {
    const a2 = BigInt(conditions[i][0]);
    const m2 = BigInt(conditions[i][1]);
    
    const { gcd, x } = extendedGCD(modulus, m2);
    
    const diff = a2 - remainder;
    if (diff % gcd !== 0n) {
      return null;
    }
    
    const lcm = (modulus / gcd) * m2;
    const k = (diff / gcd) * x;
    const new_remainder = remainder + k * modulus;
    
    remainder = ((new_remainder % lcm) + lcm) % lcm;
    modulus = lcm;
  }
  
  return remainder;
}