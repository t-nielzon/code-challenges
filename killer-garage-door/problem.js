/*
# Situation
You have been hired by a company making electric garage doors. Accidents with the present product line have resulted in numerous damaged cars, broken limbs and several killed pets. Your mission is to write a safer version of their controller software.

# Specification
We always start with a closed door. The remote control has exactly one button, with the following behaviour:
- If the door is closed, a push starts opening the door, and vice-versa
- It takes 5 seconds for the door to open or close completely
- While the door is moving, one push pauses movement, another push resumes movement in the same direction

In order to make the door safer, it has been equipped with resistance-based obstacle detection. When the door detects an obstacle, it must immediately reverse the direction of movement.

# Input
A string where each character represents one second:
- '.' No event
- 'P' Button has been pressed
- 'O' Obstacle has been detected (supersedes P)

# Output
A string where each character represents the position of the door after each second (0 fully closed, 5 fully open).

# Example
..P...O..... → 001234321000
*/

function garageDoor(events) {
  
}