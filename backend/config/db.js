const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Read JSON file
 */
const readJSON = (filename) => {
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error(`Error reading ${filename}:`, error.message);
    return [];
  }
};

/**
 * Write JSON file
 */
const writeJSON = (filename, data) => {
  const filePath = path.join(DATA_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error.message);
    return false;
  }
};

/**
 * Append to JSON array
 */
const appendJSON = (filename, newItem) => {
  const data = readJSON(filename);
  data.push(newItem);
  return writeJSON(filename, data);
};

/**
 * Update item in JSON array
 */
const updateJSON = (filename, id, updates) => {
  const data = readJSON(filename);
  const index = data.findIndex((item) => item.id === id);
  if (index !== -1) {
    data[index] = { ...data[index], ...updates };
    writeJSON(filename, data);
    return data[index];
  }
  return null;
};

/**
 * Delete item from JSON array
 */
const deleteJSON = (filename, id) => {
  const data = readJSON(filename);
  const filtered = data.filter((item) => item.id !== id);
  writeJSON(filename, filtered);
  return filtered.length < data.length;
};

module.exports = {
  readJSON,
  writeJSON,
  appendJSON,
  updateJSON,
  deleteJSON,
};
