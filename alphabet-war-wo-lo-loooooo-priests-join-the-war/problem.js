/*
Alphabet war - Wo lo loooooo priests join the war

There are two groups of letters with power values:
Left side: w(4), p(3), b(2), s(1), t(0 - priest)
Right side: m(4), q(3), d(2), z(1), j(0 - priest)

The priests (t and j) convert adjacent enemy letters to friendly letters with the same power.
t converts: m→w, q→p, d→b, z→s
j converts: w→m, p→q, b→d, s→z

Rules:
- Priests don't convert other priests
- A letter adjacent to both t and j is NOT converted
- Other letters are only victims (no power)

Return who wins based on total power, or "Let's fight again!" if tied.
*/

function alphabetWar(fight) {
  
}