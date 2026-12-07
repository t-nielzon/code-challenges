package kata

import (
	"strconv"
	"strings"
)

func Interpret(instructions []string) map[string]int {
	registers := make(map[string]int)
	pc := 0

	for pc < len(instructions) {
		parts := strings.Fields(instructions[pc])
		cmd := parts[0]

		switch cmd {
		case "mov":
			x := parts[1]
			y := getValue(parts[2], registers)
			registers[x] = y
			pc++
		case "inc":
			x := parts[1]
			registers[x]++
			pc++
		case "dec":
			x := parts[1]
			registers[x]--
			pc++
		case "jnz":
			x := getValue(parts[1], registers)
			y := getValue(parts[2], registers)
			if x != 0 {
				pc += y
			} else {
				pc++
			}
		}
	}

	return registers
}

func getValue(val string, registers map[string]int) int {
	if num, err := strconv.Atoi(val); err == nil {
		return num
	}
	return registers[val]
}