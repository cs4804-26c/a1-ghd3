
const app = {
    init() {
        console.log(d3) // test if d3 is loaded

        // Initialize movement variables
        this.paddleXPos = window.innerWidth / 2
        this.paddleYPos = window.innerHeight - 40
        this.ballXPos = window.innerWidth / 2
        this.ballYPos = window.innerHeight - 50
        this.ballXVelocity = 6
        this.ballYVelocity = 4
      
        // Set dynamic container
        this.svg = d3.select("body").append("svg").attr("width", window.innerWidth).attr("height", window.innerHeight).style("border", "1px solid black");
        this.ground = this.svg.append("line").attr("x1", 0).attr("y1", window.innerHeight - 60).attr("x2", window.innerWidth).attr("y2", window.innerHeight - 60).attr("stroke", "green")

        // Add ball and paddle
        this.ball = this.svg.append("circle").attr("cx", window.innerWidth / 2).attr("cy", window.innerHeight - 50).attr("r", 10)
        this.paddle = this.svg.append("rect").attr("x", this.paddleXPos).attr("y", this.paddleYPos).attr("width", 100).attr("height", 20).attr("fill", "blue")

        // Add bricks
        const data = this.gridData();
        const gridGroup = this.svg.append("g").attr("transform", "translate(0, 0)");
        const rows = gridGroup.selectAll(".row").data(data).enter().append("g").attr("class", "row");
        this.bricks = rows.selectAll(".square").data(function(d) { return d; }).enter().append("rect").attr("class","square").attr("x", function(d) { return d.x; }).attr("y", function(d) { return d.y; }).attr("width", function(d) { return d.width; }).attr("height", function(d) { return d.height; }).style("fill", "red").style("stroke", "#222");

        // add event listeners
        window.addEventListener("keydown", this.onkeydown.bind(this))
        window.addEventListener("keyup", this.onkeyup.bind(this))

        // main program loop, referenced the d3 docs: https://d3js.org/d3-timer
        d3.timer(() => {
            
            // paddle movement
            if (this.paddleXPos <= 20 && this.moveLeft || this.paddleXPos >= window.innerWidth - 110 && this.moveRight)
                this.paddleXPos = this.paddleXPos
            else if (this.moveLeft)
                this.paddleXPos -= 10
            else if (this.moveRight)
                this.paddleXPos += 10

            // ball movement
            this.ballXPos += this.ballXVelocity
            this.ballYPos -= this.ballYVelocity

            // change paddle and ball positions
            this.paddle.attr("x", this.paddleXPos)
            this.ball.attr("cx", this.ballXPos).attr("cy", this.ballYPos)

            // Check for collisions with ball and wall
            if (this.ballXPos - 10 <= 0 || this.ballXPos + 10 >= window.innerWidth)
                this.ballXVelocity = -this.ballXVelocity

            // check for collisions with ball and paddle
            if (this.ballYPos + 10 >= this.paddleYPos && this.ballYPos - 10 <= this.paddleYPos + 20 && this.ballXPos >= this.paddleXPos && this.ballXPos <= this.paddleXPos + 100)
                this.ballYVelocity = -this.ballYVelocity

            // check for collision with ground
            if (this.ballYPos + 10 >= window.innerHeight - 20) {
                console.log("Game Over")
                this.ballYVelocity = 0
                this.ballXVelocity = 0
            }

            // check for collision with ceiling
            if (this.ballYPos - 10 <= 0)
                this.ballYVelocity = -this.ballYVelocity

            // check for collision with bricks
            // used ChatGPT to debug an issue where a collision was being detected but the brick would not disappear
            let brickHit = false
            this.bricks.each((d, i, nodes) => {
                if (brickHit)
                    return
                if (nodes[i].getAttribute("data-hit"))
                    return
                if (this.ballXPos + 10 > d.x && this.ballXPos - 10 < d.x + d.width && this.ballYPos + 10 > d.y && this.ballYPos - 10 < d.y + d.height) {
                  this.ballYVelocity = -this.ballYVelocity
                  brickHit = true
                  d3.select(nodes[i]).attr("data-hit", true).style("display", "none")
                }
            })
        })
    },

    // function for arrow key use
    onkeydown(event) {
        if (event.key == "ArrowLeft") {
          this.moveLeft = true
        }
        else if (event.key == "ArrowRight") {
            this.moveRight = true
        }
    },

    onkeyup(event) {
        if (event.key == "ArrowLeft") {
            this.moveLeft = false
        }
        else if (event.key == "ArrowRight") {
            this.moveRight = false
        }
    },

    // generate a grid, used source: https://cagrimmett-jekyll.s3.amazonaws.com/til/2016/08/17/d3-lets-make-a-grid.html
    gridData() {
        var data = new Array();
        var xpos = 1; //starting xpos and ypos at 1 so the stroke will show when we make the grid below
        var ypos = 1;
        var width = window.innerWidth / 10;
        var height = window.innerHeight / 25;
        
        // iterate for rows	
        for (var row = 0; row < 5; row++) {
            data.push( new Array() );
            
            // iterate for cells/columns inside rows
            for (var column = 0; column < 10; column++) {
                data[row].push({
                    x: xpos,
                    y: ypos,
                    width: width,
                    height: height
                })
                // increment the x position. I.e. move it over by 50 (width variable)
                xpos += width;
            }
            // reset the x position after a row is complete
            xpos = 1;
            // increment the y position for the next row. Move it down 50 (height variable)
            ypos += height;	
        }
        return data;
    }
    
}

window.onload = () => app.init()