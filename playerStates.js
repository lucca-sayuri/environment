const states = {
    SITTING: 0,
    RUNNING: 1,
    JUMPING: 2,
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