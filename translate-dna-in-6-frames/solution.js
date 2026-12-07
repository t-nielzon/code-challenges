// solution.js
const codons = {
  'TTT': 'F', 'TTC': 'F', 'TTA': 'L', 'TTG': 'L',
  'TCT': 'S', 'TCC': 'S', 'TCA': 'S', 'TCG': 'S',
  'TAT': 'Y', 'TAC': 'Y', 'TAA': '*', 'TAG': '*',
  'TGT': 'C', 'TGC': 'C', 'TGA': '*', 'TGG': 'W',
  'CTT': 'L', 'CTC': 'L', 'CTA': 'L', 'CTG': 'L',
  'CCT': 'P', 'CCC': 'P', 'CCA': 'P', 'CCG': 'P',
  'CAT': 'H', 'CAC': 'H', 'CAA': 'Q', 'CAG': 'Q',
  'CGT': 'R', 'CGC': 'R', 'CGA': 'R', 'CGG': 'R',
  'ATT': 'I', 'ATC': 'I', 'ATA': 'I', 'ATG': 'M',
  'ACT': 'T', 'ACC': 'T', 'ACA': 'T', 'ACG': 'T',
  'AAT': 'N', 'AAC': 'N', 'AAA': 'K', 'AAG': 'K',
  'AGT': 'S', 'AGC': 'S', 'AGA': 'R', 'AGG': 'R',
  'GTT': 'V', 'GTC': 'V', 'GTA': 'V', 'GTG': 'V',
  'GCT': 'A', 'GCC': 'A', 'GCA': 'A', 'GCG': 'A',
  'GAT': 'D', 'GAC': 'D', 'GAA': 'E', 'GAG': 'E',
  'GGT': 'G', 'GGC': 'G', 'GGA': 'G', 'GGG': 'G'
};

function translateDNA(sequence, frames = [1, 2, 3, -1, -2, -3]) {
  const complement = { 'A': 'T', 'T': 'A', 'G': 'C', 'C': 'G' };
  
  const getReverseComplement = (seq) => {
    return seq.split('').reverse().map(base => complement[base]).join('');
  };
  
  const translateFrame = (seq, offset) => {
    let result = '';
    for (let i = offset; i + 3 <= seq.length; i += 3) {
      result += codons[seq.substring(i, i + 3)] || 'X';
    }
    return result;
  };
  
  const reverseCompl = getReverseComplement(sequence);
  const result = [];
  
  for (let frame of frames) {
    if (frame > 0) {
      result.push(translateFrame(sequence, frame - 1));
    } else {
      result.push(translateFrame(reverseCompl, Math.abs(frame) - 1));
    }
  }
  
  return result;
}