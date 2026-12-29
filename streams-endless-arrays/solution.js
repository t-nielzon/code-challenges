class Stream {
  constructor(value, outputFn, stepFn) {
    this.value = value;
    this.outputFn = outputFn;
    this.stepFn = stepFn;
  }

  head() {
    return this.outputFn(this.value);
  }

  tail() {
    return new Stream(this.stepFn(this.value), this.outputFn, this.stepFn);
  }
}