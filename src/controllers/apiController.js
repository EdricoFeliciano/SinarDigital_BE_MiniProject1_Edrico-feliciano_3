import fs from "fs";
import path from "path";
import { generateId, formatDate } from "../utils/helpers.js";

const filePath = path.join("data", "data.json");

export const getMoodList = (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json({ moods: data });
};

export const addMood = (req, res) => {
  const { mood, description } = req.body;

  const data = JSON.parse(fs.readFileSync(filePath));

  const newMood = {
    id: generateId(),
    mood,
    description,
    date: formatDate(),
  };

  data.push(newMood);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.json({ message: "Mood added!", newMood });
};