let tenCauThu = [];
let soBanThang = [];

function themCauThu(ten, ban) {
    tenCauThu.push(ten);
    soBanThang.push(ban);
    alert(`Đã thêm ${ten} thành công.`);
}

function hienThiDoiHinh() {
    if (tenCauThu.length === 0) {
        alert("Danh sách đội đang trống.");
        return;
    }

    let ketQua = "Danh sách đội bóng:\n";
    for (let i = 0; i < tenCauThu.length; i++) {
        ketQua += `${i + 1}. ${tenCauThu[i]} - ${soBanThang[i]} bàn\n`;
    }
    alert(ketQua);
}

const tongBanThang = function () {
    let tong = 0;
    for (let i = 0; i < soBanThang.length; i++) {
        tong += soBanThang[i];
    }
    return tong;
};

function timBanThangCaoNhat(mangBan) {
    if (mangBan.length === 0) return 0;

    let max = mangBan[0];
    for (let i = 1; i < mangBan.length; i++) {
        if (mangBan[i] > max) {
            max = mangBan[i];
        }
    }
    return max;
}

function vuaPhaLuoi() {
    let max = timBanThangCaoNhat(soBanThang);
    let viTri = soBanThang.indexOf(max);
    return {
        ten: tenCauThu[viTri],
        ban: max
    };
}

function chuongTrinhChinh() {
    let luaChon;

    do {
        luaChon = prompt(`
--- QUẢN LÝ ĐỘI BÓNG ---
1. Nhập cầu thủ mới
2. Xem danh sách đội hình
3. Tổng bàn thắng toàn đội
4. Xem Vua phá lưới
0. Thoát
Mời bạn chọn:
        `);

        switch (luaChon) {
            case "1":
                let ten = prompt("Nhập tên cầu thủ:");
                let ban = parseInt(prompt("Nhập số bàn thắng:"));

                if (!ten || isNaN(ban) || ban < 0) {
                    alert("Dữ liệu không hợp lệ.");
                } else {
                    themCauThu(ten, ban);
                }
                break;

            case "2":
                hienThiDoiHinh();
                break;

            case "3":
                alert(`Tổng số bàn thắng của đội là: ${tongBanThang()} bàn.`);
                break;

            case "4":
                if (tenCauThu.length === 0) {
                    alert("Chưa có dữ liệu.");
                } else {
                    let top = vuaPhaLuoi();
                    alert(`Vua phá lưới: ${top.ten} - ${top.ban} bàn.`);
                }
                break;

            case "0":
                alert("Đã thoát chương trình.");
                break;

            default:
                alert("Lựa chọn không hợp lệ.");
        }

    } while (luaChon !== "0");
}

chuongTrinhChinh();