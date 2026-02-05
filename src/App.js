import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
function App() {
  const [mode, setMode] = useState('light');
  const [buttonColor, setButtonColor] = useState('dark');
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null)
    }, 1000);
  }

  function removebodycls(){
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-danger');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-success');
  }
  function toggleMode(cls) {
  removebodycls();
  document.body.classList.add('bg-' + cls);

  let textColor, modeType, buttonCol, alertmsg;

  switch (cls) {
    case 'dark':
      textColor = 'white';
      modeType = 'dark';
      buttonCol = 'light';
      alertmsg = 'Dark mode has been enabled';
      break;
    case 'light':
      textColor = 'black';
      modeType = 'light';
      buttonCol = 'dark';
      alertmsg = 'Light mode has been enabled';
      break;
    case 'danger':
      textColor = 'white';
      modeType = 'dark';
      buttonCol = 'light';
      alertmsg = 'Red theme enabled';
      break;
    case 'warning':
      textColor = 'black';
      modeType = 'light';
      buttonCol = 'dark';
      alertmsg = 'Yellow theme enabled';
      break;
    case 'success':
      textColor = 'black';
      modeType = 'light';
      buttonCol = 'dark';
      alertmsg = 'Green theme enabled';
      break;
    case 'primary':
      textColor = 'white';
      modeType = 'dark';
      buttonCol = 'light';
      alertmsg = 'Blue theme enabled';
      break;
    default:
      textColor = 'black';
      modeType = 'light';
      buttonCol = 'dark';
      alertmsg = 'Light mode enabled';
  }

  document.body.style.color = textColor;
  setMode(modeType);
  setButtonColor(buttonCol);
  showAlert(alertmsg, 'success');
}

  return (
    <>
    <Router>
    <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode} buttonColor={buttonColor} />        
    <div style={{height: '30px'}}>
          <Alert alert={alert} />
        </div>
        <Routes>
          <Route path="/about" element={
            <div className="container my-5">
              <About mode={mode} />
            </div>
          } />
          <Route path="/" element={
            <div className="container my-5">
              <TextForm showAlert={showAlert} heading="Try TextUtils - Word Counter, Character Counter, Remove extra space" buttonColor={buttonColor}/>
            </div>
          } />
          <Route path="/textutils" element={
            <div className="container my-5">
              <TextForm showAlert={showAlert} heading="Try TextUtils - Word Counter, Character Counter, Remove extra space" buttonColor={buttonColor}/>
            </div>
          }/>
        </Routes>
      </Router>
    </>
  );
}
export default App;