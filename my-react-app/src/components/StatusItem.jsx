import React from 'react';
import {
  Card,
  Box,
  Typography,
  Chip,
  IconButton,
  Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

/**
 * StatusItem - A dumb component for displaying a status with its properties
 * @param {Object} props
 * @param {string} props.name - The status name
 * @param {boolean} props.isInitial - Whether this is the initial status
 * @param {boolean} props.isOrphan - Whether this status is orphaned
 * @param {boolean} props.isFinal - Whether this is a final status
 * @param {function} props.onDelete - Callback for delete action
 * @param {function} props.onSetInitial - Callback to set as initial status
 */
const StatusItem = ({
  name,
  isInitial = false,
  isOrphan = false,
  isFinal = false,
  onDelete,
  onSetInitial
}) => {
  return (
    <Card
      sx={{
        padding: 2,
        marginBottom: 2,
        boxShadow: 2,
        '&:hover': {
          boxShadow: 4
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
        {/* Status Name */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'bold',
            flexGrow: 1,
            minWidth: '120px'
          }}
        >
          {name}
        </Typography>

        {/* Status Labels (Chips) */}
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {isInitial && (
            <Chip
              label="Initial"
              color="primary"
              size="small"
              sx={{ fontWeight: 'medium' }}
            />
          )}
          {isOrphan && (
            <Chip
              label="Orphan"
              color="warning"
              size="small"
              sx={{ fontWeight: 'medium' }}
            />
          )}
          {isFinal && (
            <Chip
              label="Final"
              color="error"
              size="small"
              sx={{ fontWeight: 'medium' }}
            />
          )}
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', marginLeft: 'auto' }}>
          <Button
            variant="outlined"
            size="small"
            onClick={onSetInitial}
            disabled={isInitial}
            sx={{ textTransform: 'none' }}
          >
            Set as Initial
          </Button>
          
          <IconButton
            aria-label="delete status"
            color="error"
            onClick={onDelete}
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </Box>
    </Card>
  );
};

export default StatusItem;
