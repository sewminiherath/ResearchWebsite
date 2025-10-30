#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('👥 Team Members Updater');
console.log('=======================\n');

async function updateTeamMembers() {
  try {
    console.log('Current team members:');
    console.log('1. Dr. Sarah Johnson - Principal Investigator');
    console.log('2. Prof. Michael Chen - Co-Principal Investigator');
    console.log('3. Dr. Emily Rodriguez - Research Associate');
    console.log('4. Dr. James Wilson - Senior Research Fellow');
    console.log('5. Ms. Lisa Thompson - Research Assistant\n');

    const teamMembers = [];

    for (let i = 1; i <= 5; i++) {
      console.log(`\n--- Team Member ${i} ---`);
      
      const name = await new Promise((resolve) => {
        rl.question(`Enter name for member ${i} (or press Enter to keep current): `, (answer) => {
          resolve(answer.trim() || (i === 1 ? 'Dr. Sarah Johnson' : i === 2 ? 'Prof. Michael Chen' : i === 3 ? 'Dr. Emily Rodriguez' : i === 4 ? 'Dr. James Wilson' : 'Ms. Lisa Thompson'));
        });
      });

      const role = await new Promise((resolve) => {
        rl.question(`Enter role for member ${i} (or press Enter to keep current): `, (answer) => {
          resolve(answer.trim() || (i === 1 ? 'Principal Investigator' : i === 2 ? 'Co-Principal Investigator' : i === 3 ? 'Research Associate' : i === 4 ? 'Senior Research Fellow' : 'Research Assistant'));
        });
      });

      const email = await new Promise((resolve) => {
        rl.question(`Enter email for member ${i} (or press Enter to keep current): `, (answer) => {
          resolve(answer.trim() || (i === 1 ? 'sarah.johnson@sliit.lk' : i === 2 ? 'michael.chen@sliit.lk' : i === 3 ? 'emily.rodriguez@sliit.lk' : i === 4 ? 'james.wilson@sliit.lk' : 'lisa.thompson@sliit.lk'));
        });
      });

      const bio = await new Promise((resolve) => {
        rl.question(`Enter bio for member ${i} (or press Enter to keep current): `, (answer) => {
          resolve(answer.trim() || (i === 1 ? 'Dr. Sarah Johnson is a leading researcher in artificial intelligence and machine learning with over 15 years of experience in healthcare applications.' : i === 2 ? 'Professor Michael Chen specializes in data science and statistical analysis, with extensive experience in medical data processing and interpretation.' : i === 3 ? 'Dr. Emily Rodriguez focuses on human-computer interaction and user experience design in healthcare technology applications.' : i === 4 ? 'Dr. James Wilson brings expertise in clinical research and medical informatics, with a focus on patient data analysis and healthcare outcomes.' : 'Lisa Thompson supports the research team with data collection, analysis, and project coordination activities.'));
        });
      });

      const imageFilename = await new Promise((resolve) => {
        rl.question(`Enter image filename for member ${i} (e.g., member-${i}.jpg): `, (answer) => {
          resolve(answer.trim() || `member-${i}.jpg`);
        });
      });

      teamMembers.push({
        id: i,
        name: name,
        role: role,
        email: email,
        bio: bio,
        image_path: `/static-files/team/${imageFilename}`,
        order_index: i,
        is_active: true
      });
    }

    // Read current static-data.ts
    const dataPath = path.join(__dirname, 'data', 'static-data.ts');
    let content = fs.readFileSync(dataPath, 'utf8');

    // Generate new team members data
    const newTeamMembers = `// Static team members data
export const staticTeamMembers: StaticTeamMember[] = [
${teamMembers.map(member => `  {
    id: ${member.id},
    name: "${member.name}",
    role: "${member.role}",
    email: "${member.email}",
    bio: "${member.bio}",
    image_path: "${member.image_path}",
    order_index: ${member.order_index},
    is_active: ${member.is_active}
  }`).join(',\n')}
];`;

    // Replace the team members section
    const teamMembersRegex = /\/\/ Static team members data[\s\S]*?];/;
    content = content.replace(teamMembersRegex, newTeamMembers);

    // Write updated content
    fs.writeFileSync(dataPath, content, 'utf8');

    console.log('\n✅ Team members updated successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Upload team member images to: public/static-files/team/');
    console.log('2. Run: npm run build');
    console.log('3. Run: npm run serve:node');
    console.log('\n🌐 Your updated About Us page will be available at: http://localhost:3000/about');

  } catch (error) {
    console.error('❌ Error updating team members:', error.message);
  } finally {
    rl.close();
  }
}

updateTeamMembers();




