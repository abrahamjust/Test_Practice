function capitalise(str) {
    let newStr = str.charAt(0).toUpperCase();
    newStr += str.slice(1);
    return newStr;
}

export {capitalise};