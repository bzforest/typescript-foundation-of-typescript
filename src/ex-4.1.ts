type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return user.age !== undefined && user.age >= 18;
}

const result = isAdult({ id: "u01", name: "John",});
console.log(result); // ควรได้ false

// Error ที่เจอคือ Property 'age' is possibly 'undefined'.
// แก้ไข ใช้เงื่อนไข if ตรวจสอบว่า user.age ไม่เป็น undefined แล้วจึงส่งค่า user.age ไปยังเงื่อนไข