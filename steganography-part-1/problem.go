/*
Steganography Part 1

Part 1 of a series using Steganography on RGB image pixels.

Steganography is the practice of concealing a message within another medium.

In this case, we'll be taking a message string, and concealing it inside of RGB (Red, Green, Blue) Image Pixels using Least Significant Bit (LSB) Insertion.

Your function will take the string msg and build a Bitmask array that is then applied to the pixels array, returning the modified pixel values.

Notes:
1. You can assume that the pixels inner arrays always have a length of 3 (for Red, Green, Blue).
2. Your code should return nil if there aren't enough pixels to conceal the message.
   - If the message has been fully concealed and there are remaining pixels, the remaining pixels should be left unmodified.
3. Since bytes are 8 bits long and pixels are in groups of 3, the last color of every 3rd array/group of pixels should not be modified.
*/
package main

func HiddenMessage(msg string, pixels [][]int) [][]int {
	return nil
}