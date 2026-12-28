// package main

// The regular paperfolding sequence, also known as the dragon curve sequence,
// is an infinite automatic sequence of 0s and 1s defined as the limit of
// inserting an alternating sequence of 1s and 0s around and between the
// terms of the previous sequence.
//
// Define a generator PaperFold that sequentially generates the values of
// this sequence.

func PaperFold() <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		for val := range generatePaperFold() {
			ch <- val
		}
	}()
	return ch
}

func generatePaperFold() <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		// Build the sequence iteratively
		seq := []int{1}
		
		// Build levels until we have enough elements
		for len(seq) < 1000000 {
			new_seq := make([]int, 0, len(seq)*2+1)
			new_seq = append(new_seq, seq...)
			new_seq = append(new_seq, 1)
			for j := len(seq) - 1; j >= 0; j-- {
				new_seq = append(new_seq, 1-seq[j])
			}
			seq = new_seq
		}
		
		// Send all values through channel
		for _, val := range seq {
			ch <- val
		}
	}()
	return ch
}