#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🏠 Home Page Content Updater');
console.log('============================\n');

async function updateHomeContent() {
  try {
    // Get new title
    const title = await new Promise((resolve) => {
      rl.question('Enter new title (or press Enter to keep current): ', (answer) => {
        resolve(answer.trim() || 'Research Project Portfolio');
      });
    });

    // Get new abstract
    const abstract = await new Promise((resolve) => {
      rl.question('Enter new abstract (or press Enter to keep current): ', (answer) => {
        resolve(answer.trim() || 'A creative and innovative solution to an open-ended computing problem. Explore our research journey through domain analysis, milestones, and comprehensive documentation.');
      });
    });

    // Get image filename
    const imageFilename = await new Promise((resolve) => {
      rl.question('Enter image filename (e.g., hero-image.jpg): ', (answer) => {
        resolve(answer.trim() || 'hero-image.jpg');
      });
    });

    // Get image alt text
    const imageAlt = await new Promise((resolve) => {
      rl.question('Enter image alt text: ', (answer) => {
        resolve(answer.trim() || 'Research Project Hero Image');
      });
    });

    // Get background image filename
    const backgroundImageFilename = await new Promise((resolve) => {
      rl.question('Enter background image filename (e.g., background-image.jpg): ', (answer) => {
        resolve(answer.trim() || 'background-image.jpg');
      });
    });

    // Get background image alt text
    const backgroundImageAlt = await new Promise((resolve) => {
      rl.question('Enter background image alt text: ', (answer) => {
        resolve(answer.trim() || 'Research Project Background');
      });
    });

    // Get text overlay for hero image
    const imageTextOverlay = await new Promise((resolve) => {
      rl.question('Enter text overlay for hero image: ', (answer) => {
        resolve(answer.trim() || 'Experience the ancient wisdom through cutting-edge VR technology');
      });
    });

    // Read current static-data.ts
    const dataPath = path.join(__dirname, 'data', 'static-data.ts');
    let content = fs.readFileSync(dataPath, 'utf8');

    // Update home page content
    const newHomeContent = `// Home page content data
export const homePageContent: HomePageContent = {
  id: "home-hero",
  title: "${title}",
  abstract: "${abstract}",
  hero_image_path: "/static-files/home/${imageFilename}",
  hero_image_alt: "${imageAlt}",
  background_image_path: "/static-files/home/${backgroundImageFilename}",
  background_image_alt: "${backgroundImageAlt}",
  image_text_overlay: "${imageTextOverlay}"
};`;

    // Replace the home page content section
    const homeContentRegex = /\/\/ Home page content data[\s\S]*?};/;
    content = content.replace(homeContentRegex, newHomeContent);

    // Write updated content
    fs.writeFileSync(dataPath, content, 'utf8');

    console.log('\n✅ Home page content updated successfully!');
    console.log('\n📝 Next steps:');
    console.log(`1. Upload your hero image to: public/static-files/home/${imageFilename}`);
    console.log(`2. Upload your background image to: public/static-files/home/${backgroundImageFilename}`);
    console.log('3. Run: npm run build');
    console.log('4. Run: npm run serve:node');
    console.log('\n🌐 Your updated home page will be available at: http://localhost:3000');
    console.log('\n🎨 Features added:');
    console.log('   • Background image for hero section');
    console.log('   • Text overlay on hero image');
    console.log('   • Fallback to gradient if background image missing');

  } catch (error) {
    console.error('❌ Error updating home content:', error.message);
  } finally {
    rl.close();
  }
}

updateHomeContent();
