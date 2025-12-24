function processData(data: unknown): string {
  if (typeof data === "string")  {
    return data.toUpperCase();
  }
  return "Not a string"
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// ตัวแดงแจ้งเตือนว่า 1. data เป็น unknown   2. data ไม่ใช่ fuction   3. toUpperCase ไม่สามารถใช้ได้กับ number

// Answer :
// ใส่เงื่อนไข if ให้กับ unknown โดยระบุให้ typeof เช็คว่าเป็น string มั้ย แล้วย้าย return data.toUpperCase(); มาใส่ไว้ใน if และด้านนอกเป็น return "Not a string" ถ้าผลลัพธ์ if ไม่ใช่ string