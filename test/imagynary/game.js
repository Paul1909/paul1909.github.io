// Core 3-Act Game Engine for Imagynary
// Act 1: 3D Isometric Open-World Jungle (Ruined Village -> Rivers -> Spaceship)
// Act 2: Spaceship Shooter (Purple Aliens, Unlimited Lasers + 5 Splash Torpedoes)
// Act 3: 3D Isometric Golden Castle (Key Trees, Locked Doors, Karate Rats A/B/C, Boss: Key)
(() => {
  const Art = window.ImagynaryArt;
  const SFX = window.ImagynaryAudio;

  const HEROES = {
    lampy: {
      id: 'lampy',
      name: 'Lampy',
      gender: 'M',
      maxHp: 110,
      speed: 4.55,
      primaryLabel: 'ZAP',
      secondaryLabel: 'DASH',
      accent: '#38d9ff',
      desc: 'Shoots splash-burn lightning. Cloud absorbs 1 hit (5s recharge).',
    },
    angel: {
      id: 'angel',
      name: 'Angel',
      gender: 'M',
      maxHp: 120,
      speed: 4.45,
      primaryLabel: 'CROWN',
      secondaryLabel: 'SHIELD',
      accent: '#ffd43b',
      desc: 'Throws physical crowns. Tucks wings to form a golden shield.',
    },
    flyer: {
      id: 'flyer',
      name: 'Flyer',
      gender: 'F',
      maxHp: 100,
      speed: 5.55,
      primaryLabel: 'SPIKES',
      secondaryLabel: 'WIND',
      accent: '#ff9442',
      desc: 'Short-range spiky tail strike & ranged wind gust. Fast, no shield.',
    },
  };

  // Isometric projection helpers (tile size 64x32)
  const TW = 64;
  const TH = 32;
  function isoX(wx, wy) { return (wx - wy) * (TW / 2); }
  function isoY(wx, wy, wz = 0) { return (wx + wy) * (TH / 2) - wz * 34; }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); }
  function rand(lo, hi) { return lo + Math.random() * (hi - lo); }

  class ImagynaryGame {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cb = callbacks || {};

      this.running = false;
      this.paused = false;
      this.rafId = null;
      this.lastTime = 0;

      this.heroId = 'lampy';
      this.act = 1;
      this.time = 0;
      this.runTime = 0;
      this.score = 0;
      this.enemiesDefeated = 0;
      this.actsCleared = [];

      // Input state
      this.keys = {};
      this.joy = { x: 0, y: 0, active: false };
      this.btn = { primary: false, secondary: false, jump: false };
      this._jumpPrev = false;
      this._secPrev = false;

      // Shared visual FX
      this.particles = [];
      this.floaters = [];
      this.shake = 0;
      this.banner = { text: '', sub: '', timer: 0 };

      // Isometric world state (Acts 1 & 3)
      this.mapW = 34;
      this.mapH = 34;
      this.tiles = [];
      this.props = [];
      this.doors = [];
      this.keyTrees = [];
      this.pickups = [];
      this.enemies = [];
      this.projectiles = [];
      this.hazards = [];
      this.spaceshipPos = null;
      this.cam = { x: 0, y: 0 };

      // Player state
      this.player = null;

      // Space shooter state (Act 2)
      this.space = null;
    }

    start(heroId, startAct = 1) {
      this.heroId = HEROES[heroId] ? heroId : 'lampy';
      this.score = 0;
      this.runTime = 0;
      this.enemiesDefeated = 0;
      this.actsCleared = [];
      this.paused = false;
      this.running = true;
      this.loadAct(startAct);
      this.lastTime = performance.now();
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;
        if (!this.paused) {
          this.update(dt);
        }
        this.render();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    setPaused(v) {
      this.paused = !!v;
      if (!this.paused) this.lastTime = performance.now();
    }

    showBanner(text, sub = '', dur = 2.8) {
      this.banner = { text, sub, timer: dur };
    }

    spawnParticles(x, y, z, color, count = 10, speed = 2.8, life = 0.5, isSpace = false) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = rand(speed * 0.35, speed);
        this.particles.push({
          x, y, z,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          vz: isSpace ? 0 : rand(1.4, 3.6),
          color,
          r: rand(2.5, 5.5),
          life,
          maxLife: life,
          isSpace,
        });
      }
    }

    addFloater(x, y, z, text, color = '#fff', isSpace = false) {
      this.floaters.push({ x, y, z, text, color, life: 0.95, maxLife: 0.95, isSpace });
    }

    makePlayer(x, y) {
      const h = HEROES[this.heroId];
      return {
        x, y, z: 0,
        vx: 0, vy: 0, vz: 0,
        dir: 1,
        aimX: 1, aimY: 0,
        hp: h.maxHp,
        maxHp: h.maxHp,
        invuln: 0,
        hurt: 0,
        atkCd: 0,
        secCd: 0,
        atkAnim: 0,
        moving: false,
        // Lampy cloud shield (absorbs 1 hit, 5s recharge)
        cloudReady: this.heroId === 'lampy',
        cloudTimer: 0,
        // Angel wing shield
        shielding: false,
        shieldEnergy: 1,
        // Keys carried in Act 3
        keysHeld: 0,
        lastSafeX: x,
        lastSafeY: y,
      };
    }

    // -----------------------------------------------------------------------
    // ACT LOADERS
    // -----------------------------------------------------------------------
    loadAct(actNum) {
      this.act = actNum;
      this.particles = [];
      this.floaters = [];
      this.projectiles = [];
      this.hazards = [];
      this.pickups = [];
      this.enemies = [];
      this.doors = [];
      this.keyTrees = [];
      this.props = [];
      this.shake = 0;

      if (actNum === 1) this.buildJungleAct();
      else if (actNum === 2) this.buildSpaceshipAct();
      else this.buildCastleAct();

      if (this.cb.onActChange) this.cb.onActChange(this.act);
    }

    // ACT 1: Open-World 3D Isometric Jungle
    buildJungleAct() {
      this.mapW = 34;
      this.mapH = 34;
      this.tiles = Array.from({ length: this.mapH }, () => Array(this.mapW).fill('grass'));

      // Two winding rivers across the jungle that you jump over!
      for (let y = 0; y < this.mapH; y++) {
        for (let x = 0; x < this.mapW; x++) {
          // River 1: diagonal band around x + y = 26..28
          const r1 = (x + y) - (26.5 + Math.sin(x * 0.42) * 1.4);
          // River 2: diagonal band around x + y = 41..43
          const r2 = (x + y) - (41.5 + Math.cos(y * 0.38) * 1.4);
          if (Math.abs(r1) < 1.15 || Math.abs(r2) < 1.15) {
            this.tiles[y][x] = 'water';
          }
          // Ruined village dirt plaza in SW (x: 2..9, y: 24..31)
          if (x >= 2 && x <= 9 && y >= 24 && y <= 31 && this.tiles[y][x] !== 'water') {
            this.tiles[y][x] = 'village';
          }
          // Spaceship stone landing pad in NE (x: 26..31, y: 2..7)
          if (x >= 26 && x <= 31 && y >= 2 && y <= 7) {
            this.tiles[y][x] = 'pad';
          }
        }
      }

      // Add a couple of sandy stepping islets in the rivers for extra open-world routes
      const islets = [[10, 16], [17, 9], [20, 21], [24, 17]];
      for (const [ix, iy] of islets) {
        if (ix >= 1 && ix < this.mapW - 1 && iy >= 1 && iy < this.mapH - 1) {
          this.tiles[iy][ix] = 'sand';
        }
      }

      // Ruined Village huts
      this.props.push({ type: 'hut', x: 3.4, y: 25.2, solid: true, r: 0.9 });
      this.props.push({ type: 'hut', x: 7.8, y: 29.8, solid: true, r: 0.9 });
      this.props.push({ type: 'hut', x: 3.2, y: 29.6, solid: true, r: 0.9 });

      // Jungle trees (avoiding start, pad, water, and main clearings)
      const seedRng = (s) => {
        let v = s;
        return () => { v = (v * 16807) % 2147483647; return (v - 1) / 2147483646; };
      };
      const rng = seedRng(1909);
      for (let i = 0; i < 65; i++) {
        const tx = Math.floor(rng() * (this.mapW - 2)) + 1;
        const ty = Math.floor(rng() * (this.mapH - 2)) + 1;
        if (this.tiles[ty][tx] !== 'grass') continue;
        if (dist(tx, ty, 5.5, 27.5) < 5.5) continue;
        if (dist(tx, ty, 28.5, 4.5) < 5.5) continue;
        if (this.props.some(p => dist(p.x, p.y, tx + 0.5, ty + 0.5) < 2.2)) continue;
        this.props.push({ type: 'jtree', x: tx + 0.5, y: ty + 0.5, solid: true, r: 0.55, variant: i % 2 });
      }

      // Bonus healing hearts hidden in jungle clearings
      for (const [hx, hy] of [[14, 24], [8, 13], [22, 26], [19, 10]]) {
        if (this.tiles[hy][hx] !== 'water') {
          this.pickups.push({ type: 'heart', x: hx + 0.5, y: hy + 0.5, z: 0.2, vz: 0 });
        }
      }

      // Spaceship parked in NE
      this.spaceshipPos = { x: 28.5, y: 4.5 };

      // Spawn Player in Ruined Village
      this.player = this.makePlayer(5.8, 27.4);
      this.cam.x = isoX(this.player.x, this.player.y);
      this.cam.y = isoY(this.player.x, this.player.y);

      // Spawn Jungle Enemies: Cheetahs & Gorillas
      const cheetahSpots = [
        [11, 25], [14, 19], [9, 17], [18, 15], [22, 11], [26, 15], [20, 6],
      ];
      for (const [cx, cy] of cheetahSpots) {
        if (this.tiles[cy][cx] !== 'water') {
          this.enemies.push({
            type: 'cheetah', x: cx + 0.5, y: cy + 0.5, z: 0,
            hp: 42, maxHp: 42, speed: 3.6, dmg: 14, r: 0.55,
            dir: -1, hurt: 0, atkCd: rand(0.5, 1.4), atkAnim: 0,
            burn: 0, burnTick: 0, state: 'idle', stateT: 0, dashVx: 0, dashVy: 0,
            homeX: cx + 0.5, homeY: cy + 0.5,
          });
        }
      }

      const gorillaSpots = [
        [15, 23], [12, 12], [21, 18], [24, 9], [27, 10],
      ];
      for (const [gx, gy] of gorillaSpots) {
        if (this.tiles[gy][gx] !== 'water') {
          this.enemies.push({
            type: 'gorilla', x: gx + 0.5, y: gy + 0.5, z: 0,
            hp: 78, maxHp: 78, speed: 2.15, dmg: 22, r: 0.72,
            dir: -1, hurt: 0, atkCd: rand(0.6, 1.5), atkAnim: 0,
            burn: 0, burnTick: 0, state: 'idle', stateT: 0,
            homeX: gx + 0.5, homeY: gy + 0.5,
          });
        }
      }

      this.showBanner('ACT 1: THE JUNGLE', 'Jump rivers, defeat gorillas & cheetahs, reach the Spaceship!', 3.6);
    }

    // ACT 2: Spaceship Flight
    buildSpaceshipAct() {
      const h = HEROES[this.heroId];
      this.player = this.makePlayer(0, 0);
      this.player.hp = h.maxHp;

      const stars = [];
      for (let i = 0; i < 95; i++) {
        stars.push({
          x: Math.random(),
          y: Math.random(),
          s: rand(1, 3),
          spd: rand(0.08, 0.32),
          c: i % 5 === 0 ? '#ffd43b' : (i % 3 === 0 ? '#99e9ff' : '#ffffff'),
        });
      }

      this.space = {
        px: 0.5,
        py: 0.78,
        tilt: 0,
        torpedoes: 5,
        laserCd: 0,
        torpCd: 0,
        progress: 0,
        duration: 48, // ~48s + mini-command UFO
        waveTimer: 1.0,
        waveIdx: 0,
        bossSpawned: false,
        bossDefeated: false,
        stars,
        aliens: [],
        lasers: [],
        alienShots: [],
        torpList: [],
        blasts: [],
        spacePickups: [],
      };

      this.showBanner('ACT 2: SPACESHIP FLIGHT', 'Unlimited lasers + 5 splash torpedoes vs Purple Aliens!', 3.6);
    }

    // ACT 3: The Golden Castle & Key Boss Fight
    buildCastleAct() {
      this.mapW = 36;
      this.mapH = 30;
      this.tiles = Array.from({ length: this.mapH }, () => Array(this.mapW).fill('gold'));

      // Outer golden walls
      for (let y = 0; y < this.mapH; y++) {
        for (let x = 0; x < this.mapW; x++) {
          if (x === 0 || y === 0 || x === this.mapW - 1 || y === this.mapH - 1) {
            this.tiles[y][x] = 'wall';
          }
        }
      }

      // Dividing walls creating 4 grand Golden Castle chambers (left -> right):
      // Wall 1 at x = 10 (Door 1 at y = 14..15)
      // Wall 2 at x = 19 (Door 2 at y = 14..15)
      // Wall 3 at x = 27 (Door 3 Throne Room at y = 14..15)
      for (const wx of [10, 19, 27]) {
        for (let y = 1; y < this.mapH - 1; y++) {
          if (y === 14 || y === 15) continue;
          this.tiles[y][wx] = 'wall';
        }
      }

      // Carpet runway down the middle
      for (let x = 2; x < this.mapW - 2; x++) {
        this.tiles[14][x] = 'carpet';
        this.tiles[15][x] = 'carpet';
      }

      // 3 Locked Golden Doors
      this.doors = [
        { id: 1, x: 10.5, y: 14.5, open: false, reqKeys: 1, reqTwins: false, label: 'Door 1 (1 Key)' },
        { id: 2, x: 19.5, y: 14.5, open: false, reqKeys: 1, reqTwins: false, label: 'Door 2 (1 Key)' },
        { id: 3, x: 27.5, y: 14.5, open: false, reqKeys: 1, reqTwins: true, label: 'Throne Door (Defeat 3 Twins + 1 Key)' },
      ];

      // Key Trees — kick a tree and a key falls!
      this.keyTrees = [
        // Chamber 1 (Courtyard)
        { x: 5.5, y: 6.5, keysLeft: 1, shake: 0, kickCd: 0 },
        { x: 6.5, y: 23.5, keysLeft: 1, shake: 0, kickCd: 0 },
        // Chamber 2 (Gallery)
        { x: 14.5, y: 6.5, keysLeft: 1, shake: 0, kickCd: 0 },
        { x: 15.5, y: 23.5, keysLeft: 1, shake: 0, kickCd: 0 },
        // Chamber 3 (Sanctum)
        { x: 23.5, y: 7.5, keysLeft: 1, shake: 0, kickCd: 0 },
        { x: 23.5, y: 22.5, keysLeft: 0, shake: 0, kickCd: 0 }, // decoy/extra tree that drops heart!
      ];

      // Healing hearts in alcoves
      this.pickups.push({ type: 'heart', x: 12.5, y: 25.5, z: 0.2, vz: 0 });
      this.pickups.push({ type: 'heart', x: 21.5, y: 4.5, z: 0.2, vz: 0 });
      this.pickups.push({ type: 'heart', x: 29.5, y: 24.5, z: 0.2, vz: 0 });

      // Spawn Player at Castle Entrance
      this.player = this.makePlayer(3.5, 14.8);
      this.cam.x = isoX(this.player.x, this.player.y);
      this.cam.y = isoY(this.player.x, this.player.y);

      // Chamber 1 Guards: Class B (Black Rat with Black Nunchucks) & Class A (Red Rat with 2 Swords)
      this.spawnRat('B', 7.5, 11.0);
      this.spawnRat('B', 7.5, 18.5);
      this.spawnRat('A', 8.5, 14.5);

      // Chamber 2 Guards: Class A & Class B squad
      this.spawnRat('A', 13.5, 11.5);
      this.spawnRat('A', 16.5, 17.5);
      this.spawnRat('B', 15.0, 14.5);
      this.spawnRat('B', 17.2, 10.5);

      // Chamber 3 Guards: CLASS C — The 3 Twin Karate Rats protecting Key!
      this.spawnRat('C', 23.0, 12.2);
      this.spawnRat('C', 24.4, 14.8);
      this.spawnRat('C', 23.0, 17.4);

      // Chamber 4 (Throne Room): THE VILLAIN — KEY!
      this.enemies.push({
        type: 'key_boss',
        x: 32.0, y: 14.8, z: 0,
        hp: 260, maxHp: 260,
        speed: 3.1, dmg: 20, r: 0.78,
        dir: -1, hurt: 0, atkCd: 1.5, atkAnim: 0,
        burn: 0, burnTick: 0,
        state: 'wait', stateT: 0, pattern: 0,
        homeX: 32.0, homeY: 14.8,
      });

      this.showBanner('ACT 3: THE GOLDEN CASTLE', 'Kick Key Trees for keys! Defeat the Karate Rats & KEY!', 3.8);
    }

    spawnRat(ratClass, x, y) {
      const cfg = {
        A: { hp: 72, speed: 3.05, dmg: 20 }, // Red rat with 2 swords
        B: { hp: 56, speed: 2.8, dmg: 15 },  // Black rat with black nunchucks
        C: { hp: 82, speed: 3.45, dmg: 18 }, // 3 Twin karate rats protecting Key
      }[ratClass];
      this.enemies.push({
        type: 'rat',
        ratClass,
        x, y, z: 0,
        hp: cfg.hp, maxHp: cfg.hp,
        speed: cfg.speed, dmg: cfg.dmg,
        r: 0.56,
        dir: -1, hurt: 0, atkCd: rand(0.4, 1.1), atkAnim: 0,
        burn: 0, burnTick: 0,
        state: 'idle', stateT: 0,
        homeX: x, homeY: y,
      });
    }

    // -----------------------------------------------------------------------
    // UPDATE LOOP
    // -----------------------------------------------------------------------
    update(dt) {
      this.time += dt;
      this.runTime += dt;
      if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 2.5);
      if (this.banner.timer > 0) this.banner.timer = Math.max(0, this.banner.timer - dt);

      if (this.act === 2) {
        this.updateSpaceAct(dt);
      } else {
        this.updateIsoAct(dt);
      }

      this.updateParticles(dt);
      if (this.cb.onHudUpdate) this.cb.onHudUpdate(this.getHudState());
    }

    getMoveInput() {
      let ix = 0, iy = 0;
      if (this.keys['ArrowLeft'] || this.keys['KeyA']) ix -= 1;
      if (this.keys['ArrowRight'] || this.keys['KeyD']) ix += 1;
      if (this.keys['ArrowUp'] || this.keys['KeyW']) iy -= 1;
      if (this.keys['ArrowDown'] || this.keys['KeyS']) iy += 1;
      if (this.joy.active) {
        ix = this.joy.x;
        iy = this.joy.y;
      }
      const m = Math.hypot(ix, iy);
      if (m > 1) { ix /= m; iy /= m; }
      return { ix, iy };
    }

    isPrimaryDown() {
      return !!(this.btn.primary || this.keys['KeyJ'] || this.keys['KeyZ'] || this.keys['Enter']);
    }

    isSecondaryDown() {
      return !!(this.btn.secondary || this.keys['KeyK'] || this.keys['KeyX'] || this.keys['ShiftLeft'] || this.keys['ShiftRight']);
    }

    isJumpDown() {
      return !!(this.btn.jump || this.keys['Space']);
    }

    // -----------------------------------------------------------------------
    // ISOMETRIC ACTS (1 & 3) UPDATE
    // -----------------------------------------------------------------------
    updateIsoAct(dt) {
      const p = this.player;
      const h = HEROES[this.heroId];

      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (p.hurt > 0) p.hurt = Math.max(0, p.hurt - dt);
      if (p.atkCd > 0) p.atkCd = Math.max(0, p.atkCd - dt);
      if (p.secCd > 0) p.secCd = Math.max(0, p.secCd - dt);
      if (p.atkAnim > 0) p.atkAnim = Math.max(0, p.atkAnim - dt * 3.5);

      // Lampy Cloud Shield 5-second recharge
      if (this.heroId === 'lampy' && !p.cloudReady) {
        p.cloudTimer -= dt;
        if (p.cloudTimer <= 0) {
          p.cloudReady = true;
          p.cloudTimer = 0;
          this.addFloater(p.x, p.y, p.z + 1.2, 'CLOUD READY!', '#7be3ff');
          SFX.heal();
        }
      }

      // Angel Wing Shield toggle / stamina
      const secDown = this.isSecondaryDown();
      if (this.heroId === 'angel') {
        if (secDown && p.shieldEnergy > 0.08) {
          p.shielding = true;
          p.shieldEnergy = Math.max(0, p.shieldEnergy - dt * 0.42);
        } else {
          p.shielding = false;
          p.shieldEnergy = Math.min(1, p.shieldEnergy + dt * 0.28);
        }
      }

      // Screen-space input converted to isometric world movement!
      // Screen Right (+sx) => (+wx, -wy); Screen Down (+sy) => (+wx, +wy)
      const { ix, iy } = this.getMoveInput();
      let wx = ix + iy;
      let wy = iy - ix;
      const wm = Math.hypot(wx, wy);
      if (wm > 0.05) {
        wx /= wm; wy /= wm;
        const speedMult = p.shielding ? 0.52 : 1.0;
        const spd = h.speed * speedMult;
        this.tryMovePlayer(wx * spd * dt, wy * spd * dt);
        p.aimX = wx;
        p.aimY = wy;
        if (Math.abs(ix) > 0.12) p.dir = ix > 0 ? 1 : -1;
        p.moving = true;
      } else {
        p.moving = false;
      }

      // Jump (essential for jumping across rivers in Jungle & dodging in Castle)
      const jumpDown = this.isJumpDown();
      if (jumpDown && !this._jumpPrev && p.z <= 0.01) {
        p.vz = this.heroId === 'flyer' ? 9.6 : 8.9;
        SFX.jump();
        this.spawnParticles(p.x, p.y, 0.05, '#ffffff', 6, 1.8, 0.35);
      }
      this._jumpPrev = jumpDown;

      // Gravity on Z
      if (p.z > 0 || p.vz !== 0) {
        p.z += p.vz * dt;
        p.vz -= 22.5 * dt;
        if (p.z <= 0) {
          p.z = 0;
          p.vz = 0;
        }
      }

      // Tile check (Water in Jungle!)
      const tile = this.getTile(Math.floor(p.x), Math.floor(p.y));
      if (tile === 'water') {
        if (p.z <= 0.05) {
          // Splashed into river! Bounce back to last dry bank
          SFX.splash();
          this.spawnParticles(p.x, p.y, 0.1, '#7ce8ff', 14, 3.2, 0.5);
          p.x = p.lastSafeX;
          p.y = p.lastSafeY;
          p.z = 0.5;
          p.vz = 4.2;
          this.addFloater(p.x, p.y, 1.0, 'SPLASH! JUMP!', '#7ce8ff');
        }
      } else if (tile !== 'wall') {
        p.lastSafeX = p.x;
        p.lastSafeY = p.y;
      }

      // Primary Attack (also kicks nearby Key Trees in Act 3!)
      if (this.isPrimaryDown() && p.atkCd <= 0 && !p.shielding) {
        if (!this.tryKickKeyTree()) {
          this.performPrimaryAttack();
        }
      }

      // Secondary Ability (Lampy Dash / Flyer Wind Gust)
      if (secDown && !this._secPrev && p.secCd <= 0 && this.heroId !== 'angel') {
        if (!this.tryKickKeyTree()) {
          this.performSecondaryAbility();
        }
      }
      this._secPrev = secDown;

      // Update Key Trees shake
      for (const tree of this.keyTrees) {
        if (tree.shake > 0) tree.shake = Math.max(0, tree.shake - dt * 2.5);
        if (tree.kickCd > 0) tree.kickCd = Math.max(0, tree.kickCd - dt);
      }

      // Check Locked Doors in Act 3
      if (this.act === 3) {
        this.updateDoors();
      }

      // Check Spaceship Boarding in Act 1
      if (this.act === 1 && this.spaceshipPos) {
        if (dist(p.x, p.y, this.spaceshipPos.x, this.spaceshipPos.y) < 1.6) {
          SFX.actClear();
          this.score += 500;
          if (!this.actsCleared.includes(1)) this.actsCleared.push(1);
          if (this.cb.onUnlockAct) this.cb.onUnlockAct(2);
          this.loadAct(2);
          return;
        }
      }

      // Update Pickups
      for (let i = this.pickups.length - 1; i >= 0; i--) {
        const pk = this.pickups[i];
        if (pk.vx) {
          pk.x += pk.vx * dt;
          pk.y += pk.vy * dt;
          pk.vx *= 0.92;
          pk.vy *= 0.92;
        }
        if (pk.z > 0.12 || pk.vz) {
          pk.z += pk.vz * dt;
          pk.vz -= 18 * dt;
          if (pk.z < 0.12) { pk.z = 0.12; pk.vz = 0; }
        }
        if (dist(p.x, p.y, pk.x, pk.y) < 1.05) {
          if (pk.type === 'heart') {
            p.hp = Math.min(p.maxHp, p.hp + 30);
            SFX.heal();
            this.addFloater(p.x, p.y, 1.1, '+30 HP', '#5ce68a');
            this.spawnParticles(pk.x, pk.y, 0.3, '#ff6b9d', 10, 2.2, 0.45);
          } else if (pk.type === 'key') {
            p.keysHeld += 1;
            this.score += 150;
            SFX.keyPickup();
            this.addFloater(p.x, p.y, 1.2, '+1 GOLDEN KEY!', '#ffd43b');
            this.spawnParticles(pk.x, pk.y, 0.3, '#ffd43b', 14, 2.6, 0.5);
          }
          this.pickups.splice(i, 1);
        }
      }

      this.updateIsoProjectiles(dt);
      this.updateIsoHazards(dt);
      this.updateIsoEnemies(dt);

      // Smooth Camera follow
      const targetCx = isoX(p.x, p.y);
      const targetCy = isoY(p.x, p.y, 0);
      this.cam.x += (targetCx - this.cam.x) * Math.min(1, dt * 7);
      this.cam.y += (targetCy - this.cam.y) * Math.min(1, dt * 7);
    }

    getTile(tx, ty) {
      if (tx < 0 || ty < 0 || tx >= this.mapW || ty >= this.mapH) return 'wall';
      return this.tiles[ty][tx];
    }

    isBlocked(x, y, r = 0.38) {
      const checks = [[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]];
      for (const [cx, cy] of checks) {
        if (this.getTile(Math.floor(cx), Math.floor(cy)) === 'wall') return true;
      }
      for (const prop of this.props) {
        if (prop.solid && dist(x, y, prop.x, prop.y) < prop.r + r) return true;
      }
      for (const tree of this.keyTrees) {
        if (dist(x, y, tree.x, tree.y) < 0.55 + r) return true;
      }
      for (const door of this.doors) {
        if (!door.open && Math.abs(x - door.x) < 0.55 + r && Math.abs(y - door.y) < 1.15 + r) return true;
      }
      return false;
    }

    tryMovePlayer(dx, dy) {
      const p = this.player;
      if (!this.isBlocked(p.x + dx, p.y)) p.x += dx;
      if (!this.isBlocked(p.x, p.y + dy)) p.y += dy;
    }

    tryKickKeyTree() {
      if (this.act !== 3) return false;
      const p = this.player;
      for (const tree of this.keyTrees) {
        if (dist(p.x, p.y, tree.x, tree.y) < 1.85 && tree.kickCd <= 0) {
          tree.shake = 1;
          tree.kickCd = 0.55;
          p.atkCd = 0.32;
          p.atkAnim = 1;
          SFX.kickTree();
          this.spawnParticles(tree.x, tree.y, 1.1, '#48d988', 12, 2.5, 0.5);
          if (tree.keysLeft > 0) {
            tree.keysLeft--;
            SFX.keyDrop();
            const ang = Math.atan2(p.y - tree.y, p.x - tree.x) + rand(-0.4, 0.4);
            this.pickups.push({
              type: 'key',
              x: tree.x + Math.cos(ang) * 0.5,
              y: tree.y + Math.sin(ang) * 0.5,
              z: 1.5,
              vx: Math.cos(ang) * 3.1,
              vy: Math.sin(ang) * 3.1,
              vz: 4.5,
            });
            this.addFloater(tree.x, tree.y, 1.7, 'KEY FELL!', '#ffd43b');
          } else if (!tree.heartDropped) {
            tree.heartDropped = true;
            const ang = Math.atan2(p.y - tree.y, p.x - tree.x);
            this.pickups.push({
              type: 'heart',
              x: tree.x + Math.cos(ang) * 0.7,
              y: tree.y + Math.sin(ang) * 0.7,
              z: 1.4,
              vx: Math.cos(ang) * 2.4,
              vy: Math.sin(ang) * 2.4,
              vz: 4.0,
            });
            this.addFloater(tree.x, tree.y, 1.6, 'HEART!', '#ff6b9d');
          } else {
            this.addFloater(tree.x, tree.y, 1.6, 'EMPTY TREE', '#d8d8e8');
          }
          return true;
        }
      }
      return false;
    }

    findAutoAim(maxRange = 9.5) {
      const p = this.player;
      let best = null;
      let bestD = maxRange;
      for (const e of this.enemies) {
        const d = dist(p.x, p.y, e.x, e.y);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
      if (best) {
        const d = Math.max(0.01, dist(p.x, p.y, best.x, best.y));
        return { ax: (best.x - p.x) / d, ay: (best.y - p.y) / d };
      }
      return { ax: p.aimX, ay: p.aimY };
    }

    performPrimaryAttack() {
      const p = this.player;
      p.atkAnim = 1;
      const { ax, ay } = this.findAutoAim(9.5);

      if (this.heroId === 'lampy') {
        // Lightning bolt with splash burn!
        p.atkCd = 0.44;
        SFX.lightning();
        this.projectiles.push({
          type: 'lightning',
          fromPlayer: true,
          x: p.x + ax * 0.4,
          y: p.y + ay * 0.4,
          z: p.z + 0.55,
          vx: ax * 11.5,
          vy: ay * 11.5,
          dmg: 22,
          splash: 2.0,
          life: 0.85,
        });
      } else if (this.heroId === 'angel') {
        // Spinning golden crown (high physical damage)
        p.atkCd = 0.36;
        SFX.crown();
        this.projectiles.push({
          type: 'crown',
          fromPlayer: true,
          x: p.x + ax * 0.4,
          y: p.y + ay * 0.4,
          z: p.z + 0.55,
          vx: ax * 12.2,
          vy: ay * 12.2,
          dmg: 28,
          life: 0.9,
        });
      } else {
        // Flyer: Multiple tails hit like spikes from short distance!
        p.atkCd = 0.30;
        SFX.tailSpike();
        this.spawnParticles(p.x + ax * 0.85, p.y + ay * 0.85, p.z + 0.4, '#ffae42', 12, 3.6, 0.28);
        this.hazards.push({
          type: 'tail_arc',
          x: p.x + ax * 0.65,
          y: p.y + ay * 0.65,
          r: 1.95,
          life: 0.16,
          maxLife: 0.16,
          fromPlayer: true,
        });
        for (const e of this.enemies) {
          if (dist(p.x + ax * 0.5, p.y + ay * 0.5, e.x, e.y) <= 2.25) {
            this.damageEnemy(e, 32, ax * 2.5, ay * 2.5);
          }
        }
      }
    }

    performSecondaryAbility() {
      const p = this.player;
      const { ax, ay } = this.findAutoAim(10.5);
      if (this.heroId === 'flyer') {
        // Flyer: Blow wind from distance (damage + strong knockback)
        p.secCd = 0.95;
        p.atkAnim = 1;
        SFX.wind();
        this.projectiles.push({
          type: 'wind',
          fromPlayer: true,
          x: p.x + ax * 0.5,
          y: p.y + ay * 0.5,
          z: p.z + 0.5,
          vx: ax * 9.8,
          vy: ay * 9.8,
          dmg: 18,
          knock: 4.5,
          r: 1.15,
          life: 0.95,
          pierce: true,
          hitIds: new Set(),
        });
      } else if (this.heroId === 'lampy') {
        // Quick spark dash
        p.secCd = 1.6;
        SFX.jump();
        this.tryMovePlayer(p.aimX * 1.4, p.aimY * 1.4);
        this.spawnParticles(p.x, p.y, 0.3, '#38d9ff', 10, 3, 0.35);
      }
    }

    updateDoors() {
      const p = this.player;
      const twinsAlive = this.enemies.filter(e => e.type === 'rat' && e.ratClass === 'C').length;
      for (const d of this.doors) {
        if (d.open) continue;
        if (dist(p.x, p.y, d.x, d.y) < 1.85) {
          if (d.reqTwins && twinsAlive > 0) {
            if (this.banner.timer <= 0) {
              this.showBanner('LOCKED BY THE 3 TWIN RATS!', `Defeat all ${twinsAlive} Class C twin karate rats first!`, 2.0);
            }
            continue;
          }
          if (p.keysHeld >= d.reqKeys) {
            p.keysHeld -= d.reqKeys;
            d.open = true;
            this.score += 200;
            SFX.doorUnlock();
            this.spawnParticles(d.x, d.y, 0.8, '#ffd43b', 22, 3.8, 0.65);
            this.addFloater(d.x, d.y, 1.6, 'DOOR OPEN!', '#ffd43b');
            if (d.id === 3) {
              this.showBanner('BOSS: KEY!', 'Watch out for her explosive thrown keys!', 3.2);
            }
          } else if (this.banner.timer <= 0) {
            this.showBanner('NEED A GOLDEN KEY!', 'Kick a glowing Key Tree to knock down a key!', 2.0);
          }
        }
      }
    }

    updateIsoProjectiles(dt) {
      const p = this.player;
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const pr = this.projectiles[i];
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        pr.life -= dt;

        // Wall / closed door collision
        const hitWall = this.getTile(Math.floor(pr.x), Math.floor(pr.y)) === 'wall'
          || this.doors.some(d => !d.open && Math.abs(pr.x - d.x) < 0.55 && Math.abs(pr.y - d.y) < 1.15);

        if (hitWall || pr.life <= 0) {
          if (pr.type === 'key_bomb') this.detonateKeyBomb(pr.x, pr.y);
          else if (pr.type === 'lightning' && hitWall) this.triggerLightningSplash(pr.x, pr.y, pr.dmg * 0.6, pr.splash);
          this.projectiles.splice(i, 1);
          continue;
        }

        if (pr.fromPlayer) {
          let hit = false;
          for (const e of this.enemies) {
            if (pr.hitIds && pr.hitIds.has(e)) continue;
            if (dist(pr.x, pr.y, e.x, e.y) < (e.r + (pr.r || 0.45))) {
              if (pr.type === 'lightning') {
                this.triggerLightningSplash(pr.x, pr.y, pr.dmg, pr.splash);
                hit = true;
                break;
              } else if (pr.type === 'crown') {
                this.damageEnemy(e, pr.dmg, pr.vx * 0.14, pr.vy * 0.14);
                this.spawnParticles(pr.x, pr.y, 0.5, '#ffd43b', 10, 2.8, 0.35);
                hit = true;
                break;
              } else if (pr.type === 'wind') {
                pr.hitIds.add(e);
                const m = Math.max(0.1, Math.hypot(pr.vx, pr.vy));
                this.damageEnemy(e, pr.dmg, (pr.vx / m) * pr.knock, (pr.vy / m) * pr.knock);
                this.spawnParticles(e.x, e.y, 0.5, '#b8f4ff', 8, 2.5, 0.35);
              }
            }
          }
          if (hit) this.projectiles.splice(i, 1);
        } else {
          // Enemy projectile (Key's explosive thrown keys!)
          if (dist(pr.x, pr.y, p.x, p.y) < 0.85 && p.z < 0.9) {
            if (pr.type === 'key_bomb') {
              this.detonateKeyBomb(pr.x, pr.y);
            } else {
              this.damagePlayer(pr.dmg || 16);
            }
            this.projectiles.splice(i, 1);
          }
        }
      }
    }

    triggerLightningSplash(x, y, dmg, radius) {
      SFX.burnPop();
      this.shake = Math.max(this.shake, 0.25);
      this.hazards.push({ type: 'burn_ring', x, y, r: radius, life: 0.32, maxLife: 0.32, fromPlayer: true });
      this.spawnParticles(x, y, 0.4, '#ffe44d', 14, 3.4, 0.45);
      this.spawnParticles(x, y, 0.4, '#ff7733', 8, 2.6, 0.45);
      for (const e of this.enemies) {
        if (dist(x, y, e.x, e.y) <= radius + e.r) {
          this.damageEnemy(e, dmg, 0, 0);
          e.burn = 2.6; // Burn DoT!
        }
      }
    }

    detonateKeyBomb(x, y) {
      SFX.explosion();
      this.shake = Math.max(this.shake, 0.48);
      this.hazards.push({ type: 'key_blast', x, y, r: 2.25, life: 0.38, maxLife: 0.38, fromPlayer: false });
      this.spawnParticles(x, y, 0.4, '#ff5938', 18, 4.4, 0.55);
      this.spawnParticles(x, y, 0.4, '#ffd43b', 14, 3.8, 0.55);
      const p = this.player;
      if (dist(x, y, p.x, p.y) <= 2.25 && p.z < 1.0) {
        this.damagePlayer(22);
      }
    }

    updateIsoHazards(dt) {
      for (let i = this.hazards.length - 1; i >= 0; i--) {
        const hz = this.hazards[i];
        hz.life -= dt;
        if (hz.type === 'key_telegraph' && hz.life <= 0) {
          this.detonateKeyBomb(hz.x, hz.y);
          this.hazards.splice(i, 1);
          continue;
        }
        if (hz.life <= 0) this.hazards.splice(i, 1);
      }
    }

    updateIsoEnemies(dt) {
      const p = this.player;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.hurt > 0) e.hurt = Math.max(0, e.hurt - dt);
        if (e.atkCd > 0) e.atkCd = Math.max(0, e.atkCd - dt);
        if (e.atkAnim > 0) e.atkAnim = Math.max(0, e.atkAnim - dt * 3);

        // Lightning burn DoT
        if (e.burn > 0) {
          e.burn -= dt;
          e.burnTick -= dt;
          if (e.burnTick <= 0) {
            e.burnTick = 0.65;
            this.damageEnemy(e, 6, 0, 0, true);
            this.spawnParticles(e.x, e.y, 0.5, '#ff8833', 4, 1.4, 0.3);
          }
        }

        if (e.hp <= 0) {
          this.onEnemyDefeated(e);
          this.enemies.splice(i, 1);
          continue;
        }

        const d = dist(e.x, e.y, p.x, p.y);
        const dx = (p.x - e.x) / Math.max(0.01, d);
        const dy = (p.y - e.y) / Math.max(0.01, d);
        if (Math.abs(dx - dy) > 0.08) e.dir = (dx - dy) > 0 ? 1 : -1;

        if (e.type === 'key_boss') {
          this.updateKeyBoss(e, dt, d, dx, dy);
          continue;
        }

        // Aggro range (also don't aggro through closed castle walls)
        const aggro = this.act === 3 ? 8.5 : 9.0;
        if (d > aggro) continue;
        if (this.act === 3 && !this.sameCastleRoom(e.x, p.x)) continue;

        if (e.type === 'cheetah') {
          if (e.state === 'charge') {
            e.stateT -= dt;
            this.tryMoveEnemy(e, e.dashVx * dt, e.dashVy * dt);
            if (dist(e.x, e.y, p.x, p.y) < 0.95 && p.z < 0.65) {
              this.damagePlayer(e.dmg);
              e.state = 'idle';
              e.atkCd = 1.1;
            }
            if (e.stateT <= 0) { e.state = 'idle'; e.atkCd = 1.0; }
          } else if (d < 4.8 && e.atkCd <= 0) {
            e.state = 'charge';
            e.stateT = 0.48;
            e.dashVx = dx * 7.6;
            e.dashVy = dy * 7.6;
          } else {
            this.tryMoveEnemy(e, dx * e.speed * dt, dy * e.speed * dt);
          }
        } else {
          // Gorilla & Karate Rats (melee)
          if (d > 1.05) {
            this.tryMoveEnemy(e, dx * e.speed * dt, dy * e.speed * dt);
          }
          if (d < 1.35 && e.atkCd <= 0) {
            e.atkAnim = 1;
            e.atkCd = e.type === 'gorilla' ? 1.35 : (e.ratClass === 'C' ? 0.78 : 1.0);
            if (p.z < 0.65) this.damagePlayer(e.dmg);
          }
        }
      }
    }

    sameCastleRoom(ex, px) {
      const roomOf = (x) => (x < 10 ? 0 : (x < 19 ? 1 : (x < 27 ? 2 : 3)));
      const re = roomOf(ex), rp = roomOf(px);
      if (re === rp) return true;
      // Allow aggro across opened doors
      const minR = Math.min(re, rp), maxR = Math.max(re, rp);
      for (let r = minR; r < maxR; r++) {
        if (!this.doors[r] || !this.doors[r].open) return false;
      }
      return true;
    }

    updateKeyBoss(e, dt, d, dx, dy) {
      const p = this.player;
      if (!this.doors[2] || !this.doors[2].open) return;

      // Strafe & keep medium distance while throwing explosive keys!
      const ideal = 5.4;
      let mx = 0, my = 0;
      if (d < ideal - 1.2) { mx = -dx; my = -dy; }
      else if (d > ideal + 1.5) { mx = dx; my = dy; }
      else {
        const s = Math.sin(this.time * 1.4) >= 0 ? 1 : -1;
        mx = -dy * s;
        my = dx * s;
      }
      this.tryMoveEnemy(e, mx * e.speed * dt, my * e.speed * dt);

      if (e.atkCd <= 0) {
        e.atkAnim = 1;
        e.pattern = (e.pattern + 1) % 3;
        SFX.bossThrow();

        if (e.pattern === 0) {
          // Single fast explosive key
          this.projectiles.push({
            type: 'key_bomb', fromPlayer: false,
            x: e.x, y: e.y, z: 0.65,
            vx: dx * 7.8, vy: dy * 7.8, dmg: 20, life: 1.5,
          });
          e.atkCd = 1.25;
        } else if (e.pattern === 1) {
          // 3-key explosive fan spread
          const base = Math.atan2(dy, dx);
          for (const off of [-0.34, 0, 0.34]) {
            this.projectiles.push({
              type: 'key_bomb', fromPlayer: false,
              x: e.x, y: e.y, z: 0.65,
              vx: Math.cos(base + off) * 6.8,
              vy: Math.sin(base + off) * 6.8,
              dmg: 18, life: 1.4,
            });
          }
          e.atkCd = 1.85;
        } else {
          // Targeted explosive key rain (telegraphed red blast zones!)
          for (let k = 0; k < 3; k++) {
            const tx = clamp(p.x + rand(-2.2, 2.2), 28.5, 34.2);
            const ty = clamp(p.y + rand(-2.2, 2.2), 2.5, 27.5);
            this.hazards.push({ type: 'key_telegraph', x: tx, y: ty, r: 2.2, life: 1.05, maxLife: 1.05, fromPlayer: false });
          }
          e.atkCd = 1.9;
        }
      }
    }

    tryMoveEnemy(e, dx, dy) {
      const blocked = (nx, ny) => {
        const t = this.getTile(Math.floor(nx), Math.floor(ny));
        if (t === 'wall' || t === 'water') return true;
        if (this.doors.some(d => !d.open && Math.abs(nx - d.x) < 0.7 && Math.abs(ny - d.y) < 1.3)) return true;
        return false;
      };
      if (!blocked(e.x + dx, e.y)) e.x += dx;
      if (!blocked(e.x, e.y + dy)) e.y += dy;
    }

    damageEnemy(e, amount, kx = 0, ky = 0, isBurn = false) {
      e.hp -= amount;
      e.hurt = 0.25;
      if (kx || ky) this.tryMoveEnemy(e, kx * 0.22, ky * 0.22);
      if (!isBurn) SFX.hitEnemy();
      this.addFloater(e.x, e.y, 1.1, `-${Math.round(amount)}`, isBurn ? '#ff9944' : '#fff3a1');
    }

    onEnemyDefeated(e) {
      this.enemiesDefeated += 1;
      const pts = e.type === 'key_boss' ? 2000 : (e.type === 'gorilla' || e.ratClass === 'C' ? 250 : 120);
      this.score += pts;
      this.spawnParticles(e.x, e.y, 0.5, '#ffd43b', e.type === 'key_boss' ? 40 : 14, 3.8, 0.6);

      if (e.type === 'key_boss') {
        SFX.victory();
        this.shake = 0.8;
        if (!this.actsCleared.includes(3)) this.actsCleared.push(3);
        this.running = false;
        if (this.cb.onVictory) this.cb.onVictory(this.getEndStats(true));
        return;
      }

      SFX.enemyDefeat();
      if (Math.random() < 0.34) {
        this.pickups.push({ type: 'heart', x: e.x, y: e.y, z: 0.35, vz: 3.2 });
      }
    }

    damagePlayer(amount) {
      const p = this.player;
      if (p.invuln > 0) return;

      // Angel Wing Shield blocks hits!
      if (this.heroId === 'angel' && p.shielding) {
        SFX.shieldBlock();
        p.invuln = 0.35;
        this.addFloater(p.x, p.y, p.z + 1.2, 'BLOCKED!', '#ffd43b');
        this.spawnParticles(p.x, p.y, 0.5, '#ffe875', 10, 2.8, 0.35);
        return;
      }

      // Lampy Cloud Shield absorbs 1 hit, recharges in 5s!
      if (this.heroId === 'lampy' && p.cloudReady) {
        p.cloudReady = false;
        p.cloudTimer = 5.0;
        p.invuln = 0.7;
        SFX.cloudAbsorb();
        this.addFloater(p.x, p.y, p.z + 1.3, 'CLOUD ABSORBED!', '#8ce8ff');
        this.spawnParticles(p.x, p.y, 0.8, '#ffffff', 16, 3.2, 0.5);
        return;
      }

      p.hp = Math.max(0, p.hp - amount);
      p.invuln = 0.85;
      p.hurt = 0.45;
      this.shake = Math.max(this.shake, 0.4);
      SFX.playerHurt();
      this.addFloater(p.x, p.y, p.z + 1.1, `-${amount}`, '#ff5c77');

      if (p.hp <= 0) {
        SFX.gameOver();
        this.running = false;
        if (this.cb.onGameOver) this.cb.onGameOver(this.getEndStats(false));
      }
    }

    // -----------------------------------------------------------------------
    // ACT 2: SPACESHIP FLIGHT UPDATE
    // -----------------------------------------------------------------------
    updateSpaceAct(dt) {
      const sp = this.space;
      const p = this.player;
      if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
      if (p.hurt > 0) p.hurt = Math.max(0, p.hurt - dt);
      if (sp.laserCd > 0) sp.laserCd = Math.max(0, sp.laserCd - dt);
      if (sp.torpCd > 0) sp.torpCd = Math.max(0, sp.torpCd - dt);

      // Stars scroll
      for (const st of sp.stars) {
        st.y += st.spd * dt;
        if (st.y > 1.02) { st.y = -0.02; st.x = Math.random(); }
      }

      // Move spaceship
      const { ix, iy } = this.getMoveInput();
      sp.px = clamp(sp.px + ix * 0.68 * dt, 0.08, 0.92);
      sp.py = clamp(sp.py + iy * 0.62 * dt, 0.16, 0.90);
      sp.tilt += (ix * 0.34 - sp.tilt) * Math.min(1, dt * 10);

      // Unlimited Lasers (Primary or Space)
      if ((this.isPrimaryDown() || this.isJumpDown()) && sp.laserCd <= 0) {
        sp.laserCd = 0.14;
        SFX.laser();
        sp.lasers.push({ x: sp.px - 0.022, y: sp.py - 0.04, vy: -1.35 });
        sp.lasers.push({ x: sp.px + 0.022, y: sp.py - 0.04, vy: -1.35 });
      }

      // 5 Splash-Damage Torpedoes (Secondary)
      const secDown = this.isSecondaryDown();
      if (secDown && !this._secPrev && sp.torpCd <= 0 && sp.torpedoes > 0) {
        sp.torpedoes -= 1;
        sp.torpCd = 0.6;
        SFX.torpedo();
        sp.torpList.push({ x: sp.px, y: sp.py - 0.05, vy: -0.78 });
      }
      this._secPrev = secDown;

      // Progress & Purple Alien Waves
      if (!sp.bossSpawned) {
        sp.progress = Math.min(sp.duration, sp.progress + dt);
        sp.waveTimer -= dt;
        if (sp.waveTimer <= 0 && sp.progress < sp.duration - 2) {
          sp.waveIdx += 1;
          const count = Math.min(5, 2 + Math.floor(sp.waveIdx / 2));
          for (let k = 0; k < count; k++) {
            const lane = (k + 0.5) / count;
            sp.aliens.push({
              x: clamp(lane + rand(-0.06, 0.06), 0.1, 0.9),
              y: -0.06 - k * 0.05,
              vx: rand(-0.14, 0.14),
              vy: rand(0.14, 0.24),
              hp: 26,
              maxHp: 26,
              shootCd: rand(0.8, 2.0),
              hurt: 0,
              boss: false,
            });
          }
          sp.waveTimer = Math.max(2.1, 3.4 - sp.waveIdx * 0.1);
        }
        if (sp.progress >= sp.duration) {
          sp.bossSpawned = true;
          this.showBanner('PURPLE ALIEN COMMANDER!', 'Use your lasers & torpedoes to reach the Golden Castle!', 2.8);
          sp.aliens.push({
            x: 0.5, y: -0.1, vx: 0.22, vy: 0.12,
            hp: 200, maxHp: 200, shootCd: 1.0, hurt: 0, boss: true,
          });
        }
      }

      // Update lasers
      for (let i = sp.lasers.length - 1; i >= 0; i--) {
        const l = sp.lasers[i];
        l.y += l.vy * dt;
        if (l.y < -0.05) { sp.lasers.splice(i, 1); continue; }
        for (const a of sp.aliens) {
          const hr = a.boss ? 0.085 : 0.05;
          if (dist(l.x, l.y, a.x, a.y) < hr) {
            a.hp -= 12;
            a.hurt = 0.16;
            SFX.hitEnemy();
            this.spawnParticles(l.x, l.y, 0, '#7ce8ff', 4, 0.22, 0.28, true);
            sp.lasers.splice(i, 1);
            break;
          }
        }
      }

      // Update torpedoes (splash damage!)
      for (let i = sp.torpList.length - 1; i >= 0; i--) {
        const tp = sp.torpList[i];
        tp.y += tp.vy * dt;
        let boom = tp.y < 0.18;
        if (!boom) {
          for (const a of sp.aliens) {
            if (dist(tp.x, tp.y, a.x, a.y) < (a.boss ? 0.1 : 0.065)) { boom = true; break; }
          }
        }
        if (boom) {
          SFX.explosion();
          this.shake = Math.max(this.shake, 0.55);
          sp.blasts.push({ x: tp.x, y: tp.y, r: 0.25, life: 0.42, maxLife: 0.42 });
          this.spawnParticles(tp.x, tp.y, 0, '#ff8833', 24, 0.42, 0.55, true);
          this.spawnParticles(tp.x, tp.y, 0, '#ffd43b', 16, 0.32, 0.5, true);
          for (const a of sp.aliens) {
            if (dist(tp.x, tp.y, a.x, a.y) < 0.28) {
              a.hp -= 75;
              a.hurt = 0.3;
            }
          }
          sp.torpList.splice(i, 1);
        }
      }

      // Update alien ships
      for (let i = sp.aliens.length - 1; i >= 0; i--) {
        const a = sp.aliens[i];
        if (a.hurt > 0) a.hurt = Math.max(0, a.hurt - dt);
        if (a.hp <= 0) {
          this.enemiesDefeated += 1;
          this.score += a.boss ? 800 : 100;
          SFX.enemyDefeat();
          this.spawnParticles(a.x, a.y, 0, '#c77dff', a.boss ? 34 : 14, 0.35, 0.5, true);
          if (Math.random() < 0.22 && !a.boss) {
            sp.spacePickups.push({ x: a.x, y: a.y, vy: 0.18 });
          }
          const wasBoss = a.boss;
          sp.aliens.splice(i, 1);
          if (wasBoss) {
            sp.bossDefeated = true;
            SFX.actClear();
            if (!this.actsCleared.includes(2)) this.actsCleared.push(2);
            if (this.cb.onUnlockAct) this.cb.onUnlockAct(3);
            this.loadAct(3);
            return;
          }
          continue;
        }

        if (a.boss) {
          if (a.y < 0.22) a.y += a.vy * dt;
          a.x += a.vx * dt;
          if (a.x < 0.16 || a.x > 0.84) a.vx *= -1;
          a.shootCd -= dt;
          if (a.shootCd <= 0) {
            a.shootCd = 0.95;
            for (const ang of [-0.32, 0, 0.32]) {
              sp.alienShots.push({ x: a.x, y: a.y + 0.05, vx: Math.sin(ang) * 0.42, vy: Math.cos(ang) * 0.45 });
            }
          }
        } else {
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          if (a.x < 0.08 || a.x > 0.92) a.vx *= -1;
          a.shootCd -= dt;
          if (a.shootCd <= 0 && a.y > 0.06 && a.y < 0.65) {
            a.shootCd = rand(1.5, 2.5);
            const d = Math.max(0.01, dist(a.x, a.y, sp.px, sp.py));
            sp.alienShots.push({ x: a.x, y: a.y + 0.03, vx: ((sp.px - a.x) / d) * 0.38, vy: ((sp.py - a.y) / d) * 0.38 });
          }
          if (a.y > 1.08) { sp.aliens.splice(i, 1); continue; }
        }

        if (dist(a.x, a.y, sp.px, sp.py) < (a.boss ? 0.09 : 0.055)) {
          this.damageSpacePlayer(16);
        }
      }

      // Alien shots
      for (let i = sp.alienShots.length - 1; i >= 0; i--) {
        const s = sp.alienShots[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < -0.05 || s.x > 1.05 || s.y < -0.05 || s.y > 1.05) {
          sp.alienShots.splice(i, 1);
          continue;
        }
        if (dist(s.x, s.y, sp.px, sp.py) < 0.042) {
          this.damageSpacePlayer(14);
          sp.alienShots.splice(i, 1);
        }
      }

      // Space pickups (repair hearts)
      for (let i = sp.spacePickups.length - 1; i >= 0; i--) {
        const pk = sp.spacePickups[i];
        pk.y += pk.vy * dt;
        if (dist(pk.x, pk.y, sp.px, sp.py) < 0.06) {
          p.hp = Math.min(p.maxHp, p.hp + 25);
          SFX.heal();
          this.addFloater(sp.px, sp.py - 0.05, 0, '+25 HP', '#5ce68a', true);
          sp.spacePickups.splice(i, 1);
        } else if (pk.y > 1.06) {
          sp.spacePickups.splice(i, 1);
        }
      }

      for (let i = sp.blasts.length - 1; i >= 0; i--) {
        sp.blasts[i].life -= dt;
        if (sp.blasts[i].life <= 0) sp.blasts.splice(i, 1);
      }
    }

    damageSpacePlayer(amount) {
      const p = this.player;
      if (p.invuln > 0) return;
      p.hp = Math.max(0, p.hp - amount);
      p.invuln = 0.85;
      p.hurt = 0.4;
      this.shake = Math.max(this.shake, 0.35);
      SFX.playerHurt();
      this.addFloater(this.space.px, this.space.py - 0.05, 0, `-${amount}`, '#ff5c77', true);
      if (p.hp <= 0) {
        SFX.gameOver();
        this.running = false;
        if (this.cb.onGameOver) this.cb.onGameOver(this.getEndStats(false));
      }
    }

    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        if (!pt.isSpace) {
          pt.z = Math.max(0, pt.z + pt.vz * dt);
          pt.vz -= 9 * dt;
        }
        pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.floaters.length - 1; i >= 0; i--) {
        const fl = this.floaters[i];
        if (fl.isSpace) fl.y -= 0.06 * dt;
        else fl.z += 1.1 * dt;
        fl.life -= dt;
        if (fl.life <= 0) this.floaters.splice(i, 1);
      }
    }

    // -----------------------------------------------------------------------
    // RENDERING
    // -----------------------------------------------------------------------
    render() {
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.save();
      if (this.shake > 0) {
        const mag = this.shake * 10;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      if (this.act === 2) this.renderSpaceAct(ctx, w, h);
      else this.renderIsoAct(ctx, w, h);

      // On-canvas objective banner
      if (this.banner.timer > 0) {
        const alpha = Math.min(1, this.banner.timer * 1.4);
        ctx.save();
        ctx.globalAlpha = alpha;
        const bw = Math.min(w - 32, 480);
        const bx = (w - bw) / 2;
        const by = 116;
        ctx.fillStyle = 'rgba(20, 14, 42, 0.86)';
        ctx.strokeStyle = '#ffd43b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, 62, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd43b';
        ctx.font = '800 17px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(this.banner.text, w / 2, by + 26);
        ctx.fillStyle = '#f3f0ff';
        ctx.font = '600 13px system-ui, -apple-system, sans-serif';
        ctx.fillText(this.banner.sub, w / 2, by + 48);
        ctx.restore();
      }

      ctx.restore();
    }

    renderIsoAct(ctx, w, h) {
      // Sky / void backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      if (this.act === 1) {
        bg.addColorStop(0, '#0f2926');
        bg.addColorStop(1, '#183d30');
      } else {
        bg.addColorStop(0, '#2a183b');
        bg.addColorStop(1, '#472814');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.translate(w / 2 - this.cam.x, h / 2 - this.cam.y);

      // 1. Draw visible ground tiles
      const p = this.player;
      const minX = Math.max(0, Math.floor(p.x - 14));
      const maxX = Math.min(this.mapW - 1, Math.ceil(p.x + 14));
      const minY = Math.max(0, Math.floor(p.y - 14));
      const maxY = Math.min(this.mapH - 1, Math.ceil(p.y + 14));

      const wallsToDraw = [];
      for (let ty = minY; ty <= maxY; ty++) {
        for (let tx = minX; tx <= maxX; tx++) {
          const type = this.tiles[ty][tx];
          const sx = isoX(tx + 0.5, ty + 0.5);
          const sy = isoY(tx + 0.5, ty + 0.5);
          if (type === 'wall') {
            wallsToDraw.push({ tx, ty, sx, sy });
          } else {
            this.drawIsoTile(ctx, sx, sy, type, tx, ty);
          }
        }
      }

      // 2. Ground hazards (telegraphs, burn rings, blasts)
      for (const hz of this.hazards) {
        const sx = isoX(hz.x, hz.y);
        const sy = isoY(hz.x, hz.y);
        const a = hz.life / hz.maxLife;
        ctx.save();
        if (hz.type === 'key_telegraph') {
          ctx.fillStyle = `rgba(255, 64, 92, ${0.18 + (1 - a) * 0.25})`;
          ctx.strokeStyle = '#ff4d6d';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(sx, sy, hz.r * 28, hz.r * 14, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (hz.type === 'burn_ring' || hz.type === 'key_blast' || hz.type === 'tail_arc') {
          ctx.globalAlpha = a;
          ctx.fillStyle = hz.type === 'burn_ring' ? 'rgba(255, 196, 54, 0.36)'
            : (hz.type === 'tail_arc' ? 'rgba(255, 174, 66, 0.35)' : 'rgba(255, 82, 56, 0.48)');
          ctx.strokeStyle = hz.type === 'burn_ring' ? '#38d9ff' : '#ffd43b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(sx, sy, hz.r * 30 * (1.15 - a * 0.2), hz.r * 15 * (1.15 - a * 0.2), 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Collect all depth-sorted 3D entities (painter's order by x + y)
      const drawList = [];

      for (const wl of wallsToDraw) {
        drawList.push({
          depth: wl.tx + wl.ty + 0.5,
          draw: () => this.drawGoldenWallBlock(ctx, wl.sx, wl.sy),
        });
      }

      for (const d of this.doors) {
        drawList.push({
          depth: d.x + d.y,
          draw: () => this.drawGoldenDoor(ctx, d),
        });
      }

      for (const pr of this.props) {
        if (Math.abs(pr.x - p.x) > 15 || Math.abs(pr.y - p.y) > 15) continue;
        drawList.push({
          depth: pr.x + pr.y,
          draw: () => {
            const sx = isoX(pr.x, pr.y), sy = isoY(pr.x, pr.y);
            if (pr.type === 'hut') Art.drawRuinedHut(ctx, sx, sy, this.time);
            else Art.drawJungleTree(ctx, sx, sy, pr.variant);
          },
        });
      }

      for (const kt of this.keyTrees) {
        drawList.push({
          depth: kt.x + kt.y,
          draw: () => {
            const sx = isoX(kt.x, kt.y), sy = isoY(kt.x, kt.y);
            Art.drawKeyTree(ctx, sx, sy, { keysLeft: kt.keysLeft, shake: kt.shake, t: this.time });
          },
        });
      }

      if (this.act === 1 && this.spaceshipPos) {
        const sp = this.spaceshipPos;
        drawList.push({
          depth: sp.x + sp.y,
          draw: () => {
            const sx = isoX(sp.x, sp.y), sy = isoY(sp.x, sp.y);
            // Glowing beacon ring
            const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
            ctx.strokeStyle = `rgba(56, 217, 255, ${0.4 + pulse * 0.45})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(sx, sy + 6, 44 + pulse * 5, 22 + pulse * 3, 0, 0, Math.PI * 2);
            ctx.stroke();
            Art.drawSpaceship(ctx, sx, sy - 16 + Math.sin(this.time * 3) * 3, { scale: 1.35, t: this.time, flying: false });
          },
        });
      }

      for (const pk of this.pickups) {
        drawList.push({
          depth: pk.x + pk.y,
          draw: () => {
            const sx = isoX(pk.x, pk.y);
            const sy = isoY(pk.x, pk.y, pk.z + Math.sin(this.time * 5) * 0.08);
            ctx.fillStyle = 'rgba(0,0,0,0.25)';
            ctx.beginPath();
            ctx.ellipse(sx, isoY(pk.x, pk.y) + 2, 10, 5, 0, 0, Math.PI * 2);
            ctx.fill();
            if (pk.type === 'key') {
              Art.drawGoldenKey(ctx, sx, sy - 8, 1.15, true);
            } else {
              // Kawaii heart
              ctx.fillStyle = '#ff4d8d';
              ctx.strokeStyle = '#1d1430';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(sx, sy - 2);
              ctx.bezierCurveTo(sx - 12, sy - 12, sx - 8, sy - 22, sx, sy - 14);
              ctx.bezierCurveTo(sx + 8, sy - 22, sx + 12, sy - 12, sx, sy - 2);
              ctx.fill();
              ctx.stroke();
            }
          },
        });
      }

      for (const e of this.enemies) {
        if (Math.abs(e.x - p.x) > 15 || Math.abs(e.y - p.y) > 15) continue;
        drawList.push({
          depth: e.x + e.y,
          draw: () => this.drawIsoEnemy(ctx, e),
        });
      }

      // Player
      drawList.push({
        depth: p.x + p.y + 0.01,
        draw: () => {
          const sx = isoX(p.x, p.y);
          const gsy = isoY(p.x, p.y, 0);
          const sy = isoY(p.x, p.y, p.z);
          // Ground shadow (scales down when jumping high over rivers!)
          const sh = Math.max(0.45, 1 - p.z * 0.25);
          ctx.fillStyle = 'rgba(12, 8, 24, 0.36)';
          ctx.beginPath();
          ctx.ellipse(sx, gsy + 4, 17 * sh, 8 * sh, 0, 0, Math.PI * 2);
          ctx.fill();

          Art.drawHero(ctx, this.heroId, sx, sy, {
            scale: 1.05,
            dir: p.dir,
            t: this.time,
            moving: p.moving,
            attack: p.atkAnim,
            hurt: p.hurt,
            cloudReady: p.cloudReady,
            cloudPct: 1 - p.cloudTimer / 5.0,
            shielding: p.shielding,
          });
        },
      });

      drawList.sort((a, b) => a.depth - b.depth);
      for (const item of drawList) item.draw();

      // 4. Projectiles
      for (const pr of this.projectiles) {
        const sx = isoX(pr.x, pr.y);
        const sy = isoY(pr.x, pr.y, pr.z);
        if (pr.type === 'lightning') {
          ctx.save();
          ctx.strokeStyle = '#38d9ff';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(sx - pr.vx * 1.1, sy - pr.vy * 0.5);
          ctx.lineTo(sx, sy);
          ctx.stroke();
          ctx.fillStyle = '#fff9c4';
          ctx.beginPath();
          ctx.arc(sx, sy, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (pr.type === 'crown') {
          Art.drawCrownProjectile(ctx, sx, sy, 1.05, this.time);
        } else if (pr.type === 'wind') {
          ctx.save();
          ctx.strokeStyle = 'rgba(180, 245, 255, 0.88)';
          ctx.lineWidth = 3.5;
          for (const oy of [-8, 0, 8]) {
            ctx.beginPath();
            ctx.arc(sx, sy + oy, 14, -0.8, 0.8);
            ctx.stroke();
          }
          ctx.restore();
        } else if (pr.type === 'key_bomb') {
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(this.time * 12);
          Art.drawGoldenKey(ctx, 0, 0, 1.1, true);
          ctx.restore();
        }
      }

      // 5. Particles & Floaters
      for (const pt of this.particles) {
        if (pt.isSpace) continue;
        ctx.save();
        ctx.globalAlpha = pt.life / pt.maxLife;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(isoX(pt.x, pt.y), isoY(pt.x, pt.y, pt.z), pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const fl of this.floaters) {
        if (fl.isSpace) continue;
        ctx.save();
        ctx.globalAlpha = fl.life / fl.maxLife;
        ctx.font = '800 14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#140c24';
        ctx.lineWidth = 3;
        const fx = isoX(fl.x, fl.y), fy = isoY(fl.x, fl.y, fl.z);
        ctx.strokeText(fl.text, fx, fy);
        ctx.fillStyle = fl.color;
        ctx.fillText(fl.text, fx, fy);
        ctx.restore();
      }

      ctx.restore();

      // Objective compass arrow on screen edge (Act 1 -> Spaceship, Act 3 -> Next Locked Door or Key!)
      this.drawObjectiveCompass(ctx, w, h);
    }

    drawIsoTile(ctx, sx, sy, type, tx, ty) {
      const alt = (tx + ty) % 2 === 0;
      let fill = '#35a858';
      let edge = '#268042';
      let depth = 8;

      if (type === 'grass') {
        fill = alt ? '#36ab58' : '#2f9c4f';
        edge = '#22753b';
      } else if (type === 'village') {
        fill = alt ? '#a88760' : '#9c7c57';
        edge = '#73583b';
      } else if (type === 'sand') {
        fill = '#e6c57a';
        edge = '#b89448';
      } else if (type === 'pad') {
        fill = alt ? '#5b6f8a' : '#4e617a';
        edge = '#324157';
      } else if (type === 'water') {
        const wave = Math.sin(this.time * 3 + tx * 0.7 + ty * 0.5) * 2;
        sy += 4 + wave * 0.5;
        fill = alt ? '#24a8e0' : '#1d96cc';
        edge = '#146d99';
        depth = 4;
      } else if (type === 'gold') {
        fill = alt ? '#f5c542' : '#e8b331';
        edge = '#b88214';
      } else if (type === 'carpet') {
        fill = alt ? '#c92a54' : '#b32248';
        edge = '#7a122e';
      }

      // Top diamond
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(sx, sy - TH / 2);
      ctx.lineTo(sx + TW / 2, sy);
      ctx.lineTo(sx, sy + TH / 2);
      ctx.lineTo(sx - TW / 2, sy);
      ctx.closePath();
      ctx.fill();

      // Subtle 3D side rim
      ctx.fillStyle = edge;
      ctx.beginPath();
      ctx.moveTo(sx - TW / 2, sy);
      ctx.lineTo(sx, sy + TH / 2);
      ctx.lineTo(sx, sy + TH / 2 + depth);
      ctx.lineTo(sx - TW / 2, sy + depth);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - TW / 2, sy);
      ctx.lineTo(sx, sy - TH / 2);
      ctx.lineTo(sx + TW / 2, sy);
      ctx.stroke();

      // Sparkling water ripple
      if (type === 'water' && (tx + ty) % 3 === 0) {
        ctx.strokeStyle = 'rgba(215, 248, 255, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx - 9, sy);
        ctx.lineTo(sx + 9, sy);
        ctx.stroke();
      }
    }

    drawGoldenWallBlock(ctx, sx, sy) {
      const wh = 36;
      // Left face
      ctx.fillStyle = '#c98e1a';
      ctx.beginPath();
      ctx.moveTo(sx - TW / 2, sy);
      ctx.lineTo(sx, sy + TH / 2);
      ctx.lineTo(sx, sy + TH / 2 - wh);
      ctx.lineTo(sx - TW / 2, sy - wh);
      ctx.closePath();
      ctx.fill();

      // Right face
      ctx.fillStyle = '#a67111';
      ctx.beginPath();
      ctx.moveTo(sx + TW / 2, sy);
      ctx.lineTo(sx, sy + TH / 2);
      ctx.lineTo(sx, sy + TH / 2 - wh);
      ctx.lineTo(sx + TW / 2, sy - wh);
      ctx.closePath();
      ctx.fill();

      // Top gleaming golden cap
      ctx.fillStyle = '#ffe066';
      ctx.strokeStyle = '#784c08';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy - TH / 2 - wh);
      ctx.lineTo(sx + TW / 2, sy - wh);
      ctx.lineTo(sx, sy + TH / 2 - wh);
      ctx.lineTo(sx - TW / 2, sy - wh);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    drawGoldenDoor(ctx, d) {
      const sx = isoX(d.x, d.y);
      const sy = isoY(d.x, d.y);
      if (d.open) {
        ctx.fillStyle = 'rgba(255, 224, 102, 0.28)';
        ctx.beginPath();
        ctx.ellipse(sx, sy, 28, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = '#6e2594';
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.roundRect(-22, -52, 44, 54, [16, 16, 2, 2]);
      ctx.fill();
      ctx.stroke();
      // Keyhole emblem
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(0, -28, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-3.5, -24);
      ctx.lineTo(3.5, -24);
      ctx.lineTo(5.5, -13);
      ctx.lineTo(-5.5, -13);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawIsoEnemy(ctx, e) {
      const sx = isoX(e.x, e.y);
      const sy = isoY(e.x, e.y, e.z);
      ctx.fillStyle = 'rgba(12, 8, 24, 0.34)';
      ctx.beginPath();
      ctx.ellipse(sx, sy + 4, 18, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (e.type === 'gorilla') {
        Art.drawGorilla(ctx, sx, sy, { dir: e.dir, t: this.time, hurt: e.hurt, attack: e.atkAnim });
      } else if (e.type === 'cheetah') {
        Art.drawCheetah(ctx, sx, sy, { dir: e.dir, t: this.time, hurt: e.hurt, charging: e.state === 'charge' });
      } else if (e.type === 'rat') {
        Art.drawKarateRat(ctx, sx, sy, { ratClass: e.ratClass, dir: e.dir, t: this.time, hurt: e.hurt, attack: e.atkAnim });
      } else if (e.type === 'key_boss') {
        Art.drawKeyVillain(ctx, sx, sy, { scale: 1.25, dir: e.dir, t: this.time, moving: true, attack: e.atkAnim, hurt: e.hurt });
      }

      // Burn flame indicator
      if (e.burn > 0) {
        ctx.fillStyle = '#ff8833';
        ctx.beginPath();
        ctx.arc(sx + Math.sin(this.time * 18) * 6, sy - 38, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // HP bar above damaged non-boss enemies
      if (e.type !== 'key_boss' && e.hp < e.maxHp) {
        const bw = 36;
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(sx - bw / 2, sy - 54, bw, 5);
        ctx.fillStyle = e.ratClass === 'A' ? '#ff4d5a' : '#ff6b9d';
        ctx.fillRect(sx - bw / 2, sy - 54, bw * Math.max(0, e.hp / e.maxHp), 5);
      }
    }

    drawObjectiveCompass(ctx, w, h) {
      let target = null;
      let label = '';
      if (this.act === 1 && this.spaceshipPos) {
        target = this.spaceshipPos;
        label = 'SPACESHIP';
      } else if (this.act === 3) {
        const nextDoor = this.doors.find(d => !d.open);
        if (nextDoor) {
          if (this.player.keysHeld === 0) {
            // Point to nearest Key Tree with a key in current/earlier chamber
            const kt = this.keyTrees.find(t => t.keysLeft > 0 && t.x < nextDoor.x);
            if (kt) { target = kt; label = 'KEY TREE'; }
            else { target = nextDoor; label = 'DOOR'; }
          } else {
            target = nextDoor;
            label = 'GOLDEN DOOR';
          }
        } else {
          const boss = this.enemies.find(e => e.type === 'key_boss');
          if (boss) { target = boss; label = 'KEY!'; }
        }
      }
      if (!target) return;

      const tx = w / 2 + (isoX(target.x, target.y) - this.cam.x);
      const ty = h / 2 + (isoY(target.x, target.y) - this.cam.y);
      if (tx > 40 && tx < w - 40 && ty > 60 && ty < h - 60) return;

      const ang = Math.atan2(ty - h / 2, tx - w / 2);
      const r = Math.min(w, h) * 0.36;
      const cx = clamp(w / 2 + Math.cos(ang) * r, 46, w - 46);
      const cy = clamp(h / 2 + Math.sin(ang) * r, 86, h - 86);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = 'rgba(20, 14, 42, 0.85)';
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.rotate(ang);
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(-6, -7);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-6, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#fff5cc';
      ctx.font = '800 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, 31);
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // ACT 2: SPACESHIP RENDERER
    // -----------------------------------------------------------------------
    renderSpaceAct(ctx, w, h) {
      const sp = this.space;
      // Deep anime space gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#09061a');
      bg.addColorStop(0.65, '#190f3d');
      bg.addColorStop(1, '#261447');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Approaching Golden Castle silhouette in the upper distance
      const castleScale = 0.35 + (sp.progress / sp.duration) * 0.65;
      ctx.save();
      ctx.globalAlpha = 0.25 + (sp.progress / sp.duration) * 0.45;
      ctx.translate(w * 0.5, h * 0.14);
      ctx.scale(castleScale, castleScale);
      ctx.fillStyle = '#ffd43b';
      ctx.fillRect(-55, -20, 110, 42);
      ctx.beginPath();
      ctx.moveTo(-62, -20); ctx.lineTo(-42, -55); ctx.lineTo(-22, -20);
      ctx.moveTo(-18, -20); ctx.lineTo(0, -68); ctx.lineTo(18, -20);
      ctx.moveTo(22, -20); ctx.lineTo(42, -55); ctx.lineTo(62, -20);
      ctx.fill();
      ctx.restore();

      // Stars
      for (const st of sp.stars) {
        ctx.fillStyle = st.c;
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * h, st.s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Torpedo splash blasts
      for (const bl of sp.blasts) {
        const a = bl.life / bl.maxLife;
        ctx.save();
        ctx.globalAlpha = a;
        const rad = bl.r * Math.min(w, h) * (1.2 - a * 0.4);
        const g = ctx.createRadialGradient(bl.x * w, bl.y * h, 4, bl.x * w, bl.y * h, rad);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.4, '#ffd43b');
        g.addColorStop(1, 'rgba(255, 82, 56, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bl.x * w, bl.y * h, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Pickups
      for (const pk of sp.spacePickups) {
        const px = pk.x * w, py = pk.y * h;
        ctx.fillStyle = '#ff4d8d';
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '800 12px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('+', px, py + 4);
      }

      // Lasers
      ctx.fillStyle = '#38e8ff';
      for (const l of sp.lasers) {
        ctx.fillRect(l.x * w - 2.5, l.y * h - 12, 5, 22);
      }

      // Torpedoes
      for (const tp of sp.torpList) {
        ctx.save();
        ctx.translate(tp.x * w, tp.y * h);
        ctx.fillStyle = '#ff7733';
        ctx.strokeStyle = '#fff5b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 7, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Alien shots
      for (const s of sp.alienShots) {
        ctx.fillStyle = '#d966ff';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Purple Alien Ships
      for (const a of sp.aliens) {
        Art.drawPurpleAlienShip(ctx, a.x * w, a.y * h, { t: this.time, hurt: a.hurt, boss: a.boss });
        if (a.boss) {
          const bw = 120;
          ctx.fillStyle = 'rgba(0,0,0,0.6)';
          ctx.fillRect(a.x * w - bw / 2, a.y * h - 44, bw, 7);
          ctx.fillStyle = '#c77dff';
          ctx.fillRect(a.x * w - bw / 2, a.y * h - 44, bw * Math.max(0, a.hp / a.maxHp), 7);
        }
      }

      // Player Spaceship
      ctx.save();
      if (this.player.hurt > 0 && Math.floor(this.player.hurt * 24) % 2 === 0) {
        ctx.globalAlpha = 0.55;
      }
      Art.drawSpaceship(ctx, sp.px * w, sp.py * h, { scale: 1.15, t: this.time, flying: true, tilt: sp.tilt });
      ctx.restore();

      // Space particles & floaters
      for (const pt of this.particles) {
        if (!pt.isSpace) continue;
        ctx.save();
        ctx.globalAlpha = pt.life / pt.maxLife;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const fl of this.floaters) {
        if (!fl.isSpace) continue;
        ctx.save();
        ctx.globalAlpha = fl.life / fl.maxLife;
        ctx.font = '800 15px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = fl.color;
        ctx.fillText(fl.text, fl.x * w, fl.y * h);
        ctx.restore();
      }
    }

    getHudState() {
      const h = HEROES[this.heroId];
      const p = this.player || { hp: 100, maxHp: 100, cloudReady: false, cloudTimer: 0, shieldEnergy: 1, keysHeld: 0 };
      const boss = this.act === 3 ? this.enemies.find(e => e.type === 'key_boss') : null;
      const bossActive = !!(boss && this.doors[2] && this.doors[2].open);

      let extra = '';
      if (this.act === 2 && this.space) {
        extra = `Torpedoes: ${this.space.torpedoes}/5`;
      } else if (this.act === 3) {
        extra = `Keys: ${p.keysHeld}`;
      } else if (this.heroId === 'lampy') {
        extra = p.cloudReady ? 'Cloud: READY' : `Cloud: ${p.cloudTimer.toFixed(1)}s`;
      } else if (this.heroId === 'angel') {
        extra = `Shield: ${Math.round(p.shieldEnergy * 100)}%`;
      } else {
        extra = 'Speed Boost';
      }

      return {
        act: this.act,
        heroName: h.name,
        hp: Math.ceil(p.hp),
        maxHp: p.maxHp,
        score: this.score,
        extra,
        primaryLabel: this.act === 2 ? 'LASER' : h.primaryLabel,
        secondaryLabel: this.act === 2 ? `TORP (${this.space ? this.space.torpedoes : 0})` : h.secondaryLabel,
        showJump: this.act !== 2,
        bossActive,
        bossHp: boss ? Math.max(0, Math.ceil(boss.hp)) : 0,
        bossMaxHp: boss ? boss.maxHp : 1,
        spaceProgress: this.act === 2 && this.space ? Math.min(1, this.space.progress / this.space.duration) : 0,
      };
    }

    getEndStats(won) {
      return {
        won,
        heroId: this.heroId,
        heroName: HEROES[this.heroId].name,
        score: this.score,
        timeSec: Math.round(this.runTime),
        enemiesDefeated: this.enemiesDefeated,
        actReached: this.act,
      };
    }
  }

  window.ImagynaryHeroes = HEROES;
  window.ImagynaryGame = ImagynaryGame;
})();
