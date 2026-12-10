function findMiddlePoint(p1, p2, p3) {
  const dist = (a, b) => Math.sqrt(
    Math.pow(a[0] - b[0], 2) + 
    Math.pow(a[1] - b[1], 2) + 
    Math.pow(a[2] - b[2], 2)
  );
  
  const d12 = dist(p1, p2);
  const d13 = dist(p1, p3);
  const d23 = dist(p2, p3);
  
  const eps = 1e-9;
  
  if (Math.abs(d12 + d13 - d23) < eps) return 1;
  if (Math.abs(d12 + d23 - d13) < eps) return 2;
  if (Math.abs(d13 + d23 - d12) < eps) return 3;
}