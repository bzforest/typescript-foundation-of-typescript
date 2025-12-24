function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  } else {
    return "Not a string";
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ = data.toUpperCase is not a function 
// แก้ไข เพิ่มเงื่อนไขเข้าไปถ้า data เป็น String ให้ Return ข้อความเดิมที่เป็นตัวพิมใหญ่ทั้งหมด
// ถ้า data เป็น อย่างอื่น ให้ Return ข้อความ "Not a string"

