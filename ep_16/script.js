let boolean1, boolean2, operatorLogika, hasil;

document.getElementById("buttonLogika").onclick = function () {

    // Ambil input & ubah ke boolean
    boolean1 = document.getElementById("boolean1").value.toLowerCase();
    boolean2 = document.getElementById("boolean2").value.toLowerCase();
    operatorLogika = document.getElementById("operatorLogika").value;

    if (
        (boolean1 !== "true" && boolean1 !== "false") ||
        (boolean2 !== "true" && boolean2 !== "false")
    ) {
        document.getElementById("hasilOperatorLogika").textContent =
            "Hasil: input harus true atau false";
        return;
    }

    boolean1 = boolean1 === "true";
    boolean2 = boolean2 === "true";

    // Proses operator logika
    if (operatorLogika === "&&") {
        hasil = boolean1 && boolean2;
    } else if (operatorLogika === "||") {
        hasil = boolean1 || boolean2;
    } else {
        document.getElementById("hasilOperatorLogika").textContent =
            "Hasil: pilih operator";
        return;
    }

    console.log(boolean1, operatorLogika, boolean2);
    console.log("hasil =", hasil, typeof hasil);

    document.getElementById("hasilOperatorLogika").textContent =
        "Hasil: " + hasil;
};