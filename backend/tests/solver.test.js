const { solveLinear, solveQuadratic, solveSystem, checkAnswer } = require('../solver');

describe('solver', () => {
  test('solves linear', () => {
    const r = solveLinear({ a: 2, b: 4, c: 10 });
    expect(r.solutions[0]).toBeCloseTo(3);
    expect(checkAnswer('linear', r.solutions, 3)).toBe(true);
  });

  test('solves quadratic with two roots', () => {
    const r = solveQuadratic({ a: 1, b: 5, c: 6 });
    expect(r.solutions.sort((a,b)=>a-b)).toEqual([-3, -2]);
    expect(checkAnswer('quadratic', r.solutions, [-3, -2])).toBe(true);
  });

  test('solves system', () => {
    const r = solveSystem({ a1: 1, b1: 1, c1: 5, a2: 2, b2: -1, c2: 1 });
    const sol = r.solutions[0];
    expect(sol.x).toBeCloseTo(2);
    expect(sol.y).toBeCloseTo(3);
    expect(checkAnswer('system', r.solutions, { x: 2, y: 3 })).toBe(true);
  });
});


