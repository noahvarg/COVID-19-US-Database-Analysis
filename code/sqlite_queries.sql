-- Run after importing the project dataset into covid_us.

-- Query 1: Top 10 states by confirmed cases.
SELECT Province_State, Confirmed, Deaths,
       ROUND(CAST(Deaths AS REAL)/Confirmed*100, 2) AS death_pct
FROM covid_us ORDER BY Confirmed DESC LIMIT 10;

-- Query 2: Top 10 states by case fatality ratio.
SELECT Province_State, Confirmed, Deaths, Case_Fatality_Ratio
FROM covid_us ORDER BY Case_Fatality_Ratio DESC LIMIT 10;

-- Query 3: Above-average incident rate and below-average testing rate.
SELECT Province_State, Incident_Rate, Testing_Rate, Confirmed, Deaths
FROM covid_us
WHERE Incident_Rate > (SELECT AVG(Incident_Rate) FROM covid_us)
  AND Testing_Rate < (SELECT AVG(Testing_Rate) FROM covid_us)
ORDER BY Incident_Rate DESC;
