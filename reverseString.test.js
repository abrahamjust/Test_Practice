import {reverseString} from "./reverseString.js";

test("reverse string -1", () => {
    expect(reverseString("Hello")).toBe("olleH");
});

test("reverse string -2", () => {
    expect(reverseString("world")).toBe("dlrow");
});

test("reverse string -3", () => {
    expect(reverseString("bye")).toBe("eyb");
});