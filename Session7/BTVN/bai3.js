let players = [];

function layTenViTri(luaChon) {
    switch (luaChon) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return null;
    }
}

function pushPlayer(ma, ten, viTri) {
    let thongTin = `${ma}-${ten}-${viTri}`;
    players.push(thongTin);
}

function printTeamRoster() {
    console.log(`Danh sách đội bóng (${players.length} cầu thủ):`);

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");

        let ma = parts[0];
        let ten = parts[1];
        let viTri = parts[2];

        console.log(`${i + 1}. Mã: ${ma} | Tên: ${ten} | Vị trí: ${viTri}`);
    }
}

let soLuong = parseInt(prompt(`Có bao nhiêu cầu thủ cần nhập vào đội bóng?`));

for (let i = 0; i < soLuong; i++) {
    console.log(`Nhập cầu thủ thứ ${i + 1}`);

    let ma;
    while (true) {
        ma = prompt(`Nhập mã cầu thủ:`).trim();

        let tonTai = false;
        for (let j = 0; j < players.length; j++) {
            if (players[j].split("-")[0] === ma) {
                tonTai = true;
                break;
            }
        }

        if (tonTai) {
            alert(`Mã đã tồn tại, nhập lại!`);
        } else {
            break;
        }
    }

    let ten;
    while (true) {
        ten = prompt(`Nhập tên cầu thủ:`).trim();
        if (ten === "") {
            alert(`Tên không được để trống!`);
        } else {
            break;
        }
    }

    let chon;
    let viTri;
    while (true) {
        chon = parseInt(prompt(`Chọn vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)`));
        viTri = layTenViTri(chon);

        if (viTri === null) {
            alert(`Vui lòng chọn từ 1 đến 4`);
        } else {
            break;
        }
    }

    pushPlayer(ma, ten, viTri);
}

printTeamRoster();