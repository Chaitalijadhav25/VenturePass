// Controllers contain the request-handling logic for a route.
const getAllCompetitions = (req, res) => {
  // Temporary mock data is used until MongoDB is connected.
  const competitions = [
    { id: '1', title: 'Collegiate Hackathon Clash', fee: 250 },
    { id: '2', title: 'Startup Pitch Arena', fee: 199 },
  ];

  res.status(200).json({
    success: true,
    count: competitions.length,
    competitions,
  });
};

module.exports = { getAllCompetitions };
