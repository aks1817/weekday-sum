function solution(D) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const jsDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayIndex = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

  const values = Array(7).fill(null);

  // Aggregate sums
  for (const dateStr in D) {
    const date = new Date(dateStr + "T00:00:00Z");
    const day = jsDays[date.getUTCDay()];
    const idx = dayIndex[day];
    values[idx] = (values[idx] ?? 0) + D[dateStr];
  }

  // Linear interpolation for missing segments
  let i = 0;
  while (i < 7) {
    if (values[i] !== null) {
      i++;
      continue;
    }

    let start = i - 1;
    let end = i;

    while (values[end] === null) end++;

    const leftValue = values[start];
    const rightValue = values[end];
    const gap = end - start;

    for (let k = 1; k < gap; k++) {
      values[start + k] = leftValue + (rightValue - leftValue) * (k / gap);
    }

    i = end;
  }

  return {
    Mon: values[0],
    Tue: values[1],
    Wed: values[2],
    Thu: values[3],
    Fri: values[4],
    Sat: values[5],
    Sun: values[6],
  };
}

module.exports = solution;
