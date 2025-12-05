import { Calculator } from './calculator';

// a. Sintaxis con describe e it - Comparación de valor esperado vs real
describe('Test for Calculator', () => {
  let calculator: Calculator;

  // e. Uso de beforeEach() - Se ejecuta antes de cada prueba
  beforeEach(() => {
    // Arrange - Preparación antes de cada prueba
    calculator = new Calculator();
    console.log('beforeEach: Nueva instancia de Calculator creada');
  });

  // ========== PRUEBAS BÁSICAS DE MULTIPLY ==========
  describe('Test for Multiply', () => {
    it('should return 12 when multiply 3 by 4', () => {
      // Arrange
      const number1 = 3;
      const number2 = 4;
      const esperado = 12;
      
      // Act
      const result = calculator.multiply(number1, number2);
      
      // Assert - Comparación valor esperado vs real
      expect(result).toEqual(esperado);
    });

    it('should return negative number when multiply by negative', () => {
      expect(calculator.multiply(5, -2)).toEqual(-10);
      expect(calculator.multiply(-3, -4)).toEqual(12);
    });

    it('should return 0 when multiply by zero', () => {
      expect(calculator.multiply(100, 0)).toBe(0);
    });
  });

  // ========== PRUEBAS DE DIVIDE ==========
  describe('Test for divide', () => {
    it('should divide two numbers correctly', () => {
      expect(calculator.divide(6, 3)).toEqual(2);
      expect(calculator.divide(5, 2)).toEqual(2.5);
    });

    it('should return NaN when divide by zero', () => {
      expect(calculator.divide(6, 0)).toBeNaN();
      expect(calculator.divide(100, 0)).toBeNaN();
      expect(calculator.divide(9508375453231727, 0)).toBeNaN();
    });
  });

  // ========== PRUEBAS DE ADD ==========
  describe('Test for add', () => {
    it('should add two positive numbers', () => {
      const result = calculator.add(5, 3);
      expect(result).toBe(8);
    });

    it('should add negative numbers', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
      expect(calculator.add(10, -5)).toBe(5);
    });
  });

  // ========== PRUEBAS DE SUBTRACT ==========
  describe('Test for subtract', () => {
    it('should subtract two numbers', () => {
      expect(calculator.subtract(10, 5)).toBe(5);
      expect(calculator.subtract(0, 5)).toBe(-5);
    });
  });

  // ========== PRUEBAS DE POWER ==========
  describe('Test for power', () => {
    it('should calculate power correctly', () => {
      expect(calculator.power(2, 3)).toBe(8);
      expect(calculator.power(5, 2)).toBe(25);
      expect(calculator.power(10, 0)).toBe(1);
    });
  });

  // ========== PRUEBAS DE SQRT ==========
  describe('Test for sqrt', () => {
    it('should calculate square root correctly', () => {
      expect(calculator.sqrt(9)).toBe(3);
      expect(calculator.sqrt(16)).toBe(4);
      expect(calculator.sqrt(0)).toBe(0);
    });

    it('should return NaN for negative numbers', () => {
      expect(calculator.sqrt(-9)).toBeNaN();
    });
  });

  // ========== PRUEBAS DE isEven ==========
  describe('Test for isEven', () => {
    it('should return true for even numbers', () => {
      expect(calculator.isEven(4)).toBeTruthy();
      expect(calculator.isEven(0)).toBe(true);
      expect(calculator.isEven(-2)).toBe(true);
    });

    it('should return false for odd numbers', () => {
      expect(calculator.isEven(3)).toBeFalsy();
      expect(calculator.isEven(7)).toBe(false);
      expect(calculator.isEven(-1)).toBe(false);
    });
  });

  // ========== PRUEBAS DE FACTORIAL ==========
  describe('Test for factorial', () => {
    it('should calculate factorial correctly', () => {
      expect(calculator.factorial(0)).toBe(1);
      expect(calculator.factorial(1)).toBe(1);
      expect(calculator.factorial(5)).toBe(120);
      expect(calculator.factorial(3)).toBe(6);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.factorial(-1)).toThrow();
      expect(() => calculator.factorial(-5)).toThrowError('Factorial no está definido para números negativos');
    });
  });

  // ========== d. MATCHERS DE JASMINE ==========
  describe('Jasmine Matchers - Demostración completa', () => {
    
    it('toBe y toEqual - Igualdad estricta vs profunda', () => {
      const number = 5;
      expect(number).toBe(5);
      expect(number).toEqual(5);
      
      const obj1 = { name: 'Test' };
      const obj2 = { name: 'Test' };
      expect(obj1).toEqual(obj2); // Compara valores
      // expect(obj1).toBe(obj2); // FALLARÍA - compara referencias
    });

    it('toBeDefined y toBeUndefined', () => {
      let name = 'Anthony';
      let name2;
      
      expect(name).toBeDefined();
      expect(name2).toBeUndefined();
    });

    it('toBeNull', () => {
      let value = null;
      expect(value).toBeNull();
    });

    it('toBeTruthy y toBeFalsy', () => {
      expect(1 + 1 === 2).toBeTruthy();
      expect(1 + 1 === 3).toBeFalsy();
      expect('texto').toBeTruthy();
      expect('').toBeFalsy();
      expect(0).toBeFalsy();
    });

    it('toBe(true) y toBe(false) - Booleanos exactos', () => {
      expect(true).toBe(true);
      expect(false).toBe(false);
      expect(calculator.isEven(4)).toBe(true);
    });

    it('toBeLessThan y toBeGreaterThan', () => {
      expect(5).toBeLessThan(10);
      expect(20).toBeGreaterThan(4);
      expect(10).toBeLessThanOrEqual(10);
      expect(10).toBeGreaterThanOrEqual(10);
    });

    it('toBeCloseTo - Para números decimales con precisión', () => {
      const result = calculator.divide(10, 3);
      expect(result).toBeCloseTo(3.333, 2); // 2 decimales de precisión
    });

    it('toMatch - Expresiones regulares', () => {
      expect('cadena de texto').toMatch(/cadena/);
      expect('test@example.com').toMatch(/.*@.*\..*/);
      // expect('cadena de texto').toMatch(/xyz/); // FALLARÍA
    });

    it('toContain - Arrays y strings', () => {
      const fruits = ['apple', 'orange', 'pears'];
      expect(fruits).toContain('orange');
      expect('Hello World').toContain('World');
      // expect(fruits).toContain('watermelon'); // FALLARÍA
    });

    it('toBeNaN', () => {
      expect(calculator.divide(10, 0)).toBeNaN();
      expect(calculator.sqrt(-1)).toBeNaN();
    });

    it('toBeInstanceOf', () => {
      expect(calculator).toBeInstanceOf(Calculator);
      expect([1, 2, 3]).toBeInstanceOf(Array);
    });
  });

  // ========== c. PRUEBAS QUE FALLAN INTENCIONALMENTE ==========
  // Para ver las pruebas fallar, cambia el comentario de bloque /* */ 
  
  /* DESCOMENTA ESTE BLOQUE PARA VER PRUEBAS QUE FALLAN
  describe('PRUEBAS QUE FALLAN - Ver errores', () => {
    
    it('FALLA: multiply con resultado incorrecto', () => {
      // Esta prueba fallará porque esperamos 15 pero el resultado es 12
      expect(calculator.multiply(3, 4)).toBe(15);
    });

    it('FALLA: división con resultado incorrecto', () => {
      // Fallará porque 10/3 no es exactamente 3
      expect(calculator.divide(10, 3)).toBe(3);
    });

    it('FALLA: array no contiene elemento', () => {
      const numbers = [1, 2, 3, 4, 5];
      expect(numbers).toContain(10); // Fallará
    });

    it('FALLA: comparación de objetos con toBe', () => {
      const obj1 = { value: 1 };
      const obj2 = { value: 1 };
      expect(obj1).toBe(obj2); // Fallará - diferentes referencias
    });

    it('FALLA: factorial de número negativo sin manejo de error', () => {
      // Esta prueba espera un valor pero debería lanzar error
      expect(calculator.factorial(-5)).toBe(0);
    });
  });
  */

  // Demostración de otros hooks
  afterEach(() => {
    // Se ejecuta después de cada prueba
    console.log('afterEach: Prueba completada');
  });

  beforeAll(() => {
    // Se ejecuta una vez antes de todas las pruebas del describe
    console.log('beforeAll: Iniciando suite de pruebas de Calculator');
  });

  afterAll(() => {
    // Se ejecuta una vez después de todas las pruebas
    console.log('afterAll: Suite de pruebas completada');
  });
});

