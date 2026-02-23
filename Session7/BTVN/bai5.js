let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function getAllPositions() {
    let danhSachViTri = [];

    for (let i = 0; i < players.length; i++) {
        let viTri = players[i].split("-")[2];

        if (!danhSachViTri.includes(viTri)) {
            danhSachViTri.push(viTri);
        }
    }

    return danhSachViTri;
}

function findPlayersWithLongestName() {
    let tenDaiNhat = "";

    for (let i = 0; i < players.length; i++) {
        let ten = players[i].split("-")[1];

        if (ten.length > tenDaiNhat.length) {
            tenDaiNhat = ten;
        }
    }

    return tenDaiNhat;
}

function countPlayersStartingWithLetter(letter) {
    let dem = 0;
    letter = letter.toLowerCase();

    for (let i = 0; i < players.length; i++) {
        let ten = players[i].split("-")[1];
        let chuCaiDau = ten[0].toLowerCase();

        if (chuCaiDau === letter) {
            dem++;
        }
    }

    return dem;
}

let viTri = getAllPositions();
console.log(`Các vị trí trong đội: ${viTri.join(", ")}`);

let tenDaiNhat = findPlayersWithLongestName();
console.log(`Cầu thủ có tên dài nhất: ${tenDaiNhat}`);

let soLuong = countPlayersStartingWithLetter("N");
console.log(`Số cầu thủ có tên bắt đầu bằng chữ N: ${soLuong}`);