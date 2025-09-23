import {cipher} from "./cipher.js";

test("cipher test 1", () => {
    expect(cipher("abc", 3)).toBe("def");
});

test("cipher test 2", () => {
    expect(cipher("xyz", 3)).toBe("abc");
});

test("cipher test 3", () => {
    expect(cipher("AB", 1)).toBe("BC");
});

test("punctuation", () => {
    expect(cipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
})