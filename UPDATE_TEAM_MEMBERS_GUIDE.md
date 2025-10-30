# 👥 Team Members Update Guide

This guide will help you update the team member details on the About Us page.

## 📋 **Step-by-Step Instructions**

### **Method 1: Using the Update Script (Recommended)**

1. **Run the update script:**
   ```bash
   npm run update-team
   ```

2. **Follow the prompts for each team member:**
   - Enter name (or press Enter to keep current)
   - Enter role (or press Enter to keep current)
   - Enter email (or press Enter to keep current)
   - Enter bio (or press Enter to keep current)
   - Enter image filename (e.g., `member-1.jpg`)

3. **Upload team member images:**
   - Copy your team member photos to: `public/static-files/team/`
   - Use the filenames you specified in step 2

4. **Build and serve:**
   ```bash
   npm run build
   npm run serve:node
   ```

### **Method 2: Manual Update**

1. **Upload team images:**
   - Copy team member photos to: `public/static-files/team/`
   - Note the filenames (e.g., `member-1.jpg`, `member-2.jpg`)

2. **Edit the data file:**
   - Open: `data/static-data.ts`
   - Find the `staticTeamMembers` array (around line 110)
   - Update each team member object:
     ```typescript
     {
       id: 1,
       name: "Your Team Member Name",
       role: "Their Role",
       email: "their.email@sliit.lk",
       bio: "Their bio description...",
       image_path: "/static-files/team/their-photo.jpg",
       order_index: 1,
       is_active: true
     }
     ```

3. **Build and serve:**
   ```bash
   npm run build
   npm run serve:node
   ```

## 🖼️ **Image Requirements**

- **Format:** JPG, PNG, or WebP
- **Size:** Recommended 400x400px or larger (square aspect ratio works best)
- **Location:** `public/static-files/team/`
- **Naming:** Use descriptive names (e.g., `member-1.jpg`, `dr-johnson.jpg`)

## 📝 **Content Guidelines**

### **Name:**
- Use full names with appropriate titles (Dr., Prof., etc.)
- Examples: "Dr. Sarah Johnson", "Prof. Michael Chen"

### **Role:**
- Be specific about their position
- Examples: "Principal Investigator", "Research Associate", "Project Manager"

### **Email:**
- Use institutional email addresses
- Format: `firstname.lastname@sliit.lk`

### **Bio:**
- 1-2 sentences describing their expertise
- Focus on relevant experience and qualifications
- Keep it professional and concise
- Examples:
  - "Dr. Sarah Johnson is a leading researcher in artificial intelligence and machine learning with over 15 years of experience in healthcare applications."
  - "Professor Michael Chen specializes in data science and statistical analysis, with extensive experience in medical data processing and interpretation."

## 🔧 **Troubleshooting**

### **Images not showing:**
- Check the filename matches exactly (case-sensitive)
- Ensure the image is in `public/static-files/team/`
- Verify the path in `static-data.ts` starts with `/static-files/team/`

### **Content not updating:**
- Make sure you ran `npm run build` after making changes
- Restart the server with `npm run serve:node`
- Clear your browser cache (Ctrl+F5)

### **Build errors:**
- Check for typos in the `static-data.ts` file
- Ensure all quotes are properly closed
- Verify the image files exist

## 📁 **File Structure**

```
public/static-files/team/
├── member-1.jpg
├── member-2.jpg
├── member-3.jpg
├── member-4.jpg
└── member-5.jpg

data/
└── static-data.ts  ← Update staticTeamMembers here
```

## 🌐 **Viewing Your Changes**

After updating and building:
1. Visit: http://localhost:3000/about
2. Your new team member details should appear
3. Team member photos should display properly

## 💡 **Tips**

- **Test with placeholder images first** to ensure everything works
- **Use high-quality photos** for the best visual impact
- **Keep bios concise** - they should fit in 2-3 lines
- **Consider the layout** - square images work best for the team grid

## 🆘 **Need Help?**

If you encounter any issues:
1. Check the console for error messages
2. Verify all file paths are correct
3. Ensure the image files are not corrupted
4. Try rebuilding the project from scratch

---

**Ready to update your team members? Run `npm run update-team` to get started!** 🚀




