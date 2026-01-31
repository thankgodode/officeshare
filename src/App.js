import logo from './logo.svg';
import './App.css';
import HomeScreen from './components/HomeScreen';
import CreateServerScreen from './components/CreateServerScreen';
import JoinServerScreen from './components/JoinServerScreen';
import MainApp from './components/MainApp';
import { Outlet } from 'react-router';

function App() {
  return (
    <Outlet />
  );
}

export default App;
