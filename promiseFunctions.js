const p1 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Promise 1");
  }, 2000)
);

const p2 = new Promise((resolve, reject) =>
  setTimeout(() => {
    resolve("Promise 2");
  }, 1000)
);

function overall(arr) {
  let results = [];
  let count = 0;
  return new Promise((resolve, reject) => {
    for (let i = 0; i < arr.length; i++) {
      arr[i]
        .then((value) => {
          results[i] = value;
          count++;
          if (count === arr.length) {
            resolve(results);
          }
        })
        .catch(reject);
    }
  });
}

overall([p1, p2])
  .then((value) => console.log(value))
  .catch((err) => console.log(err));
