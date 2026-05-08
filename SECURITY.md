# Security Policy

## 🔒 Reporting Security Vulnerabilities

If you discover a security vulnerability in this project, please report it by emailing [your-email@example.com]. 

**Please do not report security vulnerabilities through public GitHub issues.**

## 🛡️ Security Best Practices

### Environment Variables

- **Never commit `.env` files** to version control
- Use `.env.example` as a template
- Rotate secrets regularly
- Use different credentials for development and production

### MongoDB Security

- Enable IP whitelisting in MongoDB Atlas
- Use strong passwords
- Enable SSL/TLS connections
- Regularly update MongoDB driver

### API Security

- All passwords are hashed using bcrypt
- JWT tokens for authentication
- CORS configured for specific origins
- Input validation on all endpoints
- Rate limiting (recommended to add)

### Dependencies

- Regularly update dependencies: `npm audit fix`
- Review security advisories: `npm audit`
- Use `npm ci` in production for reproducible builds

## 🔐 Secrets Management

This project uses environment variables for sensitive data:

- `MONGODB_URI` - Database connection string
- `RAZORPAY_KEY_ID` - Payment gateway key
- `RAZORPAY_KEY_SECRET` - Payment gateway secret
- JWT secrets (if configured)

**Never hardcode these values in your code.**

## 📋 Security Checklist

Before deploying to production:

- [ ] All secrets are in `.env` (not in code)
- [ ] `.env` is in `.gitignore`
- [ ] MongoDB IP whitelist is configured
- [ ] CORS is configured for your domain only
- [ ] HTTPS is enabled
- [ ] Dependencies are up to date
- [ ] Rate limiting is enabled
- [ ] Logging is configured
- [ ] Error messages don't expose sensitive data

## 🚨 Known Security Considerations

1. **File Uploads**: Validate file types and sizes
2. **Rate Limiting**: Consider adding rate limiting middleware
3. **CORS**: Update CORS settings for production
4. **Helmet**: Consider adding Helmet.js for security headers

## 📞 Contact

For security concerns, contact: [your-email@example.com]
