import React from 'react';
import { Container, Typography, Box, Grid, Paper, Divider, Button } from '@mui/material';
import { useStateMachine } from './features/state-machine/hooks/useStateMachine'; 
import StatusItem from './components/StatusItem';
import TransitionItem from './components/TransitionItem';
import StatusForm from './components/StatusForm';
import TransitionForm from './components/TransitionForm';
import { useEffect } from 'react';

function App() {
  const {
    statuses,
    transitions,
    initialStatus,
    addStatus,
    deleteStatus,
    addTransition,
    deleteTransition,
    setInitialStatus,
    getStatusLabels,
    resetConfig
  } = useStateMachine();


  const exportConfig = () => {
  const configuration = {
    initial: initialStatus,
    statuses: statuses.map(name => ({
      name,
      ...getStatusLabels(name)
    })),
    transitions: transitions.map(t => ({
      name: t.name,
      from: t.from,
      to: t.to
    }))
  };

  console.log("--- State Machine Configuration Export ---");
  console.log(JSON.stringify(configuration, null, 2));
  alert("Configuration exported to browser console (F12)!");
};

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
        State Machine Designer
      </Typography>
      
      <Button 
  variant="contained" 
  color="error" 
  size="large" 
  onClick={() => {
    if(window.confirm("Are you sure you want to reset EVERYTHING?")) {
      resetConfig(); // הפונקציה כבר קיימת ב-Hook שלך!
    }
  }}
  sx={{ mt: 2, fontWeight: 'bold' }}
>
  RESET CONFIGURATION
</Button>

      <Grid container spacing={4}>
        {/* צד שמאל: טפסים וניהול סטטוסים */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, mb: 3, elevation: 3 }}>
            <Typography variant="h5" gutterBottom>Add New Status</Typography>
            <StatusForm onAdd={addStatus} />
          </Paper>

          <Typography variant="h5" sx={{ mb: 2 }}>Statuses</Typography>
          {statuses.length === 0 && (
            <Typography color="textSecondary">No statuses added yet. Start by adding one above.</Typography>
          )}
          {statuses.map((statusName) => {
            const labels = getStatusLabels(statusName);
            return (
              <StatusItem
                key={statusName}
                name={statusName}
                isInitial={labels.isInitial}
                isOrphan={labels.isOrphan}
                isFinal={labels.isFinal}
                onDelete={() => deleteStatus(statusName)}
                onSetInitial={() => setInitialStatus(statusName)}
              />
            );
          })}
        </Grid>

        {/* צד ימין: יצירת מעברים ורשימת מעברים */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, mb: 3, elevation: 3, backgroundColor: '#f5f5f5' }}>
            <Typography variant="h5" gutterBottom>Create Transition</Typography>
            <TransitionForm statuses={statuses} onAdd={addTransition} />
          </Paper>

          <Typography variant="h5" sx={{ mb: 2 }}>Transitions Flow</Typography>
          <Divider sx={{ mb: 2 }} />
          
          {transitions.length === 0 && (
            <Typography color="textSecondary">No transitions created. Connect your statuses!</Typography>
          )}
          
          {transitions.map((t) => (
            <TransitionItem
              key={t.id}
              transition={t}
              onDelete={() => deleteTransition(t.id)}
            />
          ))}
        </Grid>
      </Grid>

      <Box sx={{ mt: 6, textAlign: 'center', pb: 4 }}>
  <Divider sx={{ mb: 4 }} />
  <Typography variant="h6" gutterBottom color="textSecondary">
    Finalize Machine Design
  </Typography>
  <Button 
    variant="contained" 
    color="success" 
    size="large" 
    onClick={exportConfig}
    disabled={statuses.length === 0}
    sx={{ 
      px: 6, 
      py: 1.5, 
      fontWeight: 'bold', 
      fontSize: '1rem',
      textTransform: 'none' // שומר על הכיתוב בפורמט רגיל ולא רק אותיות גדולות
    }}
  >
    Export Configuration (JSON)
  </Button>
</Box>
    </Container>
  );
}

export default App;

