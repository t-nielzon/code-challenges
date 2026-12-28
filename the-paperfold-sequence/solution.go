// package main

func PaperFold() <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		
		seq := []int{1}
		
		// build levels using the recurrence: S_n+1 = S_n + [1] + reverse(negate(S_n))
		for len(seq) < 1000000 {
			new_seq := make([]int, 0, len(seq)*2+1)
			
			// append current sequence
			new_seq = append(new_seq, seq...)
			
			// append center bit (always 1 for paperfolding)
			new_seq = append(new_seq, 1)
			
			// append reversed, negated sequence
			for j := len(seq) - 1; j >= 0; j-- {
				new_seq = append(new_seq, 1-seq[j])
			}
			
			seq = new_seq
		}
		
		// send all generated values
		for _, val := range seq {
			ch <- val
		}
	}()
	return ch
}