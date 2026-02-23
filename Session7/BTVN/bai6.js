let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function getShortestPlayerName() {
    let tenNganNhat = null;

    for (let i = 0; i < players.length; i++) {
        let ten = players[i].split("-")[1];

        if (tenNganNhat === null || ten.length < tenNganNhat.length) {
            tenNganNhat = ten;
        }
    }

    return tenNganNhat;
}

function countPlayersWithPositionLengthGreaterThan(length) {
    let dem = 0;

    for (let i = 0; i < players.length; i++) {
        let viTri = players[i].split("-")[2];

        if (viTri.length > length) {
            dem++;
        }
    }

    return dem;
}

let tenNganNhat = getShortestPlayerName();
console.log(`Cầu thủ có tên ngắn nhất: ${tenNganNhat}`);

let soLuong = countPlayersWithPositionLengthGreaterThan(7);
console.log(`Số cầu thủ có tên vị trí dài hơn 7 ký tự: ${soLuong}`);