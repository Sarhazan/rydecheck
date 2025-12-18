const XLSX = require('xlsx');
const path = require('path');

const files = ['בון תור 1125.xlsx', 'חורי 1125.xlsx'];
const baseDir = 'c:\\dev\\projects\\antigravity projects\\loacl automations\\rydecheck';

files.forEach(file => {
    console.log(`--- ${file} ---`);
    const workbook = XLSX.readFile(path.join(baseDir, file));
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet).slice(0, 3);
    console.log(JSON.stringify(data, null, 2));
});
