(() => {
  const isHomePage = Boolean(document.getElementById('menu'));

  if (!isHomePage) {
  const menuButton = document.querySelector('.menu-button');
  const navLinks = document.querySelector('.nav-links');
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const closeMenu = () => {
    navLinks?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  };
  const closeDropdown = () => {
    dropdown?.classList.remove('open');
    dropdownToggle?.setAttribute('aria-expanded', 'false');
  };

  menuButton?.addEventListener('click', () => {
    const open = navLinks?.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  navLinks?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  dropdownToggle?.addEventListener('click', () => {
    const open = dropdown?.classList.toggle('open');
    dropdownToggle.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', event => {
    if (dropdown && !dropdown.contains(event.target)) closeDropdown();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      closeDropdown();
      menuButton?.focus();
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  document.getElementById('year')?.append(new Date().getFullYear());

  document.querySelectorAll('[data-contact-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      form.reset();
      const status = form.querySelector('.form-status');
      if (status) {
        status.style.display = 'block';
        status.focus?.();
      }
    });
  });

  // Resume PDFs are preloaded at low priority so a visitor can view one with a
  // single tap instead of waiting for the PDF request to begin after the tap.
  const resumeLinks = [...document.querySelectorAll('.team-resume-link')];
  const prefetchResume = link => {
    if (!link?.href || link.dataset.prefetched) return;
    link.dataset.prefetched = 'true';
    const preload = document.createElement('link');
    preload.rel = 'prefetch';
    preload.as = 'document';
    preload.href = link.href;
    document.head.append(preload);
  };
  const prefetchAllResumes = () => resumeLinks.forEach(prefetchResume);

  resumeLinks.forEach(link => {
    link.addEventListener('pointerenter', () => prefetchResume(link), { once: true });
    link.addEventListener('focus', () => prefetchResume(link), { once: true });
    link.addEventListener('touchstart', () => prefetchResume(link), { once: true, passive: true });
  });

  if (resumeLinks.length) {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(prefetchAllResumes, { timeout: 2000 });
    } else {
      window.setTimeout(prefetchAllResumes, 800);
    }
  }
  }

  const installVihangXAssistant = () => {
    if (document.querySelector('[data-vx-chatbot]')) return;

    const style = document.createElement('style');
    style.id = 'vx-chatbot-styles';
    style.textContent = `
      .vx-chatbot{position:fixed;right:22px;bottom:22px;z-index:1000;font-family:Manrope,Arial,sans-serif}.vx-chatbot__launcher{display:flex;align-items:center;gap:9px;border:0;border-radius:999px;padding:13px 17px;color:#fff;background:linear-gradient(135deg,#5367db,#34406e);box-shadow:0 16px 32px rgba(39,48,111,.3);font:800 12px/1 Manrope,Arial,sans-serif;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}.vx-chatbot__launcher:hover{transform:translateY(-2px);box-shadow:0 20px 36px rgba(39,48,111,.35)}.vx-chatbot__launcher:focus-visible,.vx-chatbot__close:focus-visible,.vx-chatbot__quick:focus-visible,.vx-chatbot__send:focus-visible,.vx-chatbot__input:focus-visible{outline:3px solid rgba(124,225,192,.8);outline-offset:3px}.vx-chatbot__launcher-icon{display:grid;width:21px;height:21px;place-items:center;border-radius:50%;color:#23305f;background:#7ce1c0;font-size:13px}.vx-chatbot__panel{position:absolute;right:0;bottom:58px;display:flex;overflow:hidden;width:min(364px,calc(100vw - 32px));max-height:min(560px,calc(100vh - 112px));flex-direction:column;border:1px solid #d8dcf4;border-radius:20px;background:#fff;box-shadow:0 24px 64px rgba(30,39,93,.26)}.vx-chatbot__head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 17px;color:#fff;background:linear-gradient(135deg,#172143,#5367db)}.vx-chatbot__identity{display:flex;align-items:center;gap:10px}.vx-chatbot__avatar{display:grid;width:31px;height:31px;place-items:center;border:1px solid rgba(255,255,255,.42);border-radius:10px;color:#172143;background:#7ce1c0;font-family:'Space Grotesk',Arial,sans-serif;font-size:11px;font-weight:800}.vx-chatbot__title{display:block;font-family:'Space Grotesk',Arial,sans-serif;font-size:14px;font-weight:700}.vx-chatbot__status{display:block;margin-top:3px;color:#dfe4ff;font-size:9px;font-weight:700;letter-spacing:.03em}.vx-chatbot__close{width:30px;height:30px;border:0;border-radius:9px;color:#fff;background:rgba(255,255,255,.12);font-size:20px;line-height:1;cursor:pointer}.vx-chatbot__messages{display:flex;min-height:180px;max-height:270px;flex:1;flex-direction:column;gap:9px;overflow:auto;padding:16px;background:linear-gradient(180deg,#fbfbff,#f5f7ff)}.vx-chatbot__message{max-width:90%;padding:10px 12px;border-radius:13px;font-size:11px;line-height:1.55}.vx-chatbot__message--bot{align-self:flex-start;border:1px solid #e0e3f5;color:#34406e;background:#fff;border-bottom-left-radius:4px}.vx-chatbot__message--user{align-self:flex-end;color:#fff;background:#5367db;border-bottom-right-radius:4px}.vx-chatbot__message a{display:inline-block;margin-top:7px;color:#465bd0;font-size:10px;font-weight:800;text-decoration:underline;text-underline-offset:3px}.vx-chatbot__quick-actions{display:flex;gap:7px;overflow-x:auto;padding:10px 13px 2px;background:#fff}.vx-chatbot__quick{flex:0 0 auto;border:1px solid #d8dcf4;border-radius:999px;padding:7px 10px;color:#4553a0;background:#f7f8ff;font:800 9px/1 Manrope,Arial,sans-serif;cursor:pointer}.vx-chatbot__quick:hover{border-color:#aab5ff;background:#eef0ff}.vx-chatbot__form{display:flex;gap:8px;padding:12px 13px 14px;background:#fff}.vx-chatbot__input{min-width:0;flex:1;border:1px solid #d8dcf4;border-radius:10px;padding:10px 11px;color:#172143;background:#fbfbff;font:500 11px/1.3 Manrope,Arial,sans-serif}.vx-chatbot__input::placeholder{color:#8991b0}.vx-chatbot__send{flex:0 0 auto;border:0;border-radius:10px;padding:0 12px;color:#172143;background:#7ce1c0;font:800 10px/1 Manrope,Arial,sans-serif;cursor:pointer}.vx-chatbot__send:hover{background:#65d0af}.vx-chatbot__note{margin:0;padding:0 14px 11px;color:#7b83a4;background:#fff;font-size:8px;line-height:1.45}@media(max-width:520px){.vx-chatbot{right:16px;bottom:16px}.vx-chatbot__panel{right:0;bottom:55px;width:calc(100vw - 32px);max-height:calc(100vh - 92px)}.vx-chatbot__launcher{padding:12px 15px}.vx-chatbot__messages{max-height:calc(100vh - 280px)}}@media(prefers-reduced-motion:reduce){.vx-chatbot__launcher{transition:none}}
    `;
    document.head.append(style);

    const chatbot = document.createElement('aside');
    chatbot.className = 'vx-chatbot';
    chatbot.dataset.vxChatbot = 'true';
    chatbot.innerHTML = `
      <button class="vx-chatbot__launcher" type="button" aria-expanded="false" aria-haspopup="dialog" aria-controls="vx-chatbot-panel">
        <span class="vx-chatbot__launcher-icon" aria-hidden="true">✦</span> Ask VihangX
      </button>
      <section class="vx-chatbot__panel" id="vx-chatbot-panel" role="dialog" aria-label="VihangX assistant" hidden>
        <div class="vx-chatbot__head"><div class="vx-chatbot__identity"><span class="vx-chatbot__avatar" aria-hidden="true">VX</span><span><strong class="vx-chatbot__title">VihangX Assistant</strong><small class="vx-chatbot__status">CLUB &amp; DRONE HELP</small></span></div><button class="vx-chatbot__close" type="button" aria-label="Close assistant">×</button></div>
        <div class="vx-chatbot__messages" role="log" aria-live="polite" aria-relevant="additions"></div>
        <div class="vx-chatbot__quick-actions" aria-label="Suggested questions"><button class="vx-chatbot__quick" type="button" data-question="Tell me about VihangX">About club</button><button class="vx-chatbot__quick" type="button" data-question="What will I learn in training?">Training</button><button class="vx-chatbot__quick" type="button" data-question="Which teams are in VihangX?">Teams</button><button class="vx-chatbot__quick" type="button" data-question="How can I join?">Join</button><button class="vx-chatbot__quick" type="button" data-question="What are the main drone components?">Drone parts</button><button class="vx-chatbot__quick" type="button" data-question="How does FPV drone video work?">FPV & camera</button><button class="vx-chatbot__quick" type="button" data-question="Tell me about drone safety">Safety</button></div>
        <form class="vx-chatbot__form"><label class="sr-only" for="vx-chatbot-input">Ask VihangX</label><input class="vx-chatbot__input" id="vx-chatbot-input" maxlength="240" autocomplete="off" placeholder="Ask about the club or drones…"><button class="vx-chatbot__send" type="submit">Send</button></form>
        <p class="vx-chatbot__note">Instant local answers · no messages are stored or sent.</p>
      </section>
    `;
    document.body.append(chatbot);

    const launcher = chatbot.querySelector('.vx-chatbot__launcher');
    const panel = chatbot.querySelector('.vx-chatbot__panel');
    const close = chatbot.querySelector('.vx-chatbot__close');
    const messages = chatbot.querySelector('.vx-chatbot__messages');
    const form = chatbot.querySelector('.vx-chatbot__form');
    const input = chatbot.querySelector('.vx-chatbot__input');

    const addMessage = (text, sender = 'bot', link) => {
      const bubble = document.createElement('div');
      bubble.className = `vx-chatbot__message vx-chatbot__message--${sender}`;
      const content = document.createElement('span');
      content.textContent = text;
      bubble.append(content);
      if (link) {
        const anchor = document.createElement('a');
        anchor.href = link.href;
        anchor.textContent = link.label;
        bubble.append(anchor);
      }
      messages.append(bubble);
      messages.scrollTop = messages.scrollHeight;
    };

    const answer = question => {
      const query = question.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
      if (/\b(hi|hello|hey)\b/.test(query)) return { text: 'Hello! I can help with VihangX activities, training, teams, joining the club, and drone basics.' };
      if (/safety|legal|rule|regulation|permission|allowed|approval/.test(query)) return { text: 'VihangX promotes safe and responsible flying. Use approved practice areas, follow campus procedures, and check current local aviation rules before any flight. This assistant cannot provide flight approval or legal clearance.', link: { href: 'training.html', label: 'View flight & safety training →' } };
      if (/join|member|membership|register|apply|contact/.test(query)) return { text: 'Students can express interest through the club leadership at Sandipani Technical Campus. The club welcomes curious builders, future pilots and experienced makers.', link: { href: 'contact.html', label: 'Contact VihangX →' } };
      if (/team|leader|programming|electronics|cad|design|research|documentation/.test(query)) return { text: 'VihangX has Technical, Design & CAD, Electronics, Programming & AI, Research & Project, Documentation & Event, and Safety & Compliance teams.', link: { href: 'teams.html', label: 'Meet the teams →' } };
      if (/training|learn|course|skill|workshop/.test(query)) return { text: 'Training begins with UAV fundamentals, then covers frames, motors, propellers, ESCs, batteries and flight controllers. Members also learn throttle, roll, pitch, yaw and responsible flight practices.', link: { href: 'training.html', label: 'Explore training →' } };
      if (/service|activity|activities|offer|project|build|competition|research/.test(query)) return { text: 'VihangX club activities include practical workshops, drone builds, system testing, flight learning, research culture, projects and student showcases. These are student-led learning activities, not commercial services.', link: { href: 'about.html', label: 'See club activities →' } };
      if (/type|types|fixed wing|multirotor|quad|hexacopter|octocopter|hybrid|vtol/.test(query)) return { text: 'Common drone types include multirotors for stable hovering, fixed-wing aircraft for efficient long-range flight, and VTOL aircraft that combine vertical takeoff with winged travel. Quadcopters use four motors; hexacopters and octocopters add motors for extra lift and redundancy.' };
      if (/frame|chassis|arm/.test(query)) return { text: 'The frame is the drone’s structure. It holds the electronics, motors, battery and payload. Frame size is often measured diagonally from motor to motor; a larger frame can carry bigger props and batteries, while a smaller frame is lighter and more agile.' };
      if (/motor|kv rating|brushless/.test(query)) return { text: 'Most modern drones use brushless motors. KV means the motor’s approximate no-load revolutions per minute per volt. Lower KV generally suits larger propellers and higher-voltage batteries; higher KV is common with smaller props and faster setups. Motor, propeller, battery voltage and ESC rating must be matched.' };
      if (/prop|propeller/.test(query)) return { text: 'Propellers convert motor rotation into thrust. Diameter affects lift and efficiency; pitch affects how far the prop would move in one turn. Always use the correct prop direction and remove props before bench tests, setup or troubleshooting.' };
      if (/esc|electronic speed controller/.test(query)) return { text: 'An ESC, or electronic speed controller, regulates each motor from commands sent by the flight controller. Its voltage and current rating must exceed the expected battery voltage and motor current. ESC calibration and correct motor order are essential before flight.' };
      if (/battery|lipo|li ion|cell|mah|voltage|charging/.test(query)) return { text: 'LiPo batteries are common because they deliver high power. Cell count sets voltage, mAh indicates stored capacity, and C rating indicates discharge capability. Use a balance charger, inspect packs for damage, stop using swollen batteries, and never leave charging batteries unattended.' };
      if (/flight controller|fc|gyro|accelerometer|imu|barometer/.test(query)) return { text: 'The flight controller is the drone’s control computer. It reads the IMU, which usually includes gyroscopes and accelerometers, then adjusts motor output to keep the aircraft stable. Some controllers also use barometers, GPS, compass and other sensors for altitude or position features.' };
      if (/radio|transmitter|receiver|remote control|rc link/.test(query)) return { text: 'The transmitter is the pilot’s handheld radio; the receiver on the drone passes control commands to the flight controller. Before every flight, confirm the receiver is bound, controls move in the correct direction, failsafe is configured and the link is strong.' };
      if (/gps|gnss|compass|return to home|rth/.test(query)) return { text: 'GPS or GNSS provides position and ground-speed data; the compass provides heading. Features such as position hold and return-to-home need a good satellite lock, correct home point and a calibrated compass. They are safety aids, so pilots should still be ready to take control.' };
      if (/camera|gimbal|payload|photography|survey/.test(query)) return { text: 'A camera payload captures photos or video; a gimbal stabilizes it by reducing vibration and unwanted tilt. Camera drones may also use GPS and visual sensors for steady hovering. Balance payloads carefully and check that weight stays within the aircraft’s design limits.' };
      if (/fpv|vtx|video transmitter|antenna|goggle/.test(query)) return { text: 'FPV means first-person view. An FPV camera sends live video through a video transmitter, or VTX, to goggles or a monitor. Antenna placement, suitable transmitter power, clear channels and a secure video link matter. Follow local rules for radio use and visual observation.' };
      if (/telemetry|osd|data link|signal strength/.test(query)) return { text: 'Telemetry sends aircraft data such as battery voltage, GPS position, altitude, speed and signal strength to the pilot. An OSD can display key values over an FPV video feed. Set conservative battery and signal alerts before flying.' };
      if (/autonomous|automation|waypoint|ai|computer vision|object detection/.test(query)) return { text: 'Autonomous drones use sensors, positioning and software to follow a mission or react to data. Waypoint missions use planned coordinates; AI and computer vision can help detect objects or interpret camera images. Test autonomy gradually in a clear, approved area with a pilot ready to take over.' };
      if (/maintenance|repair|checklist|pre flight|inspection/.test(query)) return { text: 'A basic pre-flight check includes inspecting the frame and propellers, securing the battery, checking motor and prop direction, confirming control inputs and failsafe, verifying battery level and GPS status when used, and choosing a safe takeoff area. After flying, inspect for heat, loose screws or damage.' };
      if (/weather|wind|rain|temperature/.test(query)) return { text: 'Wind, rain and temperature can affect a drone strongly. Avoid flying in rain unless the aircraft is rated for it. Stay within the manufacturer’s wind limit, watch for gusts, and allow batteries to warm in cold conditions. Land early if control, visibility or battery performance changes.' };
      if (/drift|vibration|wobble|not arm|wont arm|will not arm|crash|troubleshoot|problem/.test(query)) return { text: 'For a drone problem, first remove propellers. Check battery charge and connectors, frame damage, loose screws, motor movement, correct prop order, receiver link, sensor calibration and flight-controller error messages. Do not fly again until the cause is understood and fixed.' };
      if (/component|parts|motor|propeller|esc|battery|flight controller|frame/.test(query)) return { text: 'A typical quadcopter uses a frame, brushless motors, propellers, ESCs, a battery, a power distribution system, a flight controller, a radio receiver and often GPS, camera or telemetry hardware. Each part must be electrically compatible and secured before flight.' };
      if (/drone|uav|quadcopter|throttle|roll|pitch|yaw|how.*fly|flight/.test(query)) return { text: 'A drone, or UAV, is an aircraft operated without a person onboard. In a quadcopter, motors and propellers create lift; throttle changes lift, roll and pitch tilt the aircraft, and yaw turns its heading.' };
      if (/about|vihangx|club|sandipani|latur|where/.test(query)) return { text: 'VihangX Drone Club is a student-led technical community at Sandipani Technical Campus, Latur. Members learn, build, test, improve and share drone technology together.', link: { href: 'about.html', label: 'About VihangX →' } };
      if (/gallery|video|practice/.test(query)) return { text: 'The gallery contains VihangX training, practice and club activity highlights.', link: { href: 'gallery.html', label: 'Open the gallery →' } };
      return { text: 'I can help with VihangX, drone types, components, motors, propellers, ESCs, batteries, flight controllers, GPS, FPV, cameras, maintenance, weather, troubleshooting, flight basics and safety. Ask your drone question in simple words.', link: { href: 'training.html', label: 'Explore drone training →' } };
    };

    const ask = question => {
      const cleanQuestion = question.trim();
      if (!cleanQuestion) return;
      addMessage(cleanQuestion, 'user');
      const reply = answer(cleanQuestion);
      addMessage(reply.text, 'bot', reply.link);
    };
    const setOpen = open => {
      panel.hidden = !open;
      launcher.setAttribute('aria-expanded', String(open));
      if (open) window.requestAnimationFrame(() => input.focus());
    };

    launcher.addEventListener('click', () => setOpen(true));
    close.addEventListener('click', () => { setOpen(false); launcher.focus(); });
    form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); input.value = ''; input.focus(); });
    chatbot.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => ask(button.dataset.question)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { setOpen(false); launcher.focus(); }
    });
    addMessage('Hi! I’m the VihangX Assistant. Ask me about the club, training, teams, joining or drone basics.');
  };

  installVihangXAssistant();
})();
