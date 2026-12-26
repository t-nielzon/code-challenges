func maxDays(chips []int) int {
	total := chips[0] + chips[1] + chips[2]
	
	// find the maximum pile
	max := chips[0]
	if chips[1] > max {
		max = chips[1]
	}
	if chips[2] > max {
		max = chips[2]
	}
	
	// if one pile dominates, we're limited by pairing it with others
	// otherwise we're limited by total chips available
	limit := total - max
	if total/2 < limit {
		return total / 2
	}
	return limit
}