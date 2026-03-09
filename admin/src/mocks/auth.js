// src/mocks/auth.js
export const mockAdminLogin = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'admin@example.com' && password === 'admin123') {
        const token =
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIn0.fkEmgU6jDWphs8-VaGwD54J4xZgC_YDe6_E-sY2q2Eo';
        resolve({ token });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000);
  });
};
