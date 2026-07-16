const fs = require("fs");
const xlsx = require("xlsx");
const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "Dashboard",
    password: "Moon@0706",
    port: 5432,
});

const plantMasterFilePath = "./Plant Master in SAP (3).XLSX";

async function run() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS plant_master (
            werks VARCHAR(50) PRIMARY KEY,
            name1 VARCHAR(255),
            ort01 VARCHAR(255)
        );
    `);
    
    await pool.query('TRUNCATE TABLE plant_master;');

    const workbook = xlsx.readFile(plantMasterFilePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json(sheet);

    console.log(`Loaded ${rows.length} plant master rows from XLSX`);

    for (const r of rows) {
        const werks = String(r.WERKS || '').trim();
        const name1 = String(r.NAME1 || '').trim();
        const ort01 = String(r.ORT01 || '').trim();
        
        if (werks) {
            await pool.query(
                `INSERT INTO plant_master(werks, name1, ort01) VALUES($1, $2, $3) ON CONFLICT (werks) DO NOTHING;`,
                [werks, name1, ort01]
            );
        }
    }

    console.log("Plant Master Import Complete!");
    await pool.end();
}

run().catch(console.error);
