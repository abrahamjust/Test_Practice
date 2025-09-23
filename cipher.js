export { cipher };

function cipher(text, shift) {
    let encr = "";
    for (let i = 0; i < text.length; i++) {
        let ascii = text.charCodeAt(i);
        if (ascii >= 97 && ascii <= 122) {
            ascii += shift;
            if (ascii > 122) {
                let diff = ascii - 122;
                ascii = 97 + diff - 1;
            }
        } else if (ascii >= 65 && ascii <= 90) {
            ascii += shift;
            if (ascii > 90) {
                let diff = ascii - 122;
                ascii = 65 + diff - 1;
            }
        } 
        encr += String.fromCharCode(ascii);
    }
    return encr;
}