export const sanitizeAmount = (value: string): string => {
  let result = value.replace(/[^\d.]/g, '')

  // Keep only first decimal point
  const [integer, ...decimals] = result.split('.')
  if (decimals.length) {
    result = integer + '.' + decimals.join('').slice(0, 2)
  }

  return result
}
