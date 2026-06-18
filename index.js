
const fs = require("fs");

//promisified of fsReadFile()
function fsReadFilePromisified(filename, encoding){
  const p = new Promise((resolve, reject )=>{
  fs.readFile(filename, encoding, (err, data)=>{
    if(err){
      reject(err)
    }else{
      resolve(data)
    }
  })
 

})
return p
}

fsReadFilePromise("a1.txt", "utf-8").then((data)=>{
  console.log(data)
}).catch((err)=>{
  console.log("Error while reading the file")
})

//promisified of SetTimeout()
function setTimeoutPromisified(ms){
  const p = new Promise((resolve, reject )=>{
    if(ms<0){
      reject("ms is in negative")
    }
    else{
  setTimeout(()=>{
    resolve()
  }, ms)
}

})
return p
}
setTimeoutPromise(1000).then((data)=>{
  console.log("Hello")
}).catch((err=>{
  console.log(err)
}))

// promisified of fetch()
function fetchPromisified(url) {
  const p = new Promise((resolve, reject) => {
    fetch(url)
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        reject(error);
      });
  });

  return p;
}

fetchPromisified("https://jsonplaceholder.typicode.com/todos/1")
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });

//fetch Using Async await
  async function fetchAsyncAwait(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

fetchAsyncAwait("https://jsonplaceholder.typicode.com/todos/1");