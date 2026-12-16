// Anything that can give a discount.
export interface Discount {
  value: number;

  discount(): number;
}

// A discount given as a percentage.
export class PercentageDiscount implements Discount {
  constructor(public value: number) {}

  discount(): number {
    return this.value;
  }
}

// A discount given as a fixed amount.
export class AmountDiscount implements Discount {
  constructor(public value: number) {}

  discount(): number {
    throw this.value;
  }
}
