// === Caesar Cipher ===
function encryptCaesar() {
    let text = document.getElementById("text").value;
    let key = Number(document.getElementById("key").value);
    let output = "";

    if (!text) {
        alert("Please enter text to encrypt");
        return;
    }

    if (isNaN(key)) {
        alert("Please enter a valid key for Caesar Cipher");
        return;
    }

    for (let i = 0; i < text.length; i++) {
        let c = text.charCodeAt(i);

        if (c >= 65 && c <= 90) { // حرف كبير
            output += String.fromCharCode((c - 65 + key) % 26 + 65);
        } else if (c >= 97 && c <= 122) { // حرف صغير
            output += String.fromCharCode((c - 97 + key) % 26 + 97);
        } else {
            output += text[i];
        }
    }

    document.getElementById("result").value = output;
}

// === Atbash Cipher ===
function encryptAtbash() {
    let text = document.getElementById("text").value;
    let output = "";

    if (!text) {
        alert("Please enter text to encrypt");
        return;
    }

    for (let i = 0; i < text.length; i++) {
        let c = text.charCodeAt(i);

        if (c >= 65 && c <= 90) { // حرف كبير
            output += String.fromCharCode(90 - (c - 65));
        } else if (c >= 97 && c <= 122) { // حرف صغير
            output += String.fromCharCode(122 - (c - 97));
        } else {
            output += text[i];
        }
    }

    document.getElementById("result").value = output;
}

// === Clear All Fields ===
function clearAll() {
    document.getElementById("text").value = "";
    document.getElementById("key").value = "";
    document.getElementById("result").value = "";
}
