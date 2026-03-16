let randomSon = Math.floor(Math.random() * 10) + 1;
let urinish = 0;
let topildi = false;

while (!topildi) {
    let taxmin = prompt("1 dan 10 gacha son toping:");
    urinish++;

    if (taxmin == randomSon) {
        alert("To'g'ri topdingiz! Urinishlar soni: " + urinish);
        topildi = true;
    } else {
        alert("Noto'g'ri, yana urinib ko'ring!");
    }
}

console.log("O'yin tugadi");