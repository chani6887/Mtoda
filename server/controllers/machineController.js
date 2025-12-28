const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, '../data/config.json');

/**
 * Get current state machine configuration
 */
const getConfig = (req, res) => {
  try {
    // Check if config file exists
    if (!fs.existsSync(CONFIG_PATH)) {
      return res.json({
        initial: null,
        statuses: [],
        transitions: []
      });
    }

    // Read and parse config file
    const data = fs.readFileSync(CONFIG_PATH, 'utf8');
    const config = JSON.parse(data);
    
    res.json(config);
  } catch (error) {
    console.error('Error reading config:', error);
    res.status(500).json({ error: 'Failed to read configuration' });
  }
};

/**
 * Save state machine configuration
 */
const saveConfig = (req, res) => {
  try {
    const { initial, statuses, transitions } = req.body;

    // Validate request body
    if (!statuses || !Array.isArray(statuses)) {
      return res.status(400).json({ error: 'Invalid configuration format' });
    }

    const config = {
      initial: initial || null,
      statuses,
      transitions: transitions || []
    };

    // Write to file
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf8');
    
    res.json({ 
      message: 'Configuration saved successfully',
      config 
    });
  } catch (error) {
    console.error('Error saving config:', error);
    res.status(500).json({ error: 'Failed to save configuration' });
  }
};

/**
 * Reset configuration to initial empty structure
 */
const resetConfig = (req, res) => {
  try {
    const emptyConfig = {
      initial: null,
      statuses: [],
      transitions: []
    };

    fs.writeFileSync(CONFIG_PATH, JSON.stringify(emptyConfig, null, 2), 'utf8');
    
    res.json({ 
      message: 'Configuration reset successfully',
      config: emptyConfig 
    });
  } catch (error) {
    console.error('Error resetting config:', error);
    res.status(500).json({ error: 'Failed to reset configuration' });
  }
};

module.exports = {
  getConfig,
  saveConfig,
  resetConfig
};
