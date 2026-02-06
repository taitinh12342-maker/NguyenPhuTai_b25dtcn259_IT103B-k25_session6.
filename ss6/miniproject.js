let attempts = 0;
let isAuthenticated = false;

const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

while (attempts < 3) {
  let user = prompt("Tên đăng nhập:");
  let pass = prompt("Mật khẩu:");

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    alert("Đăng nhập thành công!");
    isAuthenticated = true;
    break;
  } else {
    attempts++;

    if (user !== ADMIN_USER) {
      alert(`Sai tài khoản! Còn ${3 - attempts} lần thử.`);
    } else {
      alert(`Sai mật khẩu! Còn ${3 - attempts} lần thử.`);
    }
  }
}

if (!isAuthenticated) {
  alert("Tài khoản đã bị khóa!");
} else {

  let libraries = ["Toán", "Văn", "Anh"];
  let choice;

  // --- C. MENU ---
  do {
    let menu = `--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Chọn (1-7):`;

    choice = Number(prompt(menu));

    switch (choice) {

      case 1:
        let input = prompt("Nhập danh sách sách (cách nhau bằng dấu phẩy):");

        if (input) {
          let newBooks = input.split(",");
          let countAdded = 0;

          for (let i = 0; i < newBooks.length; i++) {
            let bookName = newBooks[i].trim();

            if (bookName !== "") {
              libraries.push(bookName);
              countAdded++;
            }
          }

          alert(`Đã thêm ${countAdded} cuốn sách.`);
        }
        break;

      case 2:
        console.clear();
        console.log("--- DANH SÁCH SÁCH ---");

        if (libraries.length === 0) {
          console.log("Thư viện trống.");
        } else {
          let stt = 1;

          for (let book of libraries) {
            console.log(`${stt}. ${book}`);
            stt++;
          }
        }

        alert("Đã in ra console (F12).");
        break;

      case 3:
        let searchName = prompt("Nhập tên sách cần tìm:");

        if (libraries.includes(searchName)) {
          let index = libraries.indexOf(searchName);

          alert(`Tìm thấy "${searchName}" tại vị trí ${index}`);
        } else {
          alert("Không tìm thấy sách.");
        }
        break;

      case 4:
        let oldName = prompt("Nhập tên sách cần sửa:");
        let foundIndex = libraries.indexOf(oldName);

        if (foundIndex !== -1) {
          let newName = prompt("Nhập tên mới:");

          if (newName) {
            libraries[foundIndex] = newName;
            alert("Cập nhật thành công!");
          }
        } else {
          alert("Sách không tồn tại.");
        }
        break;

      case 5:
        libraries.reverse();

        console.clear();
        console.log("--- SAU KHI ĐẢO NGƯỢC ---");

        for (let index in libraries) {
          console.log(`[${index}] ${libraries[index]}`);
        }

        alert("Đã đảo kệ sách.");
        break;

      case 6:
        let externalLibrary = ["Sách Kỹ Năng", "Truyện Tranh"];

        libraries = libraries.concat(externalLibrary);

        alert("Đã gộp kho sách.");
        break;

      case 7:
        alert("Thoát chương trình!");
        break;

      default:
        alert("Chọn sai rồi!");
        break;
    }

  } while (choice !== 7);
}
