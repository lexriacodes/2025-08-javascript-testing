import { describe, expect, it } from "vitest";
import { fizzBuzz, max } from "../src/intro";

describe("max", () => {
  it("should return the first arg if it is greater", () => {
    // AAA pattern
    // Arrange - set up test environment, including necessary data or configuration
    // Act - perform the action we want to test
    // Assert - check the outcome to make sure it matches our expectations
    expect(max(2, 1)).toBe(2);
  });

  it("should return the second arg if it is greater", () => {
    expect(max(1, 2)).toBe(2);
  });

  it("should return the first arg if arguments are equal", () => {
    expect(max(1, 1)).toBe(1);
  });
});

describe("fizzBuzz", () => {
  it("should return FizzBuzz if arg is divisible by 3 and 5", () => {
    expect(fizzBuzz(15)).toBe("FizzBuzz");
  });

  it("should return Fizz if arg is divisible by 3", () => {
    expect(fizzBuzz(12)).toBe("Fizz");
  });

  it("should return Buzz if arg is divisible by 5", () => {
    expect(fizzBuzz(10)).toBe("Buzz");
  });
});
