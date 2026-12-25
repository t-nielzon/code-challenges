package main

func HiddenMessage(msg string, pixels [][]int) [][]int {
	// create bitmask from message (bits from MSB to LSB for each character)
	var bitmask []int
	for _, ch := range msg {
		byte_val := byte(ch)
		for i := 7; i >= 0; i-- {
			bitmask = append(bitmask, int((byte_val >> uint(i)) & 1))
		}
	}
	
	// count usable channels (skip every 3rd, which is the B channel)
	max_bits := 0
	for _, pixel := range pixels {
		if len(pixel) == 3 {
			max_bits += 2 // R and G only, skip B
		}
	}
	
	if len(bitmask) > max_bits {
		return nil
	}
	
	// apply bitmask to pixels
	result := make([][]int, len(pixels))
	for i := range pixels {
		result[i] = make([]int, len(pixels[i]))
		copy(result[i], pixels[i])
	}
	
	bit_index := 0
	for pixel_index := 0; pixel_index < len(result) && bit_index < len(bitmask); pixel_index++ {
		for channel_index := 0; channel_index < 3 && bit_index < len(bitmask); channel_index++ {
			// skip the B channel (index 2) of each pixel
			if channel_index == 2 {
				continue
			}
			
			// apply LSB insertion: clear LSB and set it to our bit
			bit := bitmask[bit_index]
			result[pixel_index][channel_index] = (result[pixel_index][channel_index] & 0xFE) | bit
			bit_index++
		}
	}
	
	return result
}