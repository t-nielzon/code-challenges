function askForMissingDetails(list) {
  const properties = ['firstName', 'lastName', 'country', 'continent', 'age', 'language'];
  
  return list
    .filter(dev => properties.some(prop => dev[prop] === null))
    .map(dev => {
      const missingProp = properties.find(prop => dev[prop] === null);
      return {
        ...dev,
        question: `Hi, could you please provide your ${missingProp}.`
      };
    });
}