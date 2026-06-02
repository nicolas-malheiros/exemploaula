import { useState } from 'react';
import { 
  Box, TextField, Button, MenuItem, Select, FormControl, InputLabel, 
  Card, CardContent, Typography, IconButton, Chip, Stack, Container 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({ title: '', description: '', responsible: '', priority: 'baixa' });

  const handleAddTask = () => {
    if (task.title && task.responsible) {
      setTasks([...tasks, { ...task, id: Date.now() }]);
      setTask({ title: '', description: '', responsible: '', priority: 'baixa' });
    }
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'baixa': return 'success';
      case 'média': return 'warning';
      case 'alta': return 'error';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">Gerenciador de Tarefas</Typography>
      
      {/* Form */}
      <Stack spacing={2} mb={4} component={Card} sx={{ p: 2 }}>
        <TextField label="Título" value={task.title} onChange={(e) => setTask({...task, title: e.target.value})} fullWidth />
        <TextField label="Descrição" value={task.description} onChange={(e) => setTask({...task, description: e.target.value})} fullWidth multiline rows={2} />
        <TextField label="Responsável" value={task.responsible} onChange={(e) => setTask({...task, responsible: e.target.value})} fullWidth />
        <FormControl fullWidth>
          <InputLabel>Prioridade</InputLabel>
          <Select value={task.priority} label="Prioridade" onChange={(e) => setTask({...task, priority: e.target.value})}>
            <MenuItem value="baixa">Baixa</MenuItem>
            <MenuItem value="média">Média</MenuItem>
            <MenuItem value="alta">Alta</MenuItem>
          </Select>
        </FormControl>
        <Button variant="contained" onClick={handleAddTask}>Adicionar Tarefa</Button>
      </Stack>

      {/* List */}
      <Stack spacing={2}>
        {tasks.map(t => (
          <Card key={t.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1 }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6">{t.title}</Typography>
              <Typography variant="body2" color="text.secondary">{t.description}</Typography>
              <Typography variant="caption" display="block">Responsável: {t.responsible}</Typography>
              <Chip label={t.priority} color={getPriorityColor(t.priority)} size="small" sx={{ mt: 1, textTransform: 'capitalize' }} />
            </CardContent>
            <IconButton onClick={() => handleDeleteTask(t.id)} color="error"><DeleteIcon /></IconButton>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}

export default App;
