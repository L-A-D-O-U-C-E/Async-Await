(() =>{
//  //Asynchronous เป็น code ที่ไม่สนว่าอันไหนจะมาก่อน แต่ถ้าอันไหนโหลดเร็วกว่าก็ได้ไปก่อน   
//  function simulateAsyncAPI(text, timeout){
//     setTimeout(() => console.log(text), timeout);
//  }

//  simulateAsyncAPI('A', 1000);
//  simulateAsyncAPI('B', 500);
//  simulateAsyncAPI('C', 100);

//2.callback ถ้ามีหลายข้อมูลจะ maintain ยาก เพราะต้องเริ่มรัวๆ จะเกิดเป็น callback hell
// ด้านบนเป็นโครงสร้าง ข้างล่างเป็นข้อมูลจริงที่จะใส่ 
// วิธีนี้คือการรอให้อันแรกทำงานเสร็จก่อน อันหลังถึงจะทำได้
// function simulateAsyncAPI(text, timeout, callback){
//    setTimeout(() => {
//        console.log(text)
//        callback();
//    },  timeout);
// }
//    simulateAsyncAPI('A', 1000,() => {
//        simulateAsyncAPI('B', 500,() => {
//              simulateAsyncAPI('C', 100,);
//         });
//     });

  //3.Promise เกิดขึ้นมาเพราะจะช่วยแก้ไขปัญหาของ call back
  //หลักการเดียวกับ call back พออันแรกทำงานเสร็จเรียกcall back แต่อันนี้เรียก resolve
//    function simulateAsyncAPI(text, timeout) { //ตัวที่อยุ่ในวงเล็บเรียกว่า parameter
//        return new Promise((resolve, reject)=> {
//         setTimeout(()=> {
//             if(text==='B') return reject('B got rejected');
//             console.log(text);
//             resolve();
//         }, timeout);
//         });
//    }//ตรงนี้คือการเรียกใช้ฟังก์ชัน โดยไม่ได้ใช้ run
//     simulateAsyncAPI('A',1000)
//        .then(() =>{ //ตรงนี้เป็น function ที่บอกให้รอก่อน หลังจากAsynchronousทำงารเสร็จ แล้วเราเรียกใช้งาน resolve
//         return simulateAsyncAPI('B', 500);
//            })
//         .then(() =>{
//             return simulateAsyncAPI('C', 100);
//         })
//         //function promise มีการจัดเรียงสวยงามกว่า callback+มีfunction catch เพิ่มเพื่อตรวจจับ error
//         //แต่ข้อเสียก็ยังเหมือนcall back เพราะมันต้องเชื่อม .then ไปเรื่อยๆ
//         .catch((error) =>{
//             console.error(error);
//         })

//4.Async/Await
// function simulateAsyncAPI(text, timeout) { 
//        return new Promise((resolve, reject)=> {
//           setTimeout(()=> {
//              if(text==='B') return reject('B got rejected');
//             console.log(text);
//             resolve();
//            }, timeout);
//         });
// }

// async function run() {
//     try{ //ใช้แก้ปัญหาที่ยังไม่ได้แก้ตอนมีข้อความว่า Uncaught 
//    await simulateAsyncAPI('A',1000);
//    await simulateAsyncAPI('B',500);
//    await simulateAsyncAPI('C',100);
//      } catch(error){
//     console.error(error);
//     }

// }

//ถ้าอยากให้ทำงานพร้อมๆกัน ต้องใช้คำสั่งนี้ ถึงแม้จะมีอันใดอันหนึ่งหยุด แต่ถ้าอันไหนโหลดเสร็จก่อนอันนั้นขึ้นก่อน
function simulateAsyncAPI(text, timeout) { 
       return new Promise((resolve, reject)=> {
          setTimeout(()=> {
            console.log(text);
            resolve();
           }, timeout);
        });
}

async function runParallel(){
    try{
        const promiseA = simulateAsyncAPI('A',1000);
        const promiseB = simulateAsyncAPI('B',500);
        const promiseC = simulateAsyncAPI('C',100);

        //Promise.all()จะรอให้ทุก Promise ใน Array ทำงานเสร็จ
    } catch(error){
        console.error(error);
    }
}
runParallel();
})();





// หลักการทำงานของ Asynchronous Programming 
// ที่ใช้ Async/Await การทำงานแบบไม่พร้อมกัน (Asynchronous)
// เมื่อคุณเข้าแอปช้อปปิ้ง แอปฯ จะเริ่มดึงข้อมูลหลายส่วนพร้อมๆ กัน เพื่อให้ผู้ใช้ไม่ต้องรอนาน

// คำอธิบายสินค้า: เนื่องจากเป็นข้อความจึงใช้เวลาโหลดไม่นาน แอปฯ จึงแสดงขึ้นมาได้ทันที

// รูปภาพสินค้า: รูปภาพมีขนาดใหญ่กว่าข้อความมาก จึงใช้เวลาโหลดนานกว่า แอปฯ จะส่งคำสั่งไปโหลดรูปภาพแบบ Asynchronous แล้วเอาไปแสดงผลทีหลัง

// นี่คือประโยชน์ของ Async/Await ที่ทำให้ แอปพลิเคชันไม่ค้าง และผู้ใช้รู้สึกว่าแอปฯ มีการตอบสนองที่ดี