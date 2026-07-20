export function formatRupiah(amount: number): string {
  const formatted = Math.abs(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp${amount < 0 ? '-' : ''}${formatted}`;
}

export function parseRupiahInput(input: string): number {
  const cleaned = input.replace(/[^0-9,]/g, '').replace(',', '.');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : Math.round(num);
}
