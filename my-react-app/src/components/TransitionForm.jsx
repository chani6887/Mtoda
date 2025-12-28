import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Stack
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

/**
 * TransitionForm - A form component for adding new transitions
 * @param {Object} props
 * @param {string[]} props.statuses - Array of status names to populate dropdowns
 * @param {function} props.onAdd - Callback function(name, from, to)
 */
const TransitionForm = ({ statuses, onAdd }) => {
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim() || !from || !to) {
      return;
    }

    onAdd(name.trim(), from, to);
    
    // Reset form
    setName('');
    setFrom('');
    setTo('');
  };

  const isFormValid = name.trim() && from && to;

  return (
    <Paper
      sx={{
        padding: 3,
        marginBottom: 3,
        backgroundColor: '#fafafa'
      }}
    >
      <form onSubmit={handleSubmit}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems="center"
        >
          {/* Transition Name Field */}
          <TextField
            label="Transition Name"
            variant="outlined"
            size="small"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Submit, Approve"
            sx={{ flexGrow: 1, minWidth: '200px' }}
          />

          {/* From Status Select */}
          <FormControl size="small" sx={{ minWidth: '150px' }}>
            <InputLabel id="from-status-label">From Status</InputLabel>
            <Select
              labelId="from-status-label"
              id="from-status-select"
              value={from}
              label="From Status"
              onChange={(e) => setFrom(e.target.value)}
            >
              <MenuItem value="">
                <em>Select status</em>
              </MenuItem>
              {statuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* To Status Select */}
          <FormControl size="small" sx={{ minWidth: '150px' }}>
            <InputLabel id="to-status-label">To Status</InputLabel>
            <Select
              labelId="to-status-label"
              id="to-status-select"
              value={to}
              label="To Status"
              onChange={(e) => setTo(e.target.value)}
            >
              <MenuItem value="">
                <em>Select status</em>
              </MenuItem>
              {statuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Add Button */}
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            disabled={!isFormValid}
            onClick={handleSubmit}
            sx={{
              minWidth: '140px',
              textTransform: 'none'
            }}
          >
            Add Transition
          </Button>
        </Stack>
      </form>
    </Paper>
  );
};

export default TransitionForm;
