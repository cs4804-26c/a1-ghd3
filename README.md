Assignment 1 - Hello World: GitHub and d3  
===
Ayush Kulkarni

To run the server:
1. Install node.js
2. run the following commands in the terminal:
    a. npm install express
    b. node server.js
OR if using VSCode
1. Download the 'live server' extension 
2. Click the 'Go live' button on the bottom right of the screen

![Game Image](image.png)

For this project, I made a simple version of the classic game Atari Breakout!
This app features a playable, simple solution to Atari Breakout using d3.js. 
The ball reliably bounces off walls, the paddle, bricks, and the ceiling. Bricks disappear instantly when contacted. 
I hope the user enjoys playing this as much as I enjoyed making it!

Link to hosted project: https://ayushk2023.github.io/a1-ghd3/index.html

Technical achievements:
1. Game Loop - d3.timer was used to create an animation loop
2. Animation - animated objects to move consistently across the screen, including the ball and paddle
3. Collision Detection - Allowed elements to interact with each other, such as the walls, bricks, and paddle with the ball
4. Grid Generation - Generated brick layout using a grid function that dynamically scales to the window size
5. Input Handling - Allow use of left and right arrow keys for paddle movement

Design Achievements: 
1. Interaction Physics - elements bounce off walls, paddle, and bricks consistently
2. Visual representation of Atari Breakout elements
3. Disappearing Elements when collision detected with other elements
4. Elements scale to fit the user's window size

Future Work:
1. Scoring System
2. User settings page
3. Game end screen and restart

Sources: 
1. d3 timer: https://d3js.org/d3-timer
2. grid elements: https://cagrimmett-jekyll.s3.amazonaws.com/til/2016/08/17/d3-lets-make-a-grid.html
3. Many elements from prior projects, such as from this repo: https://github.com/Ayushk2023/a4-ayushkulkarni
