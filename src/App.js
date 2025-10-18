import React from 'react';
import 'animate.css';
import YouTube from 'react-youtube';
import { useState, useEffect } from 'react';
import { Stage, Layer, Arc, Rect, Circle, Text } from 'react-konva';
import CountUp from 'react-countup';
import slack from './component/images/slack-logo.png';
import down from './component/images/arrow-down-sign-to-navigate.png';
import search from './component/images/search.png';
import happens from './component/videos/hp-headline@2x.mp4';
import bigvid from './component/videos/hero@2x.webm';
import arrow from './component/images/right-arrow.png';
import gm from './component/images/logo-gm.png';
import openai from './component/images/logo-openai.png';
import target from './component/images/logo-target.png';
import paramount from './component/images/logo-paramount.png';
import stripe from './component/images/logo-stripe.png';
import ibm from './component/images/logo-ibm.png';
import Header from './component/header/header.js';
import hifive from './component/images/hi-5.png';
import cloud from './component/images/cloud.png';
import flash from './component/images/flash.png';
import star from './component/images/night.png'
import note from './component/images/notes.png';
import short from './component/videos/slack-short.webm';
import create from './component/videos/creating.webm';
import best from './component/images/best.png';
import easiest from'./component/images/easiest.png';
import highest from './component/images/highest.png';
import leader from './component/images/leader.png';
import dream from './component/images/dream.png';
import unlock from './component/images/unlock.jpg';
import agent from './component/images/agent.jpg';
import replace from './component/images/right-arrow.png';
import globe from './component/images/globe.png';
import linkey from './component/images/linkedin.png';
import inst from './component/images/instagram.png';
import facey from './component/images/facebook-messenger.png';
import twit from './component/images/twitter (1).png';
import tube from './component/images/youtube.png';
import tik from './component/images/tik-tok.png';
import logs from './component/images/logo-slack.svg';
import './App.css';

const CountingNumber = ({ targetNumber }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === targetNumber) {
      return;
    }

    const intervalId = setInterval(() => {
      setCount(prevCount => {
        if (prevCount + 1 > targetNumber) {
          clearInterval(intervalId);
          return prevCount;
        }
        return prevCount + 7;
      });
    }, 20); 
    
    return () => clearInterval(intervalId);
  }, [count, targetNumber]); 

  return (
    <div className="counting-number-container">
      <span className="counting-number">{count}</span>
    </div>
  );
};

