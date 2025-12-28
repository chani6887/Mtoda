import React from 'react';
import {
  Paper,
  Box,
  Typography,
  IconButton,
  Chip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

/**
 * TransitionItem - A dumb component for displaying a transition
 * @param {Object} props
 * @param {Object} props.transition - The transition object { id, name, from, to }
 * @param {function} props.onDelete - Callback for delete action
 */
const TransitionItem = ({ transition, onDelete }) => {
  const { name, from, to } = transition;

  return (
    <Paper
      sx={{
        padding: 2,
        marginBottom: 2,
        backgroundColor: '#fafafa',
        border: '1px solid #e0e0e0',
        '&:hover': {
          backgroundColor: '#f5f5f5',
          boxShadow: 2
        }
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap'
        }}
      >
        {/* Transition Name */}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 'bold',
            minWidth: '120px',
            color: 'text.primary'
          }}
        >
          {name}
        </Typography>

        {/* Flow Representation: from -> to */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            flexGrow: 1,
            minWidth: '200px'
          }}
        >
          {/* From Status */}
          <Chip
            label={from}
            size="small"
            sx={{
              backgroundColor: '#e3f2fd',
              color: '#1976d2',
              fontWeight: 'medium'
            }}
          />

          {/* Arrow Icon */}
          <ArrowForwardIcon
            sx={{
              color: 'text.secondary',
              fontSize: '1.2rem'
            }}
          />

          {/* To Status */}
          <Chip
            label={to}
            size="small"
            sx={{
              backgroundColor: '#e3f2fd',
              color: '#1976d2',
              fontWeight: 'medium'
            }}
          />
        </Box>

        {/* Delete Button */}
        <IconButton
          aria-label="delete transition"
          color="error"
          onClick={onDelete}
          size="small"
          sx={{ marginLeft: 'auto' }}
        >
          <DeleteIcon />
        </IconButton>
      </Box>
    </Paper>
  );
};

export default TransitionItem;
