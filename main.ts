namespace SpriteKind {
    export const Sword = SpriteKind.create()
}
browserEvents.Shift.onEvent(browserEvents.KeyEvent.Pressed, function () {
    if (haveflute == true) {
        if (START == true) {
            controller.moveSprite(Aristide, 0, 0)
            amim = true
            animation.runImageAnimation(
            Aristide,
            assets.animation`flute`,
            2000,
            false
            )
            music.play(music.stringPlayable("B C5 F C5 A D C5 B ", 220), music.PlaybackMode.InBackground)
            timer.after(2000, function () {
                controller.moveSprite(Aristide, 100, 100)
                Aristide.setImage(assets.image`Aristide_down`)
                tiles.setCurrentTilemap(tilemap`level2`)
                scene.setBackgroundColor(12)
                START = false
                amim = false
            })
        } else {
            controller.moveSprite(Aristide, 0, 0)
            amim = true
            animation.runImageAnimation(
            Aristide,
            assets.animation`flute`,
            2000,
            false
            )
            usingflute = true
        }
    }
})
browserEvents.Space.onEvent(browserEvents.KeyEvent.Pressed, function () {
    if (cutscene == false) {
        timer.throttle("action", 1500, function () {
            amim = true
            controller.moveSprite(Aristide, 140, 140)
            animation.runImageAnimation(
            Aristide,
            assets.animation`roll`,
            100,
            false
            )
            Aristide.setKind(SpriteKind.Player)
            timer.after(500, function () {
                amim = false
                Aristide.setKind(SpriteKind.Player)
                controller.moveSprite(Aristide, 100, 100)
            })
        })
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile2`, function (sprite, location) {
    if (browserEvents.Z.isPressed()) {
        game.showLongText("press left ctrl while using flute", DialogLayout.Bottom)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite, otherSprite) {
    cutscene = true
    if (browserEvents.Space.isPressed()) {
        game.showLongText("press shift to use the flute", DialogLayout.Bottom)
        sprites.destroy(otherSprite)
        cutscene = false
        haveflute = true
    }
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, function (x, y) {
    if (Wepon == 1 && Move == 0) {
        timer.throttle("action", 400, function () {
            controller.moveSprite(Aristide, 0, 0)
            sprites.destroyAllSpritesOfKind(SpriteKind.Sword)
            // Kind WeponUsed
            Sword = sprites.create(assets.image`BasicSword`, SpriteKind.Sword)
            Sword.setPosition(Aristide.x + -10, Aristide.y + 0)
            animation.runImageAnimation(
            Sword,
            assets.animation`sword swing down`,
            100,
            false
            )
            timer.after(400, function () {
                controller.moveSprite(Aristide, 100, 100)
            })
        })
    } else if (Wepon == 1 && Move == 1) {
        timer.throttle("action", 400, function () {
            controller.moveSprite(Aristide, 0, 0)
            sprites.destroyAllSpritesOfKind(SpriteKind.Sword)
            Sword = sprites.create(assets.image`BasicSword`, SpriteKind.Sword)
            Sword.setPosition(Aristide.x + -10, Aristide.y + -13)
            animation.runImageAnimation(
            Sword,
            assets.animation`sword swing up`,
            100,
            false
            )
            timer.after(400, function () {
                controller.moveSprite(Aristide, 100, 100)
            })
        })
    } else if (Wepon == 1 && (Move == 2 || Move == 4)) {
        timer.throttle("action", 400, function () {
            controller.moveSprite(Aristide, 0, 0)
            sprites.destroyAllSpritesOfKind(SpriteKind.Sword)
            Sword = sprites.create(assets.image`BasicSword`, SpriteKind.Sword)
            Sword.setPosition(Aristide.x + -13, Aristide.y + -5)
            animation.runImageAnimation(
            Sword,
            assets.animation`sword swing left`,
            100,
            false
            )
            timer.after(400, function () {
                controller.moveSprite(Aristide, 100, 100)
            })
        })
    } else if (Wepon == 1 && (Move == 3 || Move == 5)) {
        timer.throttle("action", 400, function () {
            controller.moveSprite(Aristide, 0, 0)
            sprites.destroyAllSpritesOfKind(SpriteKind.Sword)
            Sword = sprites.create(assets.image`BasicSword`, SpriteKind.Sword)
            Sword.setPosition(Aristide.x + -5, Aristide.y + -5)
            animation.runImageAnimation(
            Sword,
            assets.animation`sword swing right`,
            100,
            false
            )
            timer.after(400, function () {
                controller.moveSprite(Aristide, 100, 100)
            })
        })
    } else if (false) {
    	
    } else if (false) {
    	
    } else if (Wepon == 2) {
        sprites.destroyAllSpritesOfKind(SpriteKind.Player)
        Hammer = sprites.create(assets.image`hammer`, SpriteKind.Player)
        Hammer.setPosition(Aristide.x, Aristide.y)
    } else {
    	
    }
})
let Hammer: Sprite = null
let Sword: Sprite = null
let Move = 0
let Aristide: Sprite = null
let amim = false
let haveflute = false
let usingflute = false
let cutscene = false
let START = false
let Wepon = 0
scene.setBackgroundColor(15)
Wepon = 1
START = true
cutscene = false
usingflute = false
haveflute = false
amim = false
Aristide = sprites.create(assets.image`Aristide_down`, SpriteKind.Player)
scene.cameraFollowSprite(Aristide)
controller.moveSprite(Aristide)
tiles.setCurrentTilemap(tilemap`level1`)
let Flutesprite = sprites.create(assets.image`Flute`, SpriteKind.Player)
tiles.placeOnRandomTile(Aristide, sprites.dungeon.collectibleInsignia)
tiles.placeOnRandomTile(Flutesprite, assets.tile`myTile0`)
Flutesprite.setPosition(Flutesprite.x + 0, Flutesprite.y + -8)
forever(function () {
    if (amim == false) {
        if ((Move == 1 || Move == 5) && controller.left.isPressed()) {
            Move = 4
            Aristide.setImage(assets.image`Aristide_up_Right`)
        } else if ((Move == 1 || Move == 4) && controller.right.isPressed()) {
            Move = 5
            Aristide.setImage(assets.image`Aristide_up_Left`)
        } else if (controller.down.isPressed()) {
            Move = 0
            Aristide.setImage(assets.image`Aristide_down0`)
        } else if (controller.up.isPressed()) {
            Move = 1
            Aristide.setImage(assets.image`Aristide_up`)
        } else if ((Move == 0 || Move == 3) && controller.left.isPressed()) {
            Move = 2
            Aristide.setImage(assets.image`Aristide_left`)
        } else if ((Move == 0 || Move == 2) && controller.right.isPressed()) {
            Move = 3
            Aristide.setImage(assets.image`Aristide_right`)
        }
    }
    if (usingflute == true) {
        if (browserEvents.Shift.isPressed()) {
            timer.throttle("action", 1000, function () {
                Aristide.setImage(assets.image`Aristide_down`)
                controller.moveSprite(Aristide, 100, 100)
                usingflute = false
                amim = false
            })
        }
        if (browserEvents.LeftControl.isPressed()) {
            animation.runImageAnimation(
            Aristide,
            assets.animation`flute`,
            2000,
            false
            )
            timer.throttle("action", 1000, function () {
                music.play(music.stringPlayable("C5 C5 C5 C5 C5 C5 C5 C5 ", 220), music.PlaybackMode.InBackground)
            })
            // HEALTH
            timer.after(2000, function () {
            	
            })
        }
    }
})
