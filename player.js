import { canvas } from './main.js'

export class Player {
    constructor(game){
        this.game = game
        this.width = 80
        this.height = 80
        this.x = (canvas.width / 2) - (this.width / 2)
        this.y = (canvas.height / 2) - (this.height / 2)
    }
    update(){

    }

    draw(getContext){
        getContext.fillStyle = 'lime'
        getContext.fillRect(this.x, this.y, this.width, this.height)
    }
}