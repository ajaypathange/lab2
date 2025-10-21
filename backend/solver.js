function solveLinear(coeff) {
  // ax + b = c => x = (c - b) / a
  const a = Number(coeff.a ?? 0);
  const b = Number(coeff.b ?? 0);
  const c = Number(coeff.c ?? 0);
  if (a === 0) return { solutions: [], steps: ['No unique solution: a = 0'], multiple: true };
  const x = (c - b) / a;
  const steps = [
    `Given: ${a}x + ${b} = ${c}`,
    `${a}x = ${c} - ${b} = ${c - b}`,
    `x = (${c - b}) / ${a} = ${x}`,
  ];
  return { solutions: [Number(x.toFixed(6))], steps };
}

function solveQuadratic(coeff) {
  // ax^2 + bx + c = 0
  const a = Number(coeff.a ?? 0);
  const b = Number(coeff.b ?? 0);
  const c = Number(coeff.c ?? 0);
  if (a === 0) return solveLinear({ a: b, b: c, c: 0 });
  const disc = b * b - 4 * a * c;
  const steps = [
    `Given: ${a}x^2 + ${b}x + ${c} = 0`,
    `Discriminant: Δ = b^2 - 4ac = ${b}^2 - 4*${a}*${c} = ${disc}`,
  ];
  if (disc < 0) {
    steps.push('No real solutions');
    return { solutions: [], steps };
  }
  const sqrtD = Math.sqrt(disc);
  const x1 = (-b + sqrtD) / (2 * a);
  const x2 = (-b - sqrtD) / (2 * a);
  steps.push(`x = (-b ± √Δ) / (2a)`);
  steps.push(`x1 = (${ -b } + ${sqrtD}) / ${2*a} = ${x1}`);
  steps.push(`x2 = (${ -b } - ${sqrtD}) / ${2*a} = ${x2}`);
  const sols = disc === 0 ? [x1] : [x1, x2];
  return { solutions: sols.map(n => Number(n.toFixed(6))), steps };
}

function solveSystem(coeff) {
  // System: a1x + b1y = c1; a2x + b2y = c2
  const { a1, b1, c1, a2, b2, c2 } = coeff;
  const det = a1 * b2 - a2 * b1;
  const steps = [
    `System: ${a1}x + ${b1}y = ${c1}; ${a2}x + ${b2}y = ${c2}`,
    `Determinant: D = a1*b2 - a2*b1 = ${det}`,
  ];
  if (det === 0) {
    steps.push('No unique solution (determinant 0)');
    return { solutions: [], steps };
  }
  const dx = c1 * b2 - c2 * b1;
  const dy = a1 * c2 - a2 * c1;
  const x = dx / det;
  const y = dy / det;
  steps.push(`x = Dx/D = ${dx}/${det} = ${x}`);
  steps.push(`y = Dy/D = ${dy}/${det} = ${y}`);
  return { solutions: [{ x: Number(x.toFixed(6)), y: Number(y.toFixed(6)) }], steps };
}

function checkAnswer(type, expectedSolutions, userAnswer) {
  const eps = 1e-4;
  if (type === 'linear') {
    const ux = Number(userAnswer);
    return Math.abs(ux - expectedSolutions[0]) < eps;
  }
  if (type === 'quadratic') {
    const arr = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
    const parsed = arr.map(Number).sort((a,b)=>a-b);
    const expected = expectedSolutions.slice().sort((a,b)=>a-b);
    if (parsed.length !== expected.length) return false;
    return parsed.every((v,i)=> Math.abs(v - expected[i]) < eps);
  }
  if (type === 'system') {
    if (!userAnswer || typeof userAnswer !== 'object') return false;
    const { x, y } = userAnswer;
    const { x: ex, y: ey } = expectedSolutions[0];
    return Math.abs(Number(x) - ex) < eps && Math.abs(Number(y) - ey) < eps;
  }
  return false;
}

module.exports = { solveLinear, solveQuadratic, solveSystem, checkAnswer };


