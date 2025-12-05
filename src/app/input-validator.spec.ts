import { InputValidator } from './input-validator';

describe('InputValidator', () => {
  let validator: InputValidator;

  beforeEach(() => {
    validator = new InputValidator();
  });

  // Prueba 1: Validar email válido
  describe('validateEmail', () => {
    it('should return valid for a correct email format', () => {
      const result = validator.validateEmail('test@example.com');
      
      expect(result.isValid).toBe(true);
      expect(result.message).toBe('Valid email');
    });

    it('should return invalid for email without @', () => {
      const result = validator.validateEmail('testexample.com');
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('Invalid email format');
    });

    it('should return invalid for empty email', () => {
      const result = validator.validateEmail('');
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('Email is required');
    });

    it('should return invalid for email without domain', () => {
      const result = validator.validateEmail('test@example');
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('Invalid email format');
    });
  });

  // Prueba 2: Validar campo requerido
  describe('validateRequired', () => {
    it('should return valid for non-empty string', () => {
      const result = validator.validateRequired('Some text');
      
      expect(result.isValid).toBe(true);
      expect(result.message).toBe('Valid input');
    });

    it('should return invalid for empty string', () => {
      const result = validator.validateRequired('');
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('This field is required');
    });

    it('should return invalid for string with only spaces', () => {
      const result = validator.validateRequired('   ');
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('This field is required');
    });
  });

  // Prueba 3: Validar longitud mínima
  describe('validateMinLength', () => {
    it('should return valid when length meets minimum requirement', () => {
      const result = validator.validateMinLength('12345', 5);
      
      expect(result.isValid).toBe(true);
      expect(result.message).toBe('Valid length');
    });

    it('should return invalid when length is less than minimum', () => {
      const result = validator.validateMinLength('123', 5);
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('Minimum length is 5 characters');
    });

    it('should return invalid for empty string', () => {
      const result = validator.validateMinLength('', 5);
      
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('Minimum length is 5 characters');
    });

    it('should return valid when length exceeds minimum', () => {
      const result = validator.validateMinLength('123456789', 5);
      
      expect(result.isValid).toBe(true);
      expect(result.message).toBe('Valid length');
    });
  });
});
