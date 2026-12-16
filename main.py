# ============================================================
# main.py  --  entry point, transition layer, loop  (v4.7)
# ============================================================
import os
import sys

# every asset path is relative ("./assets"), so run from the game folder
# no matter how we were launched (shortcut, double-click, another cwd)
os.chdir(os.path.dirname(os.path.abspath(__file__)))

import pygame
from settings import *
from assets import ensure_dirs
from player import Player
from records import Records, load_game, save_game
import problems
from scenes import MenuScene
import ui
from fx import CursorFX
from transitions import Transition


class Game:
    def __init__(self):
        if sys.platform == "win32":
            # own taskbar entry, so it shows our icon instead of Python's
            try:
                import ctypes
                ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID(
                    "MathBattlegrounds.Game")
            except Exception:
                pass
        pygame.init()
        pygame.display.set_caption(TITLE)
        if os.path.exists(ICON_FILE):
            pygame.display.set_icon(pygame.image.load(ICON_FILE))
        self.screen = pygame.display.set_mode((SCREEN_W, SCREEN_H))
        self.buf = pygame.Surface((SCREEN_W, SCREEN_H))
        self.clock = pygame.time.Clock()
        self.fx = CursorFX()
        ensure_dirs()

        self.player = Player()
        self.records = Records()
        self.time_scale = 1.0
        self.mc_chance = problems.MC_CHANCE
        opts = load_game(self.player, self.records)
        self.practice = problems.practice_cfg(opts.get("practice"))
        self.time_scale = opts.get("time_scale", 1.0)
        self.mc_chance = opts.get("mc_chance", problems.MC_CHANCE)
        problems.MC_CHANCE = self.mc_chance
        # transition speed: 1.0 smooth, 0.55 fast, 0 off
        self.trans_scale = opts.get("trans_scale", 1.0)

        self.scene = MenuScene(self)
        self.trans = None
        if self.trans_scale > 0:             # fade in from black on launch
            black = pygame.Surface((SCREEN_W, SCREEN_H))
            self.trans = Transition("fade_in", black)
        self.running = True

    def opts(self):
        return {"time_scale": self.time_scale, "mc_chance": self.mc_chance,
                "practice": self.practice, "trans_scale": self.trans_scale}

    def save(self):
        save_game(self.player, self.records, self.opts())

    def goto(self, scene, kind="fade", dur=None):
        """
        Switch scenes through a transition (see transitions.SPEC for the
        kinds). A "battle" transition shows the scene's intro_card().
        """
        self.scene = scene
        if self.trans_scale <= 0:
            self.trans = None
            return
        info = scene.intro_card() if (kind == "battle" and
                                      hasattr(scene, "intro_card")) else None
        tr = Transition(kind, self.screen.copy(), dur, info)
        tr.dur *= self.trans_scale
        self.trans = tr

    def quit(self):
        self.save()
        self.running = False

    def run(self):

        while self.running:

            dt = min(self.clock.tick(FPS) / 1000.0, 0.05)

            ui.begin_frame()

            for e in pygame.event.get():

                if e.type == pygame.QUIT:

                    self.quit()

                    break

                ui.feed(e)

                self.fx.feed(e)

                if self.trans is None or self.trans.accepts_input():

                    self.scene.handle(e)

            if not self.running:

                break


            if self.trans is None or self.trans.scene_runs():
                self.scene.update(dt)

            ui.update_widgets(dt)

            self.fx.update(dt)


            self.buf.fill(DARK)

            self.scene.draw(self.buf)


            if self.trans:

                self.trans.update(dt)

                self.trans.draw(self.screen, self.buf)

                if self.trans.done():

                    self.trans = None

            else:

                self.screen.blit(self.buf, (0, 0))


            self.fx.draw(self.screen)      # ALWAYS on top

            pygame.display.flip()


        pygame.quit()

        sys.exit()


if __name__ == "__main__":
    try:
        Game().run()
    except Exception:
        # the shortcut runs without a console, so leave the error somewhere
        import traceback
        with open("crash.log", "w") as f:
            traceback.print_exc(file=f)
        raise