/** Shared display formatting; independent of either dashboard's datasets. */
export const inr = (value: number) =>
  `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export const num = (value: number) => value.toLocaleString("en-US");