# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Extract the ZIP file
Unzip `react-condition-builder.zip` to your desired location.

### Step 2: Install Dependencies
```bash
cd react-condition-builder
npm install
```

This will install:
- React & React DOM
- TypeScript
- Vite (build tool)
- Tailwind CSS
- All necessary dev dependencies

### Step 3: Run the Application
```bash
npm run dev
```

Open your browser to [http://localhost:5173](http://localhost:5173)

---

## 📦 What's Included

✅ Complete React + TypeScript project  
✅ Tailwind CSS pre-configured  
✅ All components ready to use  
✅ Production-ready code  
✅ Git-ready (.gitignore included)  

---

## 🎯 Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 🐙 Push to GitHub

```bash
# Inside the project directory
git init
git add .
git commit -m "Initial commit: React Condition Builder"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## 📝 Usage

1. **Add Rule** - Click "+ Rule" button
2. **Add Group** - Click "+ Group" for nested conditions
3. **Toggle AND/OR** - Click the operator button
4. **Edit Rule** - Select field, operator, and enter value
5. **Delete** - Click × on rules or "Delete Group" button

---

## 🛠️ Tech Stack

- **React 18** - Latest React version
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Vite** - Lightning-fast build tool

---

## 📁 Project Structure

```
react-condition-builder/
├── src/
│   ├── components/          # React components
│   ├── hooks/              # Custom hooks
│   ├── types.ts            # TypeScript types
│   ├── utils.ts            # Helper functions
│   └── index.css           # Tailwind CSS
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

## 🎨 Features

✅ Nested condition groups (unlimited depth)  
✅ AND/OR logical operators  
✅ Multiple field types (Price, Category, Rating)  
✅ Various operators (>, <, =, !=, >=, <=, contains)  
✅ Real-time validation  
✅ Live JSON preview  
✅ Responsive design  
✅ Clean, maintainable code  

---

## 💡 Example

Create this condition:
```
(Price > 100 AND Category = "Electronics") OR Rating >= 4
```

Steps:
1. Toggle root to OR
2. Add Group (for the first part)
3. Inside that group: Add Rule (Price > 100), Add Rule (Category = Electronics)
4. Back at root: Add Rule (Rating >= 4)

---

## 🆘 Troubleshooting

**Issue**: `npm install` fails  
**Solution**: Make sure you have Node.js 16+ installed

**Issue**: Port 5173 already in use  
**Solution**: Vite will automatically use the next available port

**Issue**: Tailwind styles not working  
**Solution**: Make sure `index.css` is imported in `main.tsx`

---

## 📄 License

MIT - Free to use for any purpose

---

**Need help?** Check the README.md for more detailed documentation.

**Enjoy building!** 🎉
