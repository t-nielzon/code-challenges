// Brute Force Detector
// Analyzes authentication logs to detect IP addresses with brute force attack patterns.
// An IP is considered suspicious if it has 3 or more consecutive LOGIN_FAIL events
// without a LOGIN_SUCCESS in between. Returns a sorted list of suspicious IPs.
// A LOGIN_SUCCESS resets the failure counter for that IP to zero.
// Each log entry format: "IP STATUS user=username"
// Example:
//   logs := []string{
//       "192.168.1.1 LOGIN_FAIL user=admin",
//       "192.168.1.1 LOGIN_FAIL user=admin",
//       "192.168.1.1 LOGIN_FAIL user=root",
//       "10.0.0.5 LOGIN_FAIL user=test",
//       "10.0.0.5 LOGIN_SUCCESS user=test",
//   }
//   DetectBruteForce(logs) // returns ["192.168.1.1"]
func DetectBruteForce(logs []string) []string {
	// stub
}