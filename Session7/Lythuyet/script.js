// cú pháp đơn giản nhất của tạo hàm
function handleSum(a = 2, b = 5){//tham số parameter
    console.log(arguments);
    let sum = a+b;
    return [];
}
//hàm không trả về giá trị
function displayMenu() {
    console.log("List đồ ăn");
}
//go global : biến toàn cục(ảnh hưởng tới toàn bộ bài code)
let a, b;
// dùng hàm // đối số agurment 10,5  
let sum_v1 = handleSum(10 , 5);//đặt tên sum dưới này cũng ko ảnh hưởng nên đặt tên khác cũng đc = 15 
let sum_v2 = handleSum();//(undefind , undefind) lấy 2 + 5 = 7;//default parameter
console.log(sum_v1);
displayMenu();
console.log(displayMenu());//khi làm không có retturn  mà in ra thì sẽ trả giá trị underfine
//arrow function
const handleSumV2 = (a, b) => {
    console.log("abcxyz");
    return a + b;//vẫn dùng return đc 
};
handleSumV2()


 