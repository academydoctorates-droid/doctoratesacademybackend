# Medicus Backend - Global Academy

NestJS backend API for Global Academy management system.

## 🚀 Features

- User authentication and authorization
- Member management
- Post and content management
- Payment integration (Razorpay)
- File uploads
- Video gallery
- Activities and events management
- Testimonials
- FAQ management
- Volunteer management

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account
- Razorpay account (for payments)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd medicus-backend-global-academy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   
   Then update `.env` with your actual credentials:
   ```env
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   PORT=8080
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database_name
   ```

## 🏃 Running the Application

### Development mode
```bash
npm run start:dev
```

### Production mode
```bash
npm run build
npm run start:prod
```

The server will start on `http://localhost:8080`

## 📚 API Documentation

Once the server is running, access Swagger API documentation at:
```
http://localhost:8080/api
```

## 🗂️ Project Structure

```
src/
├── activities/       # Activities management
├── members/          # Member management
├── users/            # User authentication
├── post/             # Posts and content
├── payments/         # Payment integration
├── volunteers/       # Volunteer management
├── testimonial/      # Testimonials
├── faq/              # FAQ management
├── team/             # Team management
├── our-services/     # Services management
├── our-courses/      # Courses management
├── video-gallery/    # Video gallery
├── image-gallary/    # Image gallery
├── hero-image/       # Hero images
├── publications/     # Publications
├── event-form/       # Event forms
├── visitor-counter/  # Visitor tracking
├── pdf/              # PDF generation
└── wdd/              # WDD module
```

## 🔐 Security

- All sensitive data is stored in `.env` file (not tracked by Git)
- MongoDB connection uses SSL/TLS
- Passwords are hashed using bcrypt
- JWT tokens for authentication
- CORS enabled for frontend integration

## 🛠️ Available Scripts

- `npm run build` - Build the project
- `npm run start` - Start the server
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:prod` - Start in production mode
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests

## 📦 Main Dependencies

- **NestJS** - Progressive Node.js framework
- **Mongoose** - MongoDB object modeling
- **Passport** - Authentication middleware
- **Razorpay** - Payment gateway integration
- **Multer** - File upload handling
- **Bcrypt** - Password hashing
- **JWT** - JSON Web Tokens
- **Swagger** - API documentation

## 🌐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `PORT` | Server port (default: 8080) | No |
| `RAZORPAY_KEY_ID` | Razorpay API key | Yes |
| `RAZORPAY_KEY_SECRET` | Razorpay secret key | Yes |

## 🐛 Troubleshooting

### MongoDB Connection Issues

If you face MongoDB connection issues, ensure:
1. Your IP is whitelisted in MongoDB Atlas
2. MongoDB URI is correct in `.env`
3. Network allows connections to MongoDB Atlas

See `MONGODB_TROUBLESHOOTING.md` for detailed troubleshooting steps.

## 📝 License

[Your License Here]

## 👥 Contributors

[Your Name/Team]

## 📧 Contact

For questions or support, contact: [your-email@example.com]
