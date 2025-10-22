const a = 5;

// map

Array.prototype.map2 = function (fn) {
  const newArr = [];
  for (let i = 0; i < this.length; i++) {
    newArr.push(fn(this[i], i, this));
  }
  return newArr;
};
const arr2 = [1, 2, 3, 4, 5];
const result2 = arr2.map2((e, i) => e * 2);
console.log(result2);

// filter
const myFilter = (e, i, a) => {
  console.log(55);
};

myFilter();
Array.prototype.filter2 = function (fn) {
  const newArr = [];
  for (let i = 0; i < this.length; i++) {
    if (fn(this[i], i, this)) {
      newArr.push(this[i]);
    }
  }
  return newArr;
};

const arr = [1, 2, 3, 4, 5];

const result = arr.filter2((e, i) => e > 4);
console.log(result);
