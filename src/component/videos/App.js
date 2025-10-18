import react from 'react';
import slack from './component/images/slack-logo.png';
import down from './component/images/arrow-down-sign-to-navigate.png';
import search from './component/images/search.png';
import happens from './component/images/';
import './App.css';

function App() {
  return (
    <>
    <div className='dashboard'>
      <div className='header-container'>
        <div className='container1'>
          <img src={slack} className='logo'/>
        </div>
        <div className='container2'>
          <div className='navigate'>
            <a>Features <img src={down}  className='down'/></a>
            <a>Solutions <img src={down}  className='down'/></a>
            <a>Enterprise <img src={down}  className='down'/></a>
            <a>Resources <img src={down}  className='down'/></a>
            <a>Pricing </a>
          </div>
        </div>
        <div className='container3'>
          <div className='navigate'>
            <img src={search} className='search' />
            <p>Sign in</p>
            <button className='butt1'>TALK TO SALES</button>
            <button className='butt2'>GET STARTED</button>
          </div>
        </div>
      </div>
      <div className='happy'>
        <video className='videoTag' autoPlay loop muted>
    <source src={happens} type='video/mp4' />
</video>
      </div>
    </div>
    </>
  );
}

export default App;
