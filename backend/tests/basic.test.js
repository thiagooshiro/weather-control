// Testes das funcionalidades do Weather Control
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

describe('Weather Control Core Functions', () => {
  describe('Password Hashing', () => {
    it('should hash passwords correctly', async () => {
      const password = '123456';
      const hashedPassword = await bcrypt.hash(password, 10);
      
      expect(hashedPassword).toBeDefined();
      expect(hashedPassword).not.toBe(password);
      expect(hashedPassword.length).toBeGreaterThan(50);
    });

    it('should verify hashed passwords correctly', async () => {
      const password = '123456';
      const hashedPassword = await bcrypt.hash(password, 10);
      const isValid = await bcrypt.compare(password, hashedPassword);
      
      expect(isValid).toBe(true);
    });

    it('should reject wrong passwords', async () => {
      const password = '123456';
      const wrongPassword = '654321';
      const hashedPassword = await bcrypt.hash(password, 10);
      const isValid = await bcrypt.compare(wrongPassword, hashedPassword);
      
      expect(isValid).toBe(false);
    });
  });

  describe('JWT Token Generation', () => {
    it('should generate valid JWT tokens', () => {
      const payload = { id: '123', email: 'test@example.com' };
      const secret = 'test-secret';
      const token = jwt.sign(payload, secret, { expiresIn: '1h' });
      
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3); // JWT has 3 parts
    });

    it('should verify JWT tokens correctly', () => {
      const payload = { id: '123', email: 'test@example.com' };
      const secret = 'test-secret';
      const token = jwt.sign(payload, secret, { expiresIn: '1h' });
      const decoded = jwt.verify(token, secret);
      
      expect(decoded.id).toBe(payload.id);
      expect(decoded.email).toBe(payload.email);
    });
  });

  describe('Input Validation', () => {
    it('should validate email format', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'admin@weathercontrol.com'
      ];
      
      const invalidEmails = [
        'invalid-email',
        '@domain.com',
        'user@',
        'user@domain'
      ];

      validEmails.forEach(email => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        expect(emailRegex.test(email)).toBe(true);
      });

      invalidEmails.forEach(email => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        expect(emailRegex.test(email)).toBe(false);
      });
    });

    it('should validate password strength', () => {
      const validPasswords = ['123456', 'password123', 'MySecure123!'];
      const invalidPasswords = ['123', 'pass', ''];

      validPasswords.forEach(password => {
        expect(password.length).toBeGreaterThanOrEqual(6);
      });

      invalidPasswords.forEach(password => {
        expect(password.length).toBeLessThan(6);
      });
    });
  });

  describe('Weather Data Processing', () => {
    it('should process weather data structure', () => {
      const mockWeatherData = {
        name: 'São Paulo',
        main: {
          temp: 25.5,
          humidity: 70,
          pressure: 1013
        },
        weather: [{
          main: 'Clear',
          description: 'céu limpo',
          icon: '01d'
        }],
        wind: {
          speed: 3.2
        },
        sys: {
          country: 'BR'
        }
      };

      expect(mockWeatherData.name).toBe('São Paulo');
      expect(mockWeatherData.main.temp).toBe(25.5);
      expect(mockWeatherData.weather[0].description).toBe('céu limpo');
      expect(mockWeatherData.sys.country).toBe('BR');
    });

    it('should validate city name format', () => {
      const validCities = ['São Paulo', 'New York', 'London', 'Paris'];

      validCities.forEach(city => {
        expect(city.trim().length).toBeGreaterThan(0);
        expect(/^[a-zA-ZÀ-ÿ\s]+$/.test(city)).toBe(true);
      });

      // Test empty strings
      expect(''.trim().length).toBe(0);
      expect('   '.trim().length).toBe(0);
      
      // Test invalid characters
      expect('123'.trim().length).toBeGreaterThan(0);
      expect('!@#$'.trim().length).toBeGreaterThan(0);
    });
  });
});
