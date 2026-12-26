// solution.js
Array.prototype.map = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result[i] = callback(this[i], i, this);
  }
  return result;
};

Array.prototype.filter = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

Array.prototype.reduce = function(callback, initialValue) {
  let startIndex = 0;
  let accumulator;
  if (initialValue !== undefined) {
    accumulator = initialValue;
  } else {
    accumulator = this[0];
    startIndex = 1;
  }
  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }
  return accumulator;
};

Array.prototype.find = function(callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return this[i];
    }
  }
  return undefined;
};

Array.prototype.findIndex = function(callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return i;
    }
  }
  return -1;
};

Array.prototype.includes = function(searchElement) {
  for (let i = 0; i < this.length; i++) {
    if (this[i] === searchElement) {
      return true;
    }
  }
  return false;
};

Array.prototype.indexOf = function(searchElement) {
  for (let i = 0; i < this.length; i++) {
    if (this[i] === searchElement) {
      return i;
    }
  }
  return -1;
};

Array.prototype.slice = function(start, end) {
  const result = [];
  start = start || 0;
  end = end || this.length;
  if (start < 0) start = Math.max(0, this.length + start);
  if (end < 0) end = Math.max(0, this.length + end);
  for (let i = start; i < end && i < this.length; i++) {
    result.push(this[i]);
  }
  return result;
};

Array.prototype.concat = function(...arrays) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(this[i]);
  }
  for (let i = 0; i < arrays.length; i++) {
    if (Array.isArray(arrays[i])) {
      for (let j = 0; j < arrays[i].length; j++) {
        result.push(arrays[i][j]);
      }
    } else {
      result.push(arrays[i]);
    }
  }
  return result;
};

Array.prototype.join = function(separator) {
  separator = separator === undefined ? ',' : separator;
  let result = '';
  for (let i = 0; i < this.length; i++) {
    if (i > 0) result += separator;
    result += this[i];
  }
  return result;
};

Array.prototype.some = function(callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return true;
    }
  }
  return false;
};

Array.prototype.every = function(callback) {
  for (let i = 0; i < this.length; i++) {
    if (!callback(this[i], i, this)) {
      return false;
    }
  }
  return true;
};

Array.prototype.forEach = function(callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};

Array.prototype.reverse = function() {
  for (let i = 0; i < Math.floor(this.length / 2); i++) {
    const temp = this[i];
    this[i] = this[this.length - 1 - i];
    this[this.length - 1 - i] = temp;
  }
  return this;
};

Array.prototype.sort = function(compareFunction) {
  for (let i = 0; i < this.length; i++) {
    for (let j = 0; j < this.length - 1 - i; j++) {
      let shouldSwap = false;
      if (compareFunction === undefined) {
        shouldSwap = String(this[j]) > String(this[j + 1]);
      } else {
        shouldSwap = compareFunction(this[j], this[j + 1]) > 0;
      }
      if (shouldSwap) {
        const temp = this[j];
        this[j] = this[j + 1];
        this[j + 1] = temp;
      }
    }
  }
  return this;
};

Array.prototype.push = function(...elements) {
  for (let i = 0; i < elements.length; i++) {
    this[this.length] = elements[i];
  }
  return this.length;
};

Array.prototype.pop = function() {
  if (this.length === 0) return undefined;
  const last = this[this.length - 1];
  this.length--;
  return last;
};

Array.prototype.shift = function() {
  if (this.length === 0) return undefined;
  const first = this[0];
  for (let i = 0; i < this.length - 1; i++) {
    this[i] = this[i + 1];
  }
  this.length--;
  return first;
};

Array.prototype.unshift = function(...elements) {
  for (let i = this.length - 1; i >= 0; i--) {
    this[i + elements.length] = this[i];
  }
  for (let i = 0; i < elements.length; i++) {
    this[i] = elements[i];
  }
  return this.length;
};

Array.prototype.splice = function(start, deleteCount, ...items) {
  start = start < 0 ? Math.max(0, this.length + start) : Math.min(start, this.length);
  deleteCount = deleteCount || 0;
  const deleted = [];
  for (let i = 0; i < deleteCount; i++) {
    deleted.push(this[start + i]);
  }
  const moveCount = this.length - start - deleteCount;
  for (let i = 0; i < moveCount; i++) {
    this[start + items.length + i] = this[start + deleteCount + i];
  }
  for (let i = 0; i < items.length; i++) {
    this[start + i] = items[i];
  }
  this.length = this.length - deleteCount + items.length;
  return deleted;
};

Array.prototype.fill = function(value, start, end) {
  start = start || 0;
  end = end || this.length;
  if (start < 0) start = Math.max(0, this.length + start);
  if (end < 0) end = Math.max(0, this.length + end);
  for (let i = start; i < end && i < this.length; i++) {
    this[i] = value;
  }
  return this;
};