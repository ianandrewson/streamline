const dayArray = ["M", "Tu", "W", "Th", "F"]

export const getDayArray = (start: number, length: number) => {
  const result = []

  for (let i = 0; i < length; i++) {
    result.push(dayArray[(i + start + 5)%5])
  }

  return result
}