const namesString = "Quý, Nam, Lan, Hùng, Nam";
const students = namesString.split(", ").map(name => name.trim());
console.log("Mảng students:", students);
students.reverse();
console.log("Mảng students sau khi đảo ngược:", students);
if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {    
    console.log("Tên Lan không tồn tại trong mảng");
}
const indexOfNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của tên 'Nam' trong mảng:", indexOfNam);
