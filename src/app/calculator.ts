export class Calculator {
    multiply(a: number, b: number): number {
        return a * b;
    }
    
    divide(a: number, b: number): number {
        if (b === 0) {
            return NaN;
        }
        return a / b;
    }
    
    add(a: number, b: number): number {
        return a + b;
    }
    
    subtract(a: number, b: number): number {
        return a - b;
    }
    
    power(base: number, exponent: number): number {
        return Math.pow(base, exponent);
    }
    
    sqrt(n: number): number {
        if (n < 0) {
            return NaN;
        }
        return Math.sqrt(n);
    }
    
    isEven(n: number): boolean {
        return n % 2 === 0;
    }
    
    factorial(n: number): number {
        if (n < 0) {
            throw new Error('Factorial no está definido para números negativos');
        }
        if (n === 0 || n === 1) {
            return 1;
        }
        return n * this.factorial(n - 1);
    }
}
