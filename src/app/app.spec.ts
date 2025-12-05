import { TestBed, ComponentFixture } from '@angular/core/testing';
import { App } from './app';
import { FormsModule } from '@angular/forms';

describe('App - Pruebas de Componente Angular', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  // ========== 5 CASOS DE PRUEBA PARA ELEMENTOS HTML ==========

  // CASO 1: Verificar que el título se renderiza correctamente en el DOM
  describe('Caso 1: Renderizado del título en elemento H1', () => {
    it('should render title in h1 element', () => {
      // Arrange & Act - El fixture ya está configurado en beforeEach
      const h1Element = compiled.querySelector('h1');
      
      // Assert - Verificar que el elemento existe
      expect(h1Element).toBeTruthy();
      
      // Assert - Verificar el contenido del texto
      expect(h1Element?.textContent).toContain('Hello, pruebasUnitarias');
    });

    it('should update h1 when title signal changes', () => {
      // Arrange
      const h1Element = compiled.querySelector('h1');
      
      // Act - Cambiar el valor del signal
      component['title'].set('Nuevo Título');
      fixture.detectChanges(); // Detectar cambios en el DOM
      
      // Assert
      expect(h1Element?.textContent).toContain('Hello, Nuevo Título');
    });
  });

  // CASO 2: Verificar input de email y sus atributos HTML
  describe('Caso 2: Input de email - Atributos y propiedades HTML', () => {
    it('should have email input with correct attributes', () => {
      // Arrange & Act
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      
      // Assert - Verificar existencia del elemento
      expect(emailInput).toBeTruthy();
      
      // Assert - Verificar atributos HTML
      expect(emailInput.getAttribute('type')).toBe('email');
      expect(emailInput.getAttribute('placeholder')).toBe('Ingresa el email');
      expect(emailInput.id).toBe('email-input');
    });

    it('should bind email input value with ngModel', async () => {
      // Arrange
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      
      // Act - Simular entrada de usuario
      emailInput.value = 'test@example.com';
      emailInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      await fixture.whenStable();
      
      // Assert - Verificar que el modelo se actualizó
      expect(component['email']).toBe('test@example.com');
    });

    it('should update input value when component property changes', async () => {
      // Arrange
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      
      // Act - Cambiar la propiedad del componente
      component['email'] = 'nuevo@email.com';
      fixture.detectChanges();
      await fixture.whenStable();
      
      // Assert - Verificar que el input se actualizó
      expect(emailInput.value).toBe('nuevo@email.com');
    });
  });

  // CASO 3: Verificar mensaje de validación del email
  describe('Caso 3: Párrafo de mensaje de validación', () => {
    it('should display email validation message in paragraph', async () => {
      // Arrange
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      const messageParagraph = compiled.querySelector('p[style*="font-size: 0.875rem"]') as HTMLParagraphElement;
      
      // Act - Ingresar email inválido
      emailInput.value = 'invalid-email';
      emailInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      await fixture.whenStable();
      
      // Assert - Verificar mensaje de error
      expect(messageParagraph).toBeTruthy();
      expect(messageParagraph.textContent?.trim()).toBe('Invalid email format');
    });

    it('should show success message for valid email', async () => {
      // Arrange
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      const messageParagraph = compiled.querySelector('p[style*="font-size: 0.875rem"]') as HTMLParagraphElement;
      
      // Act - Ingresar email válido
      emailInput.value = 'valid@example.com';
      emailInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      await fixture.whenStable();
      
      // Assert - Verificar mensaje de éxito
      expect(messageParagraph.textContent?.trim()).toBe('Valid email');
    });

    it('should show required message for empty email', async () => {
      // Arrange
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      const messageParagraph = compiled.querySelector('p[style*="font-size: 0.875rem"]') as HTMLParagraphElement;
      
      // Act - Dejar email vacío
      emailInput.value = '';
      emailInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      await fixture.whenStable();
      
      // Assert
      expect(messageParagraph.textContent?.trim()).toBe('Email is required');
    });
  });

  // CASO 4: Verificar elementos de lista (links/pills)
  describe('Caso 4: Lista de enlaces (pills) - Estructura y contenido', () => {
    it('should render all 6 pill links', () => {
      // Arrange & Act
      const pillLinks = compiled.querySelectorAll('.pill');
      
      // Assert - Verificar cantidad de elementos
      expect(pillLinks.length).toBe(6);
    });

    it('should have correct href attributes in pill links', () => {
      // Arrange & Act
      const pillLinks = compiled.querySelectorAll('.pill') as NodeListOf<HTMLAnchorElement>;
      
      // Assert - Verificar que todos tengan href
      pillLinks.forEach(link => {
        expect(link.getAttribute('href')).toBeTruthy();
        expect(link.getAttribute('href')).toContain('https://angular.dev');
      });
    });

    it('should have target="_blank" for external links', () => {
      // Arrange & Act
      const pillLinks = compiled.querySelectorAll('.pill') as NodeListOf<HTMLAnchorElement>;
      
      // Assert - Verificar atributos de seguridad para links externos
      pillLinks.forEach(link => {
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener');
      });
    });

    it('should display correct text in first pill link', () => {
      // Arrange & Act
      const firstPill = compiled.querySelector('.pill span') as HTMLSpanElement;
      
      // Assert
      expect(firstPill).toBeTruthy();
      expect(firstPill.textContent).toBe('Explore the Docs');
    });
  });

  // CASO 5: Verificar estructura del SVG y elementos gráficos
  describe('Caso 5: Logo SVG - Estructura y atributos', () => {
    it('should render Angular logo SVG', () => {
      // Arrange & Act
      const svgElement = compiled.querySelector('.angular-logo') as SVGElement;
      
      // Assert - Verificar existencia y tipo de elemento
      expect(svgElement).toBeTruthy();
      expect(svgElement.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct SVG viewBox attribute', () => {
      // Arrange & Act
      const svgElement = compiled.querySelector('.angular-logo') as SVGElement;
      
      // Assert - Verificar atributos del SVG
      expect(svgElement.getAttribute('viewBox')).toBe('0 0 982 239');
      expect(svgElement.getAttribute('fill')).toBe('none');
    });

    it('should contain SVG paths inside the logo', () => {
      // Arrange & Act
      const svgPaths = compiled.querySelectorAll('.angular-logo path');
      
      // Assert - Verificar que contiene elementos path
      expect(svgPaths.length).toBeGreaterThan(0);
    });

    it('should have CSS class for styling', () => {
      // Arrange & Act
      const svgElement = compiled.querySelector('svg.angular-logo');
      
      // Assert - Verificar que tiene la clase CSS
      expect(svgElement).toBeTruthy();
      expect(svgElement?.classList.contains('angular-logo')).toBe(true);
    });
  });

  // ========== PRUEBAS ADICIONALES DE INTEGRACIÓN ==========

  describe('Integración: Flujo completo de validación de email', () => {
    it('should validate email on input event', async () => {
      // Arrange
      const emailInput = compiled.querySelector('#email-input') as HTMLInputElement;
      const messageParagraph = compiled.querySelector('p[style*="font-size: 0.875rem"]') as HTMLParagraphElement;
      
      // Act - Simular escritura paso a paso
      const emails = ['t', 'te', 'test', 'test@', 'test@example.com'];
      
      for (const email of emails) {
        emailInput.value = email;
        emailInput.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        await fixture.whenStable();
      }
      
      // Assert - Verificar estado final
      expect(component['email']).toBe('test@example.com');
      expect(component['emailError']).toBe(false);
      expect(messageParagraph.textContent?.trim()).toBe('Valid email');
    });
  });

  describe('Accesibilidad y semántica HTML', () => {
    it('should have proper main landmark', () => {
      const mainElement = compiled.querySelector('main');
      expect(mainElement).toBeTruthy();
      expect(mainElement?.classList.contains('main')).toBe(true);
    });

    it('should have divider with proper ARIA attributes', () => {
      const divider = compiled.querySelector('.divider');
      expect(divider?.getAttribute('role')).toBe('separator');
      expect(divider?.getAttribute('aria-label')).toBe('Divider');
    });

    it('should have input with proper id for label association', () => {
      const emailInput = compiled.querySelector('#email-input');
      expect(emailInput?.id).toBe('email-input');
    });
  });
});
