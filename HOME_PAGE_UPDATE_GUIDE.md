# 🏠 Home Page Update Guide

This guide will help you add your custom image and abstract to the home page.

## 📋 **Step-by-Step Instructions**

### **Method 1: Using the Update Script (Recommended)**

1. **Run the update script:**
   ```bash
   npm run update-home
   ```

2. **Follow the prompts:**
   - Enter your new title (or press Enter to keep current)
   - Enter your new abstract (or press Enter to keep current)
   - Enter your image filename (e.g., `my-hero-image.jpg`)
   - Enter image alt text for accessibility

3. **Upload your image:**
   - Copy your image file to: `public/static-files/home/`
   - Make sure the filename matches what you entered in step 2

4. **Build and serve:**
   ```bash
   npm run build
   npm run serve:node
   ```

### **Method 2: Manual Update**

1. **Upload your image:**
   - Copy your image file to: `public/static-files/home/`
   - Note the filename (e.g., `my-hero-image.jpg`)

2. **Edit the data file:**
   - Open: `data/static-data.ts`
   - Find the `homePageContent` object (around line 255)
   - Update the following fields:
     ```typescript
     export const homePageContent: HomePageContent = {
       id: "home-hero",
       title: "Your New Title Here",
       abstract: "Your new abstract text here...",
       hero_image_path: "/static-files/home/your-image-filename.jpg",
       hero_image_alt: "Your image description for accessibility"
     };
     ```

3. **Build and serve:**
   ```bash
   npm run build
   npm run serve:node
   ```

## 🖼️ **Image Requirements**

- **Format:** JPG, PNG, or WebP
- **Size:** Recommended 800x800px or larger (square aspect ratio works best)
- **Location:** `public/static-files/home/`
- **Naming:** Use descriptive names without spaces (e.g., `research-hero.jpg`)

## 📝 **Content Guidelines**

### **Title:**
- Keep it concise and impactful
- 2-6 words work best
- Examples: "AI Research Project", "VR Innovation Study"

### **Abstract:**
- 1-3 sentences describing your project
- Focus on the main goal and impact
- Keep it under 200 characters for best display
- Examples:
  - "An innovative VR meditation experience combining cultural heritage with modern wellness technology."
  - "Advanced machine learning solutions for healthcare data analysis and patient care optimization."

## 🔧 **Troubleshooting**

### **Image not showing:**
- Check the filename matches exactly (case-sensitive)
- Ensure the image is in `public/static-files/home/`
- Verify the path in `static-data.ts` starts with `/static-files/home/`

### **Content not updating:**
- Make sure you ran `npm run build` after making changes
- Restart the server with `npm run serve:node`
- Clear your browser cache (Ctrl+F5)

### **Build errors:**
- Check for typos in the `static-data.ts` file
- Ensure all quotes are properly closed
- Verify the image file exists

## 📁 **File Structure**

```
public/static-files/home/
├── README.md
└── your-hero-image.jpg  ← Your image goes here

data/
└── static-data.ts  ← Update homePageContent here
```

## 🌐 **Viewing Your Changes**

After updating and building:
1. Visit: http://localhost:3000
2. Your new title, abstract, and image should appear in the hero section
3. The image will be displayed in the right side of the hero area

## 💡 **Tips**

- **Test with a placeholder image first** to ensure everything works
- **Use high-quality images** for the best visual impact
- **Keep abstracts concise** - they should fit in 2-3 lines
- **Consider the color scheme** - your image should work well with the red gradient background

## 🆘 **Need Help?**

If you encounter any issues:
1. Check the console for error messages
2. Verify all file paths are correct
3. Ensure the image file is not corrupted
4. Try rebuilding the project from scratch

---

**Ready to update your home page? Run `npm run update-home` to get started!** 🚀




