const fs = require("fs");
const csv = require("csv-parser");
const { Pool } = require("pg");

// Please update the database name and password below
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "Dashboard",
    password: "Moon@0706",
    port: 5432,
});

const rows = [];

fs.createReadStream("./FACT_QUALITY_MATERIAL_MOVEMENT_merged.csv")
    .pipe(csv())
    .on("data", (row) => rows.push(row))
    .on("end", async () => {
        console.log(`Loaded ${rows.length} rows`);

        await pool.query(`CREATE SCHEMA IF NOT EXISTS jspl_prod;`);
        await pool.query(`
        CREATE TABLE IF NOT EXISTS jspl_prod.FACT_QUALITY_MATERIAL_MOVEMENT (
            MOVEMENT_TYPE                    TEXT NULL,
            MATERIAL_KEY                     TEXT NULL,
            MATERIAL_DOC_NO                  TEXT NULL,
            MATERIAL_DOC_YEAR                TEXT NULL,
            BATCH_ID_KEY                     TEXT NULL,
            QUANTITY                         NUMERIC(38,2) NULL,
            UNIT_OF_ENTRY                    TEXT NULL,
            AMOUNT_IN_LC                     NUMERIC(38,2) NULL,
            SENDER_STORAGE_LOCATION_KEY      TEXT NULL,
            SENDER_PLANT_KEY                 TEXT NULL,
            SENDER_PLANT_NAME                TEXT NULL,
            RECEIVING_STORAGE_LOCATION_KEY   TEXT NULL,
            RECEIVING_PLANT_KEY              TEXT NULL,
            RECEIVING_PLANT_NAME             TEXT NULL,
            POSTING_DATE_KEY                 TEXT NULL,
            ENTRY_DATE_KEY                   TEXT NULL,
            ENTRY_TIME                       TEXT NULL,
            USERNAME                         TEXT NULL,
            SALES_ORDER_KEY                  TEXT NULL,
            SALES_ORDER_ITEM                 TEXT NULL,
            QTY_TRANSACTION                  VARCHAR(510) NULL,
            PRODUCTION_ORDER_NO              VARCHAR(255) NULL,
            NET_WEIGHT                       NUMERIC(10,2) NULL,
            UNIT_OF_MEASUREMENT              VARCHAR(10) NULL,
            BASE_UNIT_OF_MEASURE             VARCHAR(10) NULL,
            QTY_IN_UNIT_OF_ENTRY             NUMERIC(18,2) NULL,
            PURCHASE_ORDER                   VARCHAR(50) NULL,
            PURCHASE_ORDER_ITEM              VARCHAR(50) NULL
        );
        `);

        for (const r of rows) {
            await pool.query(
                `
        INSERT INTO jspl_prod.FACT_QUALITY_MATERIAL_MOVEMENT(
          MOVEMENT_TYPE,
          MATERIAL_KEY,
          MATERIAL_DOC_NO,
          MATERIAL_DOC_YEAR,
          BATCH_ID_KEY,
          QUANTITY,
          UNIT_OF_ENTRY,
          AMOUNT_IN_LC,
          SENDER_STORAGE_LOCATION_KEY,
          SENDER_PLANT_KEY,
          SENDER_PLANT_NAME,
          RECEIVING_STORAGE_LOCATION_KEY,
          RECEIVING_PLANT_KEY,
          RECEIVING_PLANT_NAME,
          POSTING_DATE_KEY,
          ENTRY_DATE_KEY,
          ENTRY_TIME,
          USERNAME,
          SALES_ORDER_KEY,
          SALES_ORDER_ITEM,
          QTY_TRANSACTION,
          PRODUCTION_ORDER_NO,
          NET_WEIGHT,
          UNIT_OF_MEASUREMENT,
          BASE_UNIT_OF_MEASURE,
          QTY_IN_UNIT_OF_ENTRY,
          PURCHASE_ORDER,
          PURCHASE_ORDER_ITEM
        )
        VALUES(
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
          $11,$12,$13,$14,$15,$16,$17,$18,
          $19,$20,$21,$22,$23,$24,$25,$26,
          $27,$28
        )
        `,
                [
                    r.MOVEMENT_TYPE,
                    r.MATERIAL_KEY,
                    r.MATERIAL_DOC_NO,
                    r.MATERIAL_DOC_YEAR,
                    r.BATCH_ID_KEY,
                    r.QUANTITY,
                    r.UNIT_OF_ENTRY,
                    r.AMOUNT_IN_LC,
                    r.SENDER_STORAGE_LOCATION_KEY,
                    r.SENDER_PLANT_KEY,
                    r.SENDER_PLANT_NAME,
                    r.RECEIVING_STORAGE_LOCATION_KEY,
                    r.RECEIVING_PLANT_KEY,
                    r.RECEIVING_PLANT_NAME,
                    r.POSTING_DATE_KEY,
                    r.ENTRY_DATE_KEY,
                    r.ENTRY_TIME,
                    r.USERNAME,
                    r.SALES_ORDER_KEY,
                    r.SALES_ORDER_ITEM,
                    r.QTY_TRANSACTION,
                    r.PRODUCTION_ORDER_NO,
                    r.NET_WEIGHT,
                    r.UNIT_OF_MEASUREMENT,
                    r.BASE_UNIT_OF_MEASURE,
                    r.QTY_IN_UNIT_OF_ENTRY,
                    r.PURCHASE_ORDER,
                    r.PURCHASE_ORDER_ITEM,
                ]
            );
        }

        console.log("Import Complete!");
        await pool.end();
    });