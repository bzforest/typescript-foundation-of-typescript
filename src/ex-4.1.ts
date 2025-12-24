type User = {
  id: string;
  name: string;
  age: number;
};

function isAdult(user: User): boolean {
  return user.age >= 18;
}

const result = isAdult({ id: "u01", name: "John" , age: 16});
console.log(result); // ควรได้ false

// Error ที่เจอคือ    ผมก็ไม่แน่ใจว่าใช่วิธีทางแก้ที่ถูก หรือปัญหาถูกมั้ย แต่สิ่งที่เจอคือ error จุดแรกคือการที่ tyoe User age เป็น optional พอลบเครื่องหมาย ? ออกไป จึงแก้จุดนี้ได้
//                 แต่จะทำให้เกิด error จุดที่สอง เพราะใน argument ไม่มี age เลยใส่ age เข้าไป โดยที่ถ้าผลจะต้องแสดง false เลยกำหนดค่าให้ได้ < 18 
