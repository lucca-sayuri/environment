import { canvas } from './main.js'
import { Idle } from './playerStates.js'

let cubeColor = "lime"

export class Player {
    constructor(game){
        this.game = game
        this.width = 200
        this.height = 200
        this.x = this.game.width / 8
        this.y = this.game.height - this.height * 1.25
        this.image = document.querySelector("#player")
        this.frameX = 0
        this.frameY = 0
        this.states = [new Idle(this)]
        this.currentState = this.states[0]
        this.currentState.enter()
    }
    update(input){
        this.currentState.handleInput(input)
    }

    draw(context){
        context.fillStyle = cubeColor
        context.drawImage(this.image, this.frameX * this.width, this.frameY * this.height, this.width, this.height, this.x, this.y, this.width, this.height)
    }
    setState(state) {
        this.currentState = this.states[state]
        this.currentState.enter
    }
}