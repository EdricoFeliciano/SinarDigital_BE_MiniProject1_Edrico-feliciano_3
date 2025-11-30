const validateMood = (req, res, next) => {
  const { mood, description } = req.body;

  if (!mood || !description) {
    return res.status(400).json({
      error: "mood dan description wajib diisi!"
    });
  }

  next();
};

export default validateMood;