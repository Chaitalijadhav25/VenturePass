// Controllers contain the request-handling logic for a route.
const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'VenturePass backend is running',
  });
};

module.exports = { getHealth };
