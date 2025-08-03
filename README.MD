### Key Vulnerabilities:

1. **SQL Injection** (`/login` endpoint)
   
   - Test with: `http://localhost:3000/login?user=admin'--&pass=anything`
2. **Command Injection** (`/ping` endpoint)
   
   - Test with: `http://localhost:3000/ping?ip=8.8.8.8; ls -la`
3. **Directory Traversal** (`/read` endpoint)
   
   - Test with: `http://localhost:3000/read?filename=../../../../etc/passwd`
4. **Cross-Site Scripting (XSS)** (`/search` endpoint)
   
   - Test with: `http://localhost:3000/search?term=<script>alert(1)</script>`
5. **Hardcoded Secrets** (`/key` endpoint)
   
   - Always exposes the secret API key
6. **Unrestricted File Upload** (`/upload` endpoint)
   
   - Allows uploading any file type without validation

### Setup Instructions:

1. Save as `vulnerable-server.js`
2. Install dependencies:

```bash
npm install express body-parser sqlite3 multer
```

3. Run with:

```bash
node server.js
```

### Security Tools to Test With:

- **SQLMap**: Test SQLi on `/login`
- **OWASP ZAP**: Automated scanning
- **Burp Suite**: Manual testing
- **Nmap**: Service discovery
- **Metasploit**: Exploit validation

### Important Notes:

- Run only in isolated environments (VM/Docker)
- Delete after testing
- Never expose to external networks
- Intentionally contains critical vulnerabilities
- Missing all security headers and protections

This server is designed purely for security education and penetration testing practice. Always follow responsible disclosure practices when testing real systems.

