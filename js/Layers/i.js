addLayer("I", {
    name: "I", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "I", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        infgain: new Decimal(1),
        infinities: new Decimal(0),
    }},
    color: "rgb(255, 255, 255)",
    milestonePopups: true,
    requires() {
        let req = new Decimal(1.79e308)
        return req
    },
    autoUpgrade() {
        return false
    }, // Can be a function that takes requirement increases into account
    resource: "I", // Name of prestige currency
    baseResource: "LP", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["H", "I"],
    exponent() {
        let exp = new Decimal(2)
        return exp
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    onPrestige(gain) {
        if (hasUpgrade("$", 12)) {
            let ind = player.$.upgrades.indexOf(12)
            if (ind != -1) {
                player.$.upgrades.splice(ind, 1)
                player.$.points = player.$.points.add(2)
            }
        }
        if (hasUpgrade("$", 16)) {
            let ind = player.$.upgrades.indexOf(16)
            if (ind != -1) {
                player.$.upgrades.splice(ind, 1)
                player.$.points = player.$.points.add(2)
            }
        }
        if (hasUpgrade("$", 13)) {
            let ind = player.$.upgrades.indexOf(13)
            if (ind != -1) {
                player.$.upgrades.splice(ind, 1)
                player.$.points = player.$.points.add(2)
            }
        }

        player["&"].points = new Decimal(0)
    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = []

        layerDataReset(this.layer, keep)

        player.I.infinities = player.I.infinities.add(player.I.infgain)
        player["&"].points = new Decimal(0)

    },
    prestigeButtonText() {
        try {
            if (!player.brokeninf) {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource}`
            }
            else {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""}`
            }
        }
        catch {
            return "Please wait..."
        }
    },
    passiveGeneration() {
        function cangenerate() {
            let cangen = false


            return cangen
        }


        if (!cangenerate()) {
            pg = new Decimal(0)
        }
        return pg
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)


        return exp
    },
    row: 9, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "i", description: "I: Reset for I", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){if (player.points.gte(1.79e308)) {
        player[this.layer].shown = true
    }
    return player[this.layer].shown},
    infoboxes: {
        start: {
            title: "Infinity",
            body: "Welcome to the Alphabet tree! This is going to be pretty long so good luck!<br>LP = Lexiconal Points",
        },
    },  
    effect() {
        let effect = player.H.total.add(1).log(10).div(25).add(1)

        return effect
    },
    effectDescription() {
        let x = ""
        return x
    },
    upgrades: {
        11: {
            title: "Interdimensional",
            description: "2x LP-H gain",
            cost: new Decimal(1),
            unlocked() {return true},
        },
    },
    milestones: {
    },
    buyables: {
        11: {
            title: "HydroFlux",
            description: "LP boost",
            purchaseLimit: function() {
                let limit = new Decimal(10)

                return limit.floor()
            },
            unlocked() {return hasMilestone("H", 1)},
            cost(x) {
                return new Decimal(1.2).pow(x).times(100).pow(x.div(5).max(1))
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " H" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+this.purchaseLimit()+"<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " H" + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: ^"+format(buyableEffect(this.layer, this.id))
                }
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(1.1).pow(x.div(5))

                return eff
            },
        },
    },
    clickables: {
        11: {
            title: "Popups",
            canClick() {return true},
            onClick() {
                tmp.A.milestonePopups = !tmp.A.milestonePopups
            },
            display() {
                if (tmp.A.milestonePopups) {
                    return "Enabled"
                }
                else {
                    return "Disabled"
                }
            },
            
        },
    },
    tabFormat: {
        "Start": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", () => {
                    return "You have "+player.I.infinities+" infinites"
                }],
                "blank",
                ["upgrades",[1,2,3,4,5]],
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Milestones": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickables", ["1"]],
                "milestones",
                "blank",
            ],
    
            unlocked() {return false}
        },
        "Buyables": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "buyables",
                ["upgrades", [999]],
                "blank",
            ],
    
            unlocked() {return false}
        },
    },
})
