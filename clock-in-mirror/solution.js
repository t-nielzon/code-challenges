function WhatIsTheTime(timeInMirror) {
  const [h, m] = timeInMirror.split(':').map(Number);
  
  // Mirror reverses minutes: minute M appears as 60 - M
  // Exception: 0 minutes stays 0 (symmetric)
  let actualMinute = m === 0 ? 0 : 60 - m;
  
  // For the hour: when minute > 0, borrow from hour
  // Mirror hour h appears as actual hour (12 - h - 1) when adjusting for minute
  // When minute = 0, it's just (12 - h)
  let actualHour = 12 - h - (m === 0 ? 0 : 1);
  
  // Wrap negative hours to 1-12 range
  if (actualHour <= 0) {
    actualHour += 12;
  }
  
  return `${String(actualHour).padStart(2, '0')}:${String(actualMinute).padStart(2, '0')}`;
}