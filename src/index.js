import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {  RouterProvider} from 'react-router/dom';
import { createBrowserRouter} from 'react-router';
import HomeScreen from './components/HomeScreen';
import CreateServerScreen from './components/CreateServerScreen';
import JoinServerScreen from './components/JoinServerScreen';
import MainApp from './components/MainApp';

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: HomeScreen },
      { path: "create", Component: CreateServerScreen },
      { path: "join", Component: JoinServerScreen },
      {path: "home", Component:MainApp}
    ]
  }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
