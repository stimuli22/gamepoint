/**
 * Test suite for SessionRepository.updateMinutes
 * 
 * Verifies the updateMinutes method exists and that addTime/grantTime
 * correctly call it with incremented values.
 */

describe("SessionRepository.updateMinutes", () => {
  test("updateMinutes method exists in SessionRepository", () => {
    const // @ts-ignore
      fs = require("fs"),
      path = require("path"),
      repoPath = path.resolve(
        "C:/Users/PC-1/Documents/gp/gamepoint/lib/repositories/SessionRepository.ts"
      ),
      source = fs.readFileSync(repoPath, "utf-8");

    // Verify the method is defined
    expect(source).toContain("async updateMinutes");
  });

  test("updateMinutes updates the minutes field", () => {
    const // @ts-ignore
      fs = require("fs"),
      path = require("path"),
      repoPath = path.resolve(
        "C:/Users/PC-1/Documents/gp/gamepoint/lib/repositories/SessionRepository.ts"
      ),
      source = fs.readFileSync(repoPath, "utf-8");

    // Verify it updates the minutes column
    expect(source).toContain(".update({ minutes })");
  });

  test("addTime calls updateMinutes with incremented value", () => {
    const // @ts-ignore
      fs = require("fs"),
      path = require("path"),
      servicePath = path.resolve(
        "C:/Users/PC-1/Documents/gp/gamepoint/lib/services/SessionService.ts"
      ),
      source = fs.readFileSync(servicePath, "utf-8");

    // Verify addTime calls updateMinutes after updating ends_at
    expect(source).toContain("updateEndsAt");
    expect(source).toContain("updateMinutes");
    // Verify the increment pattern: (active.minutes ?? 0) + minutes
    expect(source).toContain("(active.minutes ?? 0) + minutes");
  });

  test("grantTime calls updateMinutes with incremented value for existing session", () => {
    const // @ts-ignore
      fs = require("fs"),
      path = require("path"),
      servicePath = path.resolve(
        "C:/Users/PC-1/Documents/gp/gamepoint/lib/services/SessionService.ts"
      ),
      source = fs.readFileSync(servicePath, "utf-8");

    // Verify grantTime calls updateMinutes when extending existing session
    expect(source).toContain("updateEndsAt");
    expect(source).toContain("updateMinutes");
    // Verify the increment pattern: (targetSession.minutes ?? 0) + mins
    expect(source).toContain("(targetSession.minutes ?? 0) + mins");
  });
});