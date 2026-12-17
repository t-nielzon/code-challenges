function collapseMagnets(arr) {
  const chamber = [];
  
  for (const particle of arr) {
    chamber.push(particle);
    
    // process chain reactions leftward
    while (chamber.length >= 2) {
      const incoming = chamber[chamber.length - 1];
      const current = chamber[chamber.length - 2];
      
      const incomingPolarity = Math.sign(incoming);
      const currentPolarity = Math.sign(current);
      
      // same polarity - particles repel, no collision
      if (incomingPolarity === currentPolarity) {
        break;
      }
      
      // opposite polarity - collision occurs
      const incomingMass = Math.abs(incoming);
      const currentMass = Math.abs(current);
      
      chamber.pop();
      chamber.pop();
      
      let result;
      
      if (incomingMass === currentMass) {
        // equal masses fuse with incoming particle's polarity
        result = incomingPolarity * (incomingMass + currentMass);
      } else if (incomingMass > currentMass) {
        // incoming is heavier, absorbs current
        result = incomingPolarity * (incomingMass - currentMass);
      } else {
        // current is heavier, absorbs incoming
        result = currentPolarity * (currentMass - incomingMass);
      }
      
      chamber.push(result);
    }
  }
  
  return chamber;
}