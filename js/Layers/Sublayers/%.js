addLayer("%", {
    name: "%", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "%", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
        shown: false,

        boostunlock: {
            lp: false,
        },

        boost: {
            lp: new Decimal(0)
        },
        
        effect: {
            
        },
		points: new Decimal(0),
    }},
    color: "rgb(114, 114, 114)",
    glowColor: "rgb(255, 0, 0)",
    requires() {return new Decimal(0)}, // Can be a function that takes requirement increases into account
    resource: "%", // Name of prestige currency
    baseResource: "LP", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    update(diff) {
        player[this.layer].effect.lp = clickableEffect("%",11).add(1)
    },
    getResetGain() {
        let req = new Decimal(player.points.add(1).log(10)).div(308)
        return req
    },
    getNextAt() {
        let req = player.points

        return req
    },
    canReset() {
        try {
            return true
        }
        catch {
            return false
        }
    },
    exponent: 1, // Prestige currency exponent
    branches: ["I", "%"],
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        return exp
    },
    row: 9, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){
        if (hasMilestone("I", 1)) {
            player[this.layer].shown = true
        }
        return false
    },
    infoboxes: {
        format: {
            title: "Perma",
            body: "This layer includes upgrades that stay forever and is not a layer full of microtransations despite how the layer looks<br>",
        }
    },
    upgrades: {
        11: {
            title: "& Love",
            description: "Always show &",
            cost: new Decimal(1),
            unlocked() {return false},
        },
        
        
    },
    clickables: {
        11: {
            title() {
                if (!player[this.layer].boostunlock.lp) {
                    return "Unlock LP"
                }
                else {
                    return "Insert % into LP"
                }

            },
            canClick() {return player[this.layer].points.gt(0)},
            onClick() {
                if (!player[this.layer].boostunlock.lp) {
                    if (player.I.infinities.gte(15)) {
                        player[this.layer].boostunlock.lp = true
                    }
                }
                else {
                    player[this.layer].boost.lp = player[this.layer].boost.lp.add(player[this.layer].points)
                    player[this.layer].points = new Decimal(0)
                }
            },
            display() {
                if (!player[this.layer].boostunlock.lp) {
                    return "<h3>Requires 15 Infinities</h3>"
                }
                else {
                    return "Boosting LP gain exponent by "+format(this.effect(player[this.layer].boost.lp).times(100))+"%<br>You have "+format(player[this.layer].boost.lp)+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect(x = new Decimal(1)) {
                let eff = x.add(1).log(1e12).div(10)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
    },
    tabFormat: {
        "Start": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "clickables",
                "upgrades",
                "blank",
                ["infobox", "format"],
            ],
    
            unlocked() {return true}
        },
        "Milestones": {
            content: [
                "main-display",
                "blank",
                "milestones",
                "blank",
            ],
    
            unlocked() {return hasAchievement("Ach", 21)}
        },
    },
})
