import { canvas } from './main.js'

let cubeColor = "lime"

export class Player {
    constructor(game){
        this.game = game
        this.width = 80
        this.height = 80
        this.x = (canvas.width / 2) - (this.width / 2)
        this.y = canvas.height / 2  + this.height
    }
    update(input){
        if (input.includes('q')) {
            cubeColor = "red"
            setTimeout(function() {cubeColor = "lime"}, 500)
        }
    }

    draw(context){
        context.fillStyle = cubeColor
        context.fillRect(this.x, this.y, this.width, this.height)
    }
}