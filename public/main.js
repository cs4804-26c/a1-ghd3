
const app = {
    init() {
        console.log(d3) // test if d3 is loaded

        // Initialize movement variables
        this.paddlePos = window.innerWidth / 2
        this.ballXPos = window.innerWidth / 2
        this.ballYPos = window.innerHeight - 50
        this.ballXVelocity = 2
        this.ballYVelocity = 4
      
        // Set dynamic container
        this.svg = d3.select("body").append("svg").attr("width", window.innerWidth).attr("height", window.innerHeight).style("border", "1px solid black");

        // Add ball and paddle
        this.ball = this.svg.append("circle").attr("cx", window.innerWidth / 2).attr("cy", window.innerHeight - 50).attr("r", 10)
        this.paddle = this.svg.append("rect").attr("x", this.paddlePos).attr("y", window.innerHeight - 40).attr("width", 100).attr("height", 20).attr("fill", "blue")

        // Add bricks
        const data = this.gridData();
        const gridGroup = this.svg.append("g").attr("transform", "translate(50, 50)");
        const rows = gridGroup.selectAll(".row").data(data).enter().append("g").attr("class", "row");
        rows.selectAll(".square").data(function(d) { return d; }).enter().append("rect").attr("class","square").attr("x", function(d) { return d.x; }).attr("y", function(d) { return d.y; }).attr("width", function(d) { return d.width; }).attr("height", function(d) { return d.height; }).style("fill", "red").style("stroke", "#222");

        window.addEventListener("keydown", this.onkeydown.bind(this))
        window.addEventListener("keyup", this.onkeyup.bind(this))

        d3.timer(() => {
            if (this.moveLeft)
                this.paddlePos -= 2
            else if (this.moveRight)
                this.paddlePos += 2

            this.ballXPos += this.ballXVelocity
            this.ballYPos += this.ballYVelocity

            this.paddle.attr("x", this.paddlePos)
            this.ball.attr("cx", this.ballXPos).attr("cy", this.ballYPos)
        })
    },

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