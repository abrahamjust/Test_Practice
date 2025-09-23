import { capitalise } from "./capitalise";

test('function returns the string with first letter capitalised', () => {
    expect(capitalise("hello")).toBe("Hello");
});

test('function returns the string with first letter capitalised - 2', () => {
    expect(capitalise("bye")).toBe("Bye");
});

test('function returns the string with first letter capitalised - 3', () => {
    expect(capitalise("zoo")).toBe("Zoo");
});