function App() {
  return (
    <div>
    <div className='dashboard'>
      <div className='header-container'>
        <div className='head-contain'>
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
      </div>
      <div className='happy'>
        <div className='happy1'>
          <video className='videoTag' autoPlay muted>
    <source src={happens} type='video/mp4' />
</video>
        </div>
      </div>
      <div className='share'>
        <div className='discuss'>
          <p className='para'>Share it. Discuss it. Get it done. Side-by-side with AI agents.</p>
        </div>
      </div>
      <div className='button-contain'>
        <button className='button1'>GET STARTED</button>
        <button className='button2'>FIND YOUR PLAN<img src={arrow} className='point' /></button>
      </div>
      <div className='logos'>
        <div className='logo-contain'>
          <img src={gm} className='logs' />
          <img src={openai} className='logs1' />
          <img src={target} className='logs' />
          <img src={paramount} className='logs1' />
          <img src={stripe} className='logs1' />
          <img src={ibm} className='logs1' />
        </div>
      </div>
    </div>
    <div className='big-vid'>
      <div className='vid-contain'>
        <video className='vidTag' autoPlay loop muted>
    <source src={bigvid} type='video/mp4' />
    </video>
      </div>
    </div>
     <div className='arch'></div>
     <div className='under-arc'>
      <div className='bind'>
        <div className='inside-bind'>
          <h1>Bring your people, projects, apps,<br /> and AI agents together.</h1>
        </div>
      </div>
      <div className='blur'>
        <div className='text'>
          <p>Team discussing work in the Slack app</p>
        </div>
        <div className='text-img'>
          <p><img src={hifive} className='ping'/>  COLLABORATION</p>
          <p><img src={note} className='ping' />  PROJECT MANAGEMENT</p>
          <p><img src={flash} className='ping' />  INTEGRATIONS</p>
          <p><img src={star} className='ping' />  SLACK AI</p>
          <p><img src={cloud} className='ping' />  AGENTFORCE</p>
        </div>
      </div>
      <div className='moves'>
        <div className='commune'>
          <div className='inside-commune'>
            <div className='inside-commune1'>
              <p><img src={hifive} className='ping'/>COLLABORATION</p>
              <h1>Communicate in countless ways from one place.</h1>
              <p>Slack is built for bringing people and information together. Type things out. Talk things out. Invite external organizations into the conversation.</p>
              <div className='percentage'>
                <div className='percent1'>
                  <h1 style={{color: "purple"}}>80%</h1>
                </div>
                <div className='percent2'>
                  <p>of the Fortune 100 use Slack Connect to work with partners and customers<sup>1</sup></p>
                </div>
              </div>
            </div>
            <div className='inside-commune2'>
              <div className='shape'></div>
              <video className='videoPlay' autoPlay loop tabIndex={0} muted playsInline>
    <source src={short} type='video/mp4' />
</video>
            </div>
          </div>
        </div>
        <div className='inside-commune1' style={{marginLeft: "140px"}}>
              <p><img src={note} className='ping' />PROJECT MANAGEMENT</p>
              <h1>Manage projects and move work forward faster.</h1>
              <p>Prioritize tasks, share ideas, and stay aligned. Slack brings every piece of your project together from start to finish.</p>
              <div className='percentage'>
                <div className='percent1'>
                  <h1 style={{color: "purple"}}>47%</h1>
                </div>
                <div className='percent2'>
                  <p>increase in productivity for teams using Slack<sup>2</sup></p>
                </div>
              </div>
            </div>
            <div className='inside-commune1' style={{marginLeft: "140px"}}>
              <p><img src={flash} className='ping' />INTEGRATIONS</p>
              <h1>Tap into the tools you already use.</h1>
              <p>Over 2,600 apps are ready to connect in Slack so you can automate everyday tasks in the flow of work, and save your team precious time.</p>
              <div className='percentage'>
                <div className='percent1'>
                  <h1 style={{color: "purple"}}>35%</h1>
                </div>
                <div className='percent2'>
                  <p>increase in time saved due to automation for Slack users<sup>3</sup></p>
                </div>
              </div>
            </div>
            <div className='inside-commune1' style={{marginLeft: "140px"}}>
              <p><img src={star} className='ping' />SLACK AI</p>
              <h1>Do more with AI that works where you do.</h1>
              <p>Search your entire company history for answers, instantly catch up on conversations, and get daily recaps of messages missed.</p>
              <div className='percentage'>
                <div className='percent1'>
                  <h1 style={{color: "purple", fontSize: "25.3px"}}>97 min</h1>
                </div>
                <div className='percent2'>
                  <p>average time users can save weekly with Slack AI<sup>4</sup></p>
                </div>
              </div>
            </div>
      </div>
      <div className='stalk'>
        <div className='inside-stalk'>
          <div className='slack1'>
            <div className='update'>
              <p><img src={cloud} className='ping' />  AGENTFORCE IN SLACK</p>
              <h1>There’s an AI agent for everyone in Slack.</h1>
              <p style={{fontSize: "20px"}}>Update sales proposals, set team reminders, resolve IT issues, and so much more with always-on, action-taking AI agents in Slack.</p>
              <p style={{color: "#1264a3"}}>Learn more <img src={arrow} className='point' /></p>
            </div>
          </div>
          <div className='slack2'>
            <div className='slac'>
            <video className='viddie' autoPlay loop muted>
    <source src={create} type='video/mp4' />
    </video>
    </div>
          </div>
        </div>
      </div>
      <div className='innovate'>
        <div className='innovate1'>
          <h1 style={{fontSize: "60px"}}>The most innovative companies run their      business in Slack.</h1>
        </div>
      </div>
      <div className='vids'>
        <div className='vid-contain'>
          <div className='div-card1'></div>
          <div className='div-card2'></div>
          <div className='div-card3'></div>
          <div className='div-card4'></div>
        </div>
      </div>
      <div className='under-vid'>
        <div className='button-contain'>
        <button className='button1'> GET STARTED</button>
        <button className='button2'> FIND YOUR PLAN</button>
      </div>
      </div>
      <div className='upcurve'>
        <div className='upcurve1'></div>
      </div>
      <div className='under-up'>
        <div className='grow'>
          <div className='grow1'>
            <h1>We’re in the business of growing businesses.</h1>
          </div>
        </div>
        <div className='counts'>
          <div className='counts1'>
            <div className='users1'>
              <div className='numb1'>
        <div className='numb11'>
          <h1><CountingNumber targetNumber={90} /></h1>
        </div>
        <div className='numb12'><h1>%</h1></div>
      </div>
      <div className='numb2'>
        <p>of users say Slack helps them stay more connected<sup>5</sup></p>
      </div>
            </div>
            <div className='users2'>
              <div className='numb1'>
        <div className='numb11'>
          <h1><CountingNumber targetNumber={43} /></h1>
        </div>
      </div>
      <div className='numb2'>
        <p>The average number of apps used by teams in Slack<sup>3</sup></p>
      </div>
            </div>
            <div className='users3'>
              <div className='numb1'>
        <div className='numb11'>
          <h1><CountingNumber targetNumber={87} /></h1>
        </div>
        <div className='numb12'><h1>%</h1></div>
      </div>
      <div className='numb2'>
        <p>of users say Slack helps them collaborate more efficiently<sup>5</sup></p>
      </div>
            </div>
          </div>
        </div>
      </div>
      <div className='millions'>
        <div className='millions1'>
          <div className='inside-millions1'>
            <h1>Millions of people love to work in Slack.</h1>
          </div>
        </div>
        <div className='millions2'>
          <div className='inside-millions2'>
            <div className='inside-div1'>
              <div className='left'>
                <div className='left1'>
                  <div className='left11'>
                    <h1>700M</h1>
                  </div>
                  <div className='left12'>
                    <p>Messages sent daily<sup>1</sup></p>
                  </div>
                </div>
                <div className='left2'>
                  <div className='left11'>
                    <h1>4M</h1>
                  </div>
                  <div className='left12'>
                    <p>Slack Connect users working directly with external teams each week<sup>1</sup></p>
                  </div>
                </div>
                <div className='left3'>
                  <div className='left11'>
                    <h1>3M</h1>
                  </div>
                  <div className='left12'>
                    <p>Daily Workflows<sup>1</sup></p>
                  </div>
                </div>
                <div className='left4'>
                  <div className='left11'>
                    <h1>1.7M</h1>
                  </div>
                  <div className='left12'>
                    <p>Apps actively used each week<sup>1</sup></p>
                  </div>
                </div>
              </div>
            </div>
            <div className='inside-div2'>
              <div className='right'>
                <div className='right1'>
                  <h1>Don’t just take our word for it.</h1>
                </div>
                <div className='right2'>
                  <p>Slack is a leader in over 340 G2 market reports.<sup>6</sup></p>
                </div>
                <div className='right3'>
                  <div className="grid-container">
                    <img src={best} className="grid-item" />
                    <img src={easiest} className="grid-item" />
                    <img src={highest} className="grid-item" />
                    <img src={leader} className="grid-item" />
                    <img src={leader} className="grid-item" />
                    <img src={leader} className="grid-item" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='dive'>
          <div className='dive1'>
            <h1>Your Slack deep dive starts here.</h1>
          </div>
        </div>
        <div className='griddy'>
          <div className='inside-griddy'>
            <div className='inside-griddy1'>
              <div className='inside-griddy11'>
                <div className='griddy-img'></div>
                <div className='griddy-text'>
                  <p style={{color: "grey", fontSize: "20px"}}>Event</p>
                  <h3>Join us at Dreamforce, the world’s largest, most trusted technology event.</h3>
                </div>
                <div className='griddy-point'>
                  <p>READ MORE</p>
                  <img src={arrow} className='point' />
                </div>
              </div>
            </div>
            <div className='inside-griddy1'>
              <div className='inside-griddy11'>
                <div className='griddy-img1'></div>
                <div className='griddy-text'>
                  <p style={{color: "grey", fontSize: "20px"}}>Webinar</p>
                  <h3>Unlock Agentic Productivity For Every Employee.</h3>
                </div>
                <div className='griddy-point'>
                  <p>WATCH NOW</p>
                  <img src={arrow} className='point' />
                </div>
              </div>
            </div>
            <div className='inside-griddy1'>
              <div className='inside-griddy11'>
                <div className='griddy-img2'></div>
                <div className='griddy-text'>
                  <p style={{color: "grey", fontSize: "20px"}}>Blog</p>
                  <h3>Agentforce 2.0: Agentforce Arrives in Slack.</h3>
                </div>
                <div className='griddy-point'>
                  <p>READ NOW</p>
                  <img src={arrow} className='point' />
                </div>
              </div>
            </div>
            <div className='inside-griddy1'>
              <div className='inside-griddy11'>
                <div className='griddy-img3'></div>
                <div className='griddy-text'>
                  <p style={{color: "grey", fontSize: "20px"}}>guide</p>
                  <h3>10 Ways to Replace Ineffective Meetings with Slack.</h3>
                </div>
                <div className='griddy-point'>
                  <p>READ MORE</p>
                  <img src={arrow} className='point' />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='grey-text'>
          <div className='grey-text1'>
            <p><sup>1</sup>FY25 Slack internal data, product usage analysis.<br />
<sup>2</sup>FY23 Slack Customer Tracking Survey. Internal survey of weekly active Slack users in the US, UK, CA, and AU. Total n = 1,456.<br />
<sup>3</sup>FY24 Customer Success Metrics. Base: Total n = 247-1,696, Slack internal data.<br />
<sup>4</sup>Based on an internal analysis during the pilot of Slack AI features (channel recaps, thread summaries, and AI search answers).<br />
<sup>5</sup>FY25 Slack Customer Tracking Survey. Internal survey of weekly active Slack users in the US, UK, CA, and AU. Total n = 2,410.<br />
<sup>v</sup>G2 Fall 2025 market reports for enterprise search, knowledge base, employee Q&A, audio conferencing, business instant messaging, unified workspaces, project management, work management, workflow management, project collaboration and more.</p>
          </div>
        </div>
        <div className='contact'>
          <div className='contact1'>
            <div className='contact11'>
              <div style={{width: "70%", height: "200px",display: "flex",alignItems: "center", justifyContent: "center",fontSize: "30px",color: "white",}}><h1>See all you can accomplish in Slack.</h1></div>
              <div className='button-contain'>
        <button className='button2'>GET STARTED</button>
        <button className='button1' style={{border: "1px solid white",}}>TALK TO SALES</button>
        </div>
            </div>
          </div>
          <div className='contact2'>
            <div className='inside-conts'>
              <div className='inside-conts1'>
                <p><img src={globe} className='globe' /> Change Region  <img src={down}  className='down'/></p>
              </div>
              <div className='inside-conts2'>
                <img src={linkey} className='globe' />
                <img src={inst} className='globe' />
                <img src={facey} className='globe' />
                <img src={twit} className='globe' />
                <img src={tube} className='globe' />
                <img src={tik} className='globe' />
              </div>
            </div>
          </div>
        </div>
        <div className='footer'>
          <div className='inside-footer'>
            <div className='inside-footer1'>
              <img src={logs} className='logs'/>
            </div>
            <div className='inside-footer2'>
                <div className='diva1'>
                  <h3>Product</h3>
                  <p>Watch Demo</p>
                  <p>Pricing</p>
                  <p>Paid vs. Free</p>
                  <p>Accessibility</p>
                  <p>Featured Releases</p>
                  <p>Changelog</p>
                  <p>Status</p>
                  <h3 style={{marginTop: "40px"}}>Why Slack?</h3>
                  <p>Slack vs. Email</p>
                  <p>Enterprise</p>
                  <p>Small Business</p>
                  <p>Productivity</p>
                  <p>Task Management</p>
                  <p>Scale</p>
                  <p>Trust</p>
                </div>

                <div className='diva1'>
                <h3>Features</h3>
                <p>Channels</p>
                <p>Slack Connect</p>
                <p>Workflow Builder</p>
                <p>Messaging</p>
                <p>Huddles</p>
                <p>Canvas</p>
                <p>Lists</p>
                <p>Clips</p>
                <p>Apps & Integrations</p>
                <p>File Sharing</p>
                <p>Slack AI</p>
                <p>Agentforce</p>
                <p>Enterprise Search</p>
                <p>Security</p>
                <p>Enterprise Key Management</p>
                <p>Slack Atlas</p>
                <p>See all features</p>
                </div>
                <div className='diva1'>
                  <h3>Solutions</h3>
                  <p>Engineering</p>
                  <p>IT</p>
                  <p>Customer Service</p>
                  <p>Sales</p>
                  <p>Project Management</p>
                  <p>Marketing</p>
                  <p>Security</p>
                  <p>Manufacturing, Auto & Energy</p>
                  <p>Technology</p>
                  <p>Media</p>
                  <p>Financial Services</p>
                  <p>Retail</p>
                  <p>Public Sector</p>
                  <p>Education</p>
                  <p>Health & Life Sciences</p>
                  <p>See all solutions</p>
                </div>
                <div className='diva1'>
                  <h3>Resources</h3>
                  <p>Help Center</p>
                  <p>What’s New</p>
                  <p>Resources Library</p>
                  <p>Slack Blog</p>
                  <p>Community</p>
                  <p>Customer Stories</p>
                  <p>Events</p>
                  <p>Developers</p>
                  <p>Partners</p>
                  <p>Partner Offers</p>
                  <p>Slack Marketplace</p>
                  <p>Slack Certified</p>
                </div>
                <div className='diva1'>
                  <h3>Company</h3>
                  <p>About Us</p>
                  <p>News</p>
                  <p>Media Kit</p>
                  <p>Brand Center</p>
                  <p>Careers</p>
                  <p>Swag Store</p>
                  <p>Engineering Blog</p>
                  <p>Design Blog</p>
                  <p>Contact Us</p>
                </div>
            </div>
          </div>
        </div>
      </div>
     </div>
    </div>
  );
}

export default App;
