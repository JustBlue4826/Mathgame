// ============================================================
// main.js -- ported from main.py
// ============================================================
defineModule("main", function (__M) {
"use strict";
let ensure_dirs, Player, Records, load_game, save_game, problems, MenuScene, ui, CursorFX, Transition, f, DARK, FPS, ICON_FILE, SCREEN_H, SCREEN_W, TITLE;
py.exports(__M, {
    ensure_dirs: [() => ensure_dirs, (v) => { ensure_dirs = v; }],
    Player: [() => Player, (v) => { Player = v; }],
    Records: [() => Records, (v) => { Records = v; }],
    load_game: [() => load_game, (v) => { load_game = v; }],
    save_game: [() => save_game, (v) => { save_game = v; }],
    problems: [() => problems, (v) => { problems = v; }],
    MenuScene: [() => MenuScene, (v) => { MenuScene = v; }],
    ui: [() => ui, (v) => { ui = v; }],
    CursorFX: [() => CursorFX, (v) => { CursorFX = v; }],
    Transition: [() => Transition, (v) => { Transition = v; }],
    Game: [() => Game, null],
    f: [() => f, (v) => { f = v; }],
    DARK: [() => DARK, (v) => { DARK = v; }],
    FPS: [() => FPS, (v) => { FPS = v; }],
    ICON_FILE: [() => ICON_FILE, (v) => { ICON_FILE = v; }],
    SCREEN_H: [() => SCREEN_H, (v) => { SCREEN_H = v; }],
    SCREEN_W: [() => SCREEN_W, (v) => { SCREEN_W = v; }],
    TITLE: [() => TITLE, (v) => { TITLE = v; }],
});

// ============================================================
// main.py  --  entry point, transition layer, loop  (v4.7)
// ============================================================
// every asset path is relative ("./assets"), so run from the game folder
// no matter how we were launched (shortcut, double-click, another cwd)
py.os.chdir(py.os.path.dirname(py.os.path.abspath("main.py")));
({ DARK, FPS, ICON_FILE, SCREEN_H, SCREEN_W, TITLE } = requireModule("settings"));
({ ensure_dirs } = requireModule("assets"));
({ Player } = requireModule("player"));
({ Records, load_game, save_game } = requireModule("records"));
problems = requireModule("problems");
({ MenuScene } = requireModule("scenes"));
ui = requireModule("ui");
({ CursorFX } = requireModule("fx"));
({ Transition } = requireModule("transitions"));

class Game extends PyObject {
    __init__() {
        const self = this;
        let black, opts;
        if (py.sys.platform === "win32") {
            // own taskbar entry, so it shows our icon instead of Python's
            try {
                py.ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID("MathBattlegrounds.Game");
            } catch (__e1) {
                py.__lastError = __e1;
            }
        }
        pygame.init();
        pygame.display.set_caption(TITLE);
        if (py.bool(py.os.path.exists(ICON_FILE))) {
            pygame.display.set_icon(pygame.image.load(ICON_FILE));
        }
        self.screen = pygame.display.set_mode([SCREEN_W, SCREEN_H]);
        self.buf = new pygame.Surface([SCREEN_W, SCREEN_H]);
        self.clock = pygame.time.Clock();
        self.fx = new CursorFX();
        ensure_dirs();
        self.player = new Player();
        self.records = new Records();
        self.time_scale = 1.0;
        self.mc_chance = problems.MC_CHANCE;
        opts = load_game(self.player, self.records);
        self.practice = problems.practice_cfg(opts.get("practice"));
        self.time_scale = opts.get("time_scale", 1.0);
        self.mc_chance = opts.get("mc_chance", problems.MC_CHANCE);
        problems.MC_CHANCE = self.mc_chance;
        // transition speed: 1.0 smooth, 0.55 fast, 0 off
        self.trans_scale = opts.get("trans_scale", 1.0);
        self.scene = new MenuScene(self);
        self.trans = null;
        if (self.trans_scale > 0) {
            // fade in from black on launch
            black = new pygame.Surface([SCREEN_W, SCREEN_H]);
            self.trans = new Transition("fade_in", black);
        }
        self.running = true;
    }

    opts() {
        const self = this;
        return py.dict({time_scale: self.time_scale, mc_chance: self.mc_chance, practice: self.practice, trans_scale: self.trans_scale});
    }

    save() {
        const self = this;
        save_game(self.player, self.records, self.opts());
    }

    goto(scene, kind = "fade", dur = null) {
        /*
         * Switch scenes through a transition (see transitions.SPEC for the
         * kinds). A "battle" transition shows the scene's intro_card().
         *
         */
        const self = this;
        let info, tr;
        self.scene = scene;
        if (self.trans_scale <= 0) {
            self.trans = null;
            return;
        }
        info = kind === "battle" && py.hasattr(scene, "intro_card") ? scene.intro_card() : null;
        tr = new Transition(kind, self.screen.copy(), dur, info);
        tr.dur = py.mul(tr.dur, self.trans_scale);
        self.trans = tr;
    }

    quit() {
        const self = this;
        self.save();
        self.running = false;
    }

    run() {
        // In the browser the loop is driven by animation frames: step()
        // is one pass of the Python version's while-loop.
        const self = this;
        const frame = () => {
            if (!py.bool(self.running)) {
                return;
            }
            try {
                self.step();
            } catch (err) {
                window.__showError(err);
                return;
            }
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
    }

    step() {
        const self = this;
        let dt, e;
        dt = py.min(self.clock.tick(FPS) / 1000.0, 0.05);
        ui.begin_frame();
        for (e of py.iter(pygame.event.get())) {
            if (py.eq(e.type, pygame.QUIT)) {
                self.quit();
                break;
            }
            ui.feed(e);
            self.fx.feed(e);
            if (self.trans == null || py.bool(self.trans.accepts_input())) {
                self.scene.handle(e);
            }
        }
        if (!py.bool(self.running)) {
            return;
        }
        if (self.trans == null || py.bool(self.trans.scene_runs())) {
            self.scene.update(dt);
        }
        ui.update_widgets(dt);
        self.fx.update(dt);
        // without a transition the scene draws straight onto the screen,
        // which saves a full-screen copy every frame
        const target = self.trans == null ? self.screen : self.buf;
        target.fill(DARK);
        self.scene.draw(target);
        if (py.bool(self.trans)) {
            self.trans.update(dt);
            self.trans.draw(self.screen, self.buf);
            if (py.bool(self.trans.done())) {
                self.trans = null;
            }
        }
        // ALWAYS on top
        self.fx.draw(self.screen);
        pygame.display.flip();
    }
}

if (__M.__name__ === "__main__") {
    try {
        const game = new Game();
        window.__game = game;
        // save when the tab is hidden or the app is closed
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "hidden") {
                game.save();
            }
        });
        if (!window.__TEST__) {
            game.run();
        }
    } catch (__e2) {
        py.__lastError = __e2;
        // the shortcut runs without a console, so leave the error somewhere
        const __ctx3 = py.open("crash.log", "w");
        f = __ctx3.__enter__();
        try {
            py.traceback.print_exc(undefined, f);
        } finally {
            __ctx3.__exit__();
        }
        throw __e2;
    }
}
});
