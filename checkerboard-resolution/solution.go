package solution

func CountBlackSquares(width, height, resolution int64) int64 {
	if width == 0 || height == 0 {
		return 0
	}

	fullCols := width / resolution
	fullRows := height / resolution
	partialCol := width % resolution
	partialRow := height % resolution

	var count int64 = 0

	// count black squares from full rows
	evenRows := (fullRows + 1) / 2
	oddRows := fullRows / 2
	count += evenRows * (fullCols / 2) * resolution * resolution
	count += oddRows * ((fullCols + 1) / 2) * resolution * resolution

	// count black squares from partial row (if any)
	if partialRow > 0 {
		j := fullRows
		if j%2 == 0 {
			count += (fullCols / 2) * resolution * partialRow
			if fullCols%2 == 1 {
				count += partialCol * partialRow
			}
		} else {
			count += ((fullCols + 1) / 2) * resolution * partialRow
			if fullCols%2 == 0 {
				count += partialCol * partialRow
			}
		}
	}

	// count black squares from partial column in full rows (if any)
	if partialCol > 0 {
		i := fullCols
		if i%2 == 0 {
			count += (fullRows / 2) * partialCol * resolution
		} else {
			count += ((fullRows + 1) / 2) * partialCol * resolution
		}
	}

	return count
}