import { DarkModeProvider } from './contexts/DarkModeContext';
import { MainApp } from './pages/MainApp';

function App() {
  return (
    <DarkModeProvider>
      <MainApp />
    </DarkModeProvider>
  );
}

export default App;
