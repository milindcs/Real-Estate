const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const extensions = ['.js', '.jsx', '.ts', '.tsx'];
const ignoreDirs = ['node_modules', '.git', 'dist', 'build', 'coverage'];

function removeComments(content) {
    
    
    
    
    const regex = /(".*?"|'.*?'|`[\s\S]*?`)|(\/\/.*$)|(\/\*[\s\S]*?\*\/)/gm;

    return content.replace(regex, (match, stringGroup) => {
        if (stringGroup) {
            return stringGroup; 
        }
        return ''; 
    });
}

function processFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const newContent = removeComments(content);
        if (content !== newContent) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Processed: ${filePath}`);
        }
    } catch (err) {
        console.error(`Error processing ${filePath}:`, err);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            if (!ignoreDirs.includes(file)) {
                walkDir(fullPath);
            }
        } else {
            if (extensions.includes(path.extname(file))) {
                processFile(fullPath);
            }
        }
    }
}


const targetFile = process.argv[2];

if (targetFile) {
    const fullPath = path.resolve(targetFile);
    console.log(`Targeting single file: ${fullPath}`);
    processFile(fullPath);
} else {
    console.log('Scanning directory...');
    walkDir(rootDir);
}
