const states = {
    IDLE: 0,
    ATTACK_L: 1,
    ATTACK_R: 2,
    HURT: 3
}

class State {
    constructor(state) {
        this.state = state
    }
}

export class Idle extends State {
    constructor(player) {
        super('IDLE')
        this.player = player
    }
    enter() {
        this.player.frameY = 0
    }
    handleInput(input) {
        if (input.includes('q')) {
            this.player.setState()
        }
    }
}