const printHelloWorld = require("./index.js");

describe("printHelloWorld", () => {
  test("should to print `Hello, World!` to the console", () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    printHelloWorld();
    expect(consoleSpy.mock.calls[0][0]).toBe("Hello, World!");
  });
});
