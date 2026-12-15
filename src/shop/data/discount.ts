export interface Discount {
  value: number;

  discount(): number;
}

export class PercentageDiscount implements Discount {
  constructor(public value: number) {}

  discount(): number {
    return this.value;
  }
}

export class AmountDiscount implements Discount {
  constructor(public value: number) {}

  discount(): number {
    throw this.value;
  }
}
