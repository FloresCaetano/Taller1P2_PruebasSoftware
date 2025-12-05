/* istanbul ignore file */
export interface ValidationResult {
  isValid: boolean;
  message: string;
}

export class InputValidator {
  
  validateEmail(email: string): ValidationResult {
    if (!email || email.trim() === '') {
      return {
        isValid: false,
        message: 'Email is required'
      };
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      return {
        isValid: false,
        message: 'Invalid email format'
      };
    }
    
    return {
      isValid: true,
      message: 'Valid email'
    };
  }
  
  validateRequired(value: string): ValidationResult {
    if (!value || value.trim() === '') {
      return {
        isValid: false,
        message: 'This field is required'
      };
    }
    
    return {
      isValid: true,
      message: 'Valid input'
    };
  }
  
  validateMinLength(value: string, minLength: number): ValidationResult {
    if (!value || value.length < minLength) {
      return {
        isValid: false,
        message: `Minimum length is ${minLength} characters`
      };
    }
    
    return {
      isValid: true,
      message: 'Valid length'
    };
  }
}
