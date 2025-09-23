import { analyzeArray } from "./array";

test("to check if function exists", () => {
    const funObj = {
        analyzeArray: function() {}
    };
    expect(typeof funObj.analyzeArray).toBe('function');
});

test("to check average", () => {
    const obj = analyzeArray([1, 2, 3]);
    expect(obj.average).toBeCloseTo(2);
});

test("to check min", () => {
    const obj = analyzeArray([1, 2, 3]);
    expect(obj.min).toBe(1);
});

test("to check max", () => {
    const obj = analyzeArray([1, 2, 3]);
    expect(obj.max).toBe(3);
});

test("to check length", () => {
    const obj = analyzeArray([1, 2, 3]);
    expect(obj.len).toBe(3);
});