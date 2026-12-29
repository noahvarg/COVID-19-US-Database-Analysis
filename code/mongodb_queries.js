// Run in mongosh after importing the project data into covid_analysis.covid_us.
// The original aggregation pipelines are wrapped in printjson to display results.
const covidDb = db.getSiblingDB("covid_analysis");

// Query 1: Top 10 states by confirmed cases.
printjson(covidDb.covid_us.aggregate([
  { $project: {
      Province_State: 1, Confirmed: 1, Deaths: 1,
      death_pct: { $round: [{ $multiply: [{ $divide: [
          "$Deaths", "$Confirmed"] }, 100] }, 2] }
  }},
  { $sort: { Confirmed: -1 } },
  { $limit: 10 }]).toArray());

// Query 2: Top 10 states by case fatality ratio.
printjson(covidDb.covid_us.aggregate([
  { $project: {
      Province_State: 1, Confirmed: 1,
      Deaths: 1, Case_Fatality_Ratio: 1
  }},
  { $sort: { Case_Fatality_Ratio: -1 } },
  { $limit: 10 }]).toArray());

// Query 3: Above-average incident rate and below-average testing rate.
// Step 1: compute national averages
const stats = covidDb.covid_us.aggregate([
  { $group: { _id: null,
      avgI: { $avg: '$Incident_Rate' },
      avgT: { $avg: '$Testing_Rate' }
  }}]).toArray()[0];

// Step 2: filter documents against those averages
printjson(covidDb.covid_us.aggregate([
  { $match: { $expr: { $and: [
      { $gt: ['$Incident_Rate', stats.avgI] },
      { $lt: ['$Testing_Rate', stats.avgT] }
  ]}}},
  { $project: { Province_State: 1, Incident_Rate: 1,
      Testing_Rate: 1, Confirmed: 1, Deaths: 1 } },
  { $sort: { Incident_Rate: -1 } }]).toArray());
