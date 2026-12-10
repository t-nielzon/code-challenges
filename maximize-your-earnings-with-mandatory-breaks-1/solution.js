function maximizeEarnings(earnings, k) {
  const n = earnings.length;
  if (n === 0) return 0;
  
  // dp[i][j] = max earnings up to day i with j consecutive work days ending at day i
  // j = 0 means day i is a break day
  const dp = Array.from({ length: n }, () => Array(k + 1).fill(-Infinity));
  
  // base case: day 0
  dp[0][0] = 0; // take a break on day 0
  dp[0][1] = earnings[0]; // work on day 0
  
  for (let i = 1; i < n; i++) {
    // option 1: take a break on day i (can transition from any previous state)
    dp[i][0] = Math.max(...dp[i - 1]);
    
    // option 2: work on day i with 1 consecutive day (start new streak after break)
    dp[i][1] = dp[i - 1][0] + earnings[i];
    
    // option 3: work on day i with j > 1 consecutive days (continue streak)
    for (let j = 2; j <= k; j++) {
      dp[i][j] = dp[i - 1][j - 1] + earnings[i];
    }
  }
  
  return Math.max(...dp[n - 1]);
}