// Find the duplicate Invoice ids using array.

const startRunningTime = Date.now();

const fs = require('fs');
const path = require("path");

const dataSet = path.resolve(__dirname, "dataset");
const files = fs.readdirSync(dataSet);
const totalFiles = files.length;
console.log(`Total files to process >>>>> ${totalFiles}`);

let fileCount = 0;
let invoices = [];

// process the files
files.forEach((file) => {
    fileCount++; // update count to check if files are processed

    if(file.endsWith(".json")){
        console.log(`reading file >>>>> ${file}`);
        const data = fs.readFileSync(dataSet +"/"+ file, 'utf-8');
        const json = JSON.parse(data);

        for (j in json){
            const obj = json[j];
            const invoiceId = obj.invoiceId;
            invoices.push(invoiceId);
        }
    }else{
        console.log(`Ignoring file ${file}`);
    }

    // check if all the files are processed
    if(totalFiles === fileCount){
        // all the files are processed
        console.log(`all files processed >>>> ${fileCount}`);

        const totalRecords = invoices.length;
        const totalRecordsUnique = new Set(invoices).size;
        const totalDuplicates = totalRecords - totalRecordsUnique;

        console.log(`Total records: ${totalRecords}`);
        console.log(`Total records (unique): ${totalRecordsUnique}`);
        console.log(`Total duplicates: ${totalDuplicates}`);

        // Find duplicates using indexOf
        const duplicates = invoices.filter((item, index) => invoices.indexOf(item) !== index);
        console.log(truncateArray(duplicates));

        const endRunningTime = Date.now();
        const totalRunningTime = endRunningTime - startRunningTime
        console.log(`Time Taken: ${formatDuration(totalRunningTime)}`);

        process.exit(0);
    }else{
        console.log(`files processed >>>>>> ${fileCount}`);
    }
});
 
function formatDuration(ms) {
    const milliseconds = ms % 1000;
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor(ms / (1000 * 60 * 60));

    return `${hours}h ${minutes}m ${seconds}s ${milliseconds}ms`;
}

function truncateArray(arr, head = 5, tail = 5) {
    const total = arr.length;
    if (total <= head + tail) {
        return arr;
    }

    const start = arr.slice(0, head);
    const end = arr.slice(-tail);
    return [...start, `... ${total - head - tail} more items ...`, ...end];
}