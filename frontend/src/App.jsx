import { useState } from 'react';
import { Box, TextField, Typography } from '@mui/material';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');

  const val1 = Number(num1) || 0;
  const val2 = Number(num2) || 0;
  const sum = val1 + val2;

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      gap={2}
    >
      <TextField
        type="number"
        label="Number 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        sx={{ width: 150 }}
      />
      <Typography variant="h4">+</Typography>
      <TextField
        type="number"
        label="Number 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        sx={{ width: 150 }}
      />
      <Typography variant="h4">=</Typography>
      <Typography variant="h4">{sum}</Typography>
    </Box>
  );
}

export default App;
