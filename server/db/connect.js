
import fs from 'fs/promises';

export async function readCsvFile(path_csv,path_json) {
   try {
     const csvData = await fs.readFile(path_csv, 'utf8');

     
 
     const rows = csvData.split('\n');
     const headers = rows[0].split(',');
 
     const jsonArray = rows.slice(1).map(row => {
         const values = row.split(',');
         const obj = {};
         headers.forEach((header, index) => {
             obj[header] = values[index];
         });
         return obj;
     });
     await fs.writeFile(path_json, JSON.stringify(jsonArray, null, 2), 'utf8');
   } catch (err) {
    console.log(err);
    
    
   }
}

export async function readAllFile(path) {
    try {
        const data = await fs.readFile(path, 'utf8');
        return JSON.parse(data)
    } catch (err) {
        throw err;

    }
}

export async function writeAllFile(path, data) {
    try {
        const json = JSON.stringify(data, null, 2);
        await fs.writeFile(path, json);
    } catch (err) {
        throw err;
    }
}
