// // class Promise{
// //     constructor(msg){
// //   this.msg= msg
// //     }

// //       then(callback) {
// //         if (this.msg) {
// //             callback("hellooo");
// //         }
// //         return this;
// //     }

    

// //     catch(callback) {
// //         if (!this.msg) {
// //        callback("Something went wrong");
// //         }
// //         return this;
// //     }
// // }
// // const p = new Promise("ggg")
// // p.then((data)=>{
// //     console.log(data)
// // }).then((data)=>{
// //     console.log(data)
// // })
// // p.catch((err)=>{
// //     console.log(err)
// // 








// // setTimeoutPromisified(3000).then((data)=>console.log(data)).catch((err)=>{
// //     console.log(err)
// // })

//  function  fetchPromisified(url){
//     const p =  new Promise( async (resolve, reject)=>{
//       const data = await fetch(url)
//          if(!data){
//         reject("data not found")
//       }else{
//         console.log("====>>>",data)
//         resolve(data.json())
//       }
//         })

     

//         return p
        
  

// }

  
// const fs = require("fs");
// function fsReadFilePromisified(filename, encoding){
//   const p = new Promise((resolve, reject )=>{
//   fs.readFile(filename, encoding, (err, data)=>{
//     if(err){
//       reject(err)
//     }else{
//       resolve(data)
//     }
//   })
 

// })
// return p
// }

// fsReadFilePromise("a1.txt", "utf-8").then((data)=>{
//   console.log(data)
// }).catch((err)=>{
//   console.log("Error while reading the file")
// })


// function setTimeoutPromisified(ms){
//   const p = new Promise((resolve, reject )=>{
//     if(ms<0){
//       reject("ms is in negative")
//     }
//     else{
//   setTimeout(()=>{
//     resolve()
//   }, ms)
// }

// })
// return p
// }
// setTimeoutPromise(1000).then((data)=>{
//   console.log("1 second has passed")
// }).catch((err=>{
//   console.log(err)
// }))


// function fetchPromisified(url) {
//   const p = new Promise((resolve, reject) => {
//     fetch(url)
//       .then((response) => {
//         resolve(response);
//       })
//       .catch((error) => {
//         reject(error);
//       });
//   });

//   return p;
// }

// fetchPromisified("https://jsonplaceholder.typicode.com/todos/1")
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });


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