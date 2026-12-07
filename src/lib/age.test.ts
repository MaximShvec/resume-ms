import { describe, expect, it } from "vitest";
import { formatBirthDate, getAge, pluralYears } from "@/lib/age";

describe("getAge", () => {
  it("учитывает, был ли уже день рождения в этом году", () => {
    expect(getAge("1994-06-22", new Date(2026, 5, 21))).toBe(31);
    expect(getAge("1994-06-22", new Date(2026, 5, 22))).toBe(32);
    expect(getAge("1994-06-22", new Date(2026, 11, 7))).toBe(32);
  });
});

describe("pluralYears", () => {
  it("склоняет «год»", () => {
    expect(pluralYears(31)).toBe("год");
    expect(pluralYears(32)).toBe("года");
    expect(pluralYears(35)).toBe("лет");
    expect(pluralYears(11)).toBe("лет");
  });
});

describe("formatBirthDate", () => {
  it("форматирует дату как ДД.ММ.ГГГГ", () => {
    expect(formatBirthDate("1994-06-22")).toBe("22.06.1994");
  });
});
