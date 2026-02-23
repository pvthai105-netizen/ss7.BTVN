let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function printTeamRoster() {
    console.log(`Danh sách đội bóng (${players.length} cầu thủ):`);

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let ma = parts[0];
        let ten = parts[1];
        let viTri = parts[2];

        console.log(`${i + 1}. ${ma} | ${ten} | ${viTri}`);
    }
}

function countPlayerByPosition(players) {
    let demViTri = {};

    for (let i = 0; i < players.length; i++) {
        let viTri = players[i].split("-")[2];

        if (demViTri[viTri]) {
            demViTri[viTri]++;
        } else {
            demViTri[viTri] = 1;
        }
    }

    return demViTri;
}

function hasGoalkeeper() {
    for (let i = 0; i < players.length; i++) {
        let viTri = players[i].split("-")[2];
        if (viTri === "Thủ môn") {
            return true;
        }
    }
    return false;
}

printTeamRoster();

let thongKe = countPlayerByPosition(players);
console.log(`Thống kê theo vị trí:`);
console.log(thongKe);

let coThuMon = hasGoalkeeper();
console.log(`Đội có thủ môn không? ${coThuMon}`);