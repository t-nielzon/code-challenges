function garageDoor(events) {
  let position = 0;
  let state = 'stopped'; // 'stopped', 'opening', 'closing', 'paused-opening', 'paused-closing'
  let result = '';

  for (let i = 0; i < events.length; i++) {
    const event = events[i];

    // Handle events
    if (event === 'P') {
      if (state === 'stopped') {
        if (position === 0) {
          state = 'opening';
        } else if (position === 5) {
          state = 'closing';
        }
      } else if (state === 'opening') {
        state = 'paused-opening';
      } else if (state === 'closing') {
        state = 'paused-closing';
      } else if (state === 'paused-opening') {
        state = 'opening';
      } else if (state === 'paused-closing') {
        state = 'closing';
      }
    } else if (event === 'O') {
      if (state === 'opening') {
        state = 'closing';
      } else if (state === 'closing') {
        state = 'opening';
      } else if (state === 'paused-opening') {
        state = 'paused-closing';
      } else if (state === 'paused-closing') {
        state = 'paused-opening';
      }
    }

    // Move door
    if (state === 'opening') {
      position++;
      if (position >= 5) {
        position = 5;
        state = 'stopped';
      }
    } else if (state === 'closing') {
      position--;
      if (position <= 0) {
        position = 0;
        state = 'stopped';
      }
    }

    result += position;
  }

  return result;
}