import React, { useState } from 'react';
import { TextField, Button, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

/**
 * StatusForm - A form component for adding new statuses
 * @param {Object} props
 * @param {function} props.onAdd - Callback function(name)
 */
const StatusForm = ({ onAdd }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      return;
    }

    onAdd(name.trim());
    
    // Reset form
    setName('');
  };

  const isFormValid = name.trim().length > 0;

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2} alignItems="center">
        <TextField
          label="Status Name"
          variant="outlined"
          size="small"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Draft, Pending, Approved"
          fullWidth
        />
        
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          disabled={!isFormValid}
          onClick={handleSubmit}
          sx={{
            minWidth: '120px',
            textTransform: 'none'
          }}
        >
          Add Status
        </Button>
      </Stack>
    </form>
  );
};

export default StatusForm;
