const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing auth inconsistencies...\n');

const filesToCheck = [
  'src/utils/auth.ts',
  'src/middleware/auth.middleware.ts',
  'src/types/index.ts'
];

filesToCheck.forEach(filePath => {
  if (fs.existsSync(path.join(__dirname, filePath))) {
    let content = fs.readFileSync(path.join(__dirname, filePath), 'utf8');
    let changed = false;
    
    // Fix generateToken function
    if (content.includes("role: user.role")) {
      content = content.replace(/role: user\.role/g, "userType: user.userType");
      changed = true;
    }
    
    // Fix JWT payload
    if (content.includes('role:') && content.includes("'jobSeeker'") && content.includes("'jobCreator'")) {
      content = content.replace(/role: ['"](jobSeeker|jobCreator)['"]/g, 'userType: "$1"');
      changed = true;
    }
    
    // Fix interface definitions
    if (content.includes('role?: string;') || content.includes('role: string;')) {
      content = content.replace(/role\??: string;/g, 'userType: "jobSeeker" | "jobCreator";');
      changed = true;
    }
    
    if (changed) {
      fs.writeFileSync(path.join(__dirname, filePath), content);
      console.log(`✅ Fixed ${filePath}`);
    } else {
      console.log(`✅ ${filePath} is OK`);
    }
  } else {
    console.log(`❌ ${filePath} not found`);
  }
});

console.log('\n🎉 Auth inconsistencies fixed!');