let maCauThu = [];
let viTriCauThu = [];

let soLuong = parseInt(prompt(`Có bao nhiêu cầu thủ cần nhập?`));

function layTenViTri(luaChon) {
    switch (luaChon) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return null;
    }
}

for (let i = 0; i < soLuong; i++) {
    console.log(`Nhập cầu thủ thứ ${i + 1}`);

    let ma;
    while (true) {
        ma = prompt(`Nhập mã cầu thủ:`).trim();
        if (maCauThu.includes(ma)) {
            alert(`Mã đã tồn tại, nhập lại!`);
        } else {
            break;
        }
    }
    maCauThu.push(ma);

    let chonViTri;
    let tenViTri;

    while (true) {
        chonViTri = parseInt(prompt(`Chọn vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)`));
        tenViTri = layTenViTri(chonViTri);

        if (tenViTri === null) {
            alert(`Vui lòng chọn từ 1 đến 4`);
        } else {
            break;
        }
    }
    viTriCauThu.push(tenViTri);
}

function inDanhSach() {
    console.log(`Đội bóng hiện tại (${maCauThu.length} cầu thủ):`);
    for (let i = 0; i < maCauThu.length; i++) {
        console.log(`${i + 1}. ${maCauThu[i]} - ${viTriCauThu[i]}`);
    }
}

function timTheoViTri(viTri) {
    let danhSachIndex = [];
    for (let i = 0; i < viTriCauThu.length; i++) {
        if (viTriCauThu[i] === viTri) {
            danhSachIndex.push(i);
        }
    }
    return danhSachIndex;
}

let tim = parseInt(prompt(`Nhập vị trí muốn đếm (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)`));
let viTriCanTim = layTenViTri(tim);

inDanhSach();

let ketQua = timTheoViTri(viTriCanTim);

console.log(`Số cầu thủ ở vị trí ${viTriCanTim}: ${ketQua.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${viTriCanTim}: ${ketQua.join(", ")}`);