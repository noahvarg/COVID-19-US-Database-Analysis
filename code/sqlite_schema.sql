-- SQLite schema from the DS 220 project report.
CREATE TABLE covid_us (
    Province_State TEXT, Country_Region TEXT, Last_Update TEXT,
    Lat REAL, Long_ REAL, Confirmed INTEGER, Deaths INTEGER,
    Recovered INTEGER, Active INTEGER, FIPS INTEGER,
    Incident_Rate REAL, Total_Test_Results INTEGER,
    People_Hospitalized INTEGER, Case_Fatality_Ratio REAL,
    UID INTEGER, ISO3 TEXT, Testing_Rate REAL, Hospitalization_Rate REAL);
