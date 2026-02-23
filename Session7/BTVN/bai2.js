let playerIds = ["P001", "P002", "P003", "P004", "P005"];

let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E"
];

let playerJerseyNumbers = [10, 7, 8, 9, 11];

function printTeamRoster() {
    console.log(`Danh sách đội bóng (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerNames[i]} - Số áo: ${playerJerseyNumbers[i]}`);
    }
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    let index = playerIds.indexOf(playerId);

    if (index === -1) {
        return false;
    }

    playerNames[index] = newName;
    playerJerseyNumbers[index] = newJerseyNumber;
    return true;
}

printTeamRoster();

let maCanTim = prompt(`Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):`).trim();

let tenMoi = prompt(`Nhập tên mới:`).trim();
let soAoMoi = parseInt(prompt(`Nhập số áo mới (1-99):`));

if (soAoMoi < 1 || soAoMoi > 99 || isNaN(soAoMoi)) {
    console.log(`Số áo không hợp lệ!`);
} else {
    let ketQua = updatePlayerNameAndJersey(maCanTim, tenMoi, soAoMoi);

    if (ketQua) {
        console.log(`Cập nhật thành công!`);
        printTeamRoster();
    } else {
        console.log(`Không tìm thấy cầu thủ với mã này!`);
    }
}