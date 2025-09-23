import { calculator } from "./calculator";

test("addition", () => {
    expect(calculator.add(5, 6)).toBe(11);
    expect(calculator.add(4, 4)).toBe(8);
});

test("subtraction", () => {
    expect(calculator.sub(6, 5)).toBe(1);
    expect(calculator.sub(6, 6)).toBe(0);
});

test("multiplication", () => {
    expect(calculator.mul(5, 5)).toBe(25);
});

test("division", () => {
    expect(calculator.div(5, 5)).toBe(1);
